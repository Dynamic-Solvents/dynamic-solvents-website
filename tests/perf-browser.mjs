// Cold-load performance check for the public site. Same conditions before and after a change.
// Usage: BASE_URL=http://localhost:4174 node tests/perf-browser.mjs [--runs 3] [--json out.json]
// Mobile: 412x823 @1.75x, 4x CPU slowdown, 1.6 Mbps / 150 ms RTT (Lighthouse "slow 4G").
// Desktop: 1440x900 @1x, 10 Mbps / 40 ms RTT, no CPU slowdown.
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";

const base = process.env.BASE_URL ?? "http://localhost:4174";
const args = process.argv.slice(2);
const runs = Number(args[args.indexOf("--runs") + 1] || 3) || 3;
const jsonOut = args.includes("--json") ? args[args.indexOf("--json") + 1] : null;
const profiles = {
  mobile: { viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true, cpu: 4, down: 1.6e6 / 8, up: 750e3 / 8, rtt: 150 },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false, cpu: 1, down: 10e6 / 8, up: 5e6 / 8, rtt: 40 },
};
const pages = ["/", "/services"];
const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } : {});

// Collected in the page: LCP, CLS, and when each photo entered view and became visible.
const probe = () => {
  window.__perf = { lcp: 0, lcpEl: "", cls: 0, seen: new Map(), shown: new Map() };
  new PerformanceObserver(list => { for (const e of list.getEntries()) { window.__perf.lcp = e.startTime; window.__perf.lcpEl = (e.element?.currentSrc || e.element?.tagName || e.url || "").toString().split("/").slice(-2).join("/"); } }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver(list => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value; }).observe({ type: "layout-shift", buffered: true });
  const opacity = el => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= Number(getComputedStyle(n).opacity); return o; };
  const tick = () => {
    for (const img of document.querySelectorAll("picture img")) {
      const r = img.getBoundingClientRect();
      const inView = r.bottom > 0 && r.top < innerHeight && r.width > 0;
      if (inView && !window.__perf.seen.has(img)) window.__perf.seen.set(img, performance.now());
      if (window.__perf.seen.has(img) && !window.__perf.shown.has(img) && img.complete && img.naturalWidth > 0 && opacity(img) > 0.95) window.__perf.shown.set(img, performance.now());
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

async function open(profile) {
  const p = profiles[profile];
  const context = await browser.newContext({ viewport: p.viewport, deviceScaleFactor: p.deviceScaleFactor, isMobile: p.isMobile, hasTouch: p.hasTouch });
  await context.addInitScript(probe);
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.enable");
  await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: p.rtt, downloadThroughput: p.down, uploadThroughput: p.up });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: p.cpu });
  const requests = new Map(); const log = [];
  cdp.on("Network.requestWillBeSent", e => requests.set(e.requestId, { url: e.request.url, type: e.type }));
  cdp.on("Network.loadingFinished", e => { const r = requests.get(e.requestId); if (r) log.push({ ...r, bytes: e.encodedDataLength, at: Date.now() }); });
  return { context, page, log, requests };
}
const short = url => new URL(url).pathname.replace(/^\/media\//, "");
const bytesOf = (log, type) => log.filter(r => r.type === type).reduce((s, r) => s + r.bytes, 0);
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

const results = {};
for (const profile of Object.keys(profiles)) for (const path of pages) {
  const key = `${profile} ${path}`; const samples = [];
  for (let run = 0; run < runs; run++) {
    const { context, page, log, requests } = await open(profile);
    await page.goto(base + path, { waitUntil: "load", timeout: 120000 });
    await page.waitForLoadState("networkidle", { timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2500);
    const first = await page.evaluate(() => ({ lcp: window.__perf.lcp, lcpEl: window.__perf.lcpEl, cls: window.__perf.cls }));
    const imageBytesBeforeScroll = bytesOf(log, "Image");
    const imagesBeforeScroll = log.filter(r => r.type === "Image").map(r => short(r.url));
    // Ordinary scroll to the bottom, then list what each photo actually selected.
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.6) { scrollTo(0, y); await new Promise(r => setTimeout(r, 400)); } });
    await page.waitForLoadState("networkidle", { timeout: 60000 }).catch(() => {});
    const selected = await page.evaluate(() => [...document.querySelectorAll("picture img")].map(img => ({ file: (img.currentSrc || "").split("/media/")[1] ?? "(not loaded)", natural: img.naturalWidth, needed: Math.round(img.getBoundingClientRect().width * devicePixelRatio) })));
    const mp4 = [...requests.values()].filter(r => /\.mp4(\?|$)/.test(r.url)).map(r => short(r.url));
    samples.push({ ...first, imageBytesBeforeScroll, imagesBeforeScroll, imageBytesAfterScroll: bytesOf(log, "Image"), mediaBytes: bytesOf(log, "Media"), mp4, selected });
    await context.close();
  }
  // One fast scroll: how long after entering view is each photo actually visible?
  const { context, page } = await open(profile);
  await page.goto(base + path, { waitUntil: "load", timeout: 120000 });
  await page.waitForTimeout(1500);
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } });
  await page.waitForTimeout(6000);
  const fast = await page.evaluate(() => [...window.__perf.seen].map(([img, seen]) => {
    const shown = window.__perf.shown.get(img);
    return { file: (img.currentSrc || img.src).split("/media/")[1] ?? "?", delay: shown ? Math.round(shown - seen) : null };
  }));
  await context.close();
  const delays = fast.map(f => f.delay ?? 99999);
  results[key] = {
    lcp: Math.round(median(samples.map(s => s.lcp))), lcpEl: samples[0].lcpEl,
    cls: Number(median(samples.map(s => s.cls)).toFixed(4)),
    imageKBBeforeScroll: Math.round(median(samples.map(s => s.imageBytesBeforeScroll)) / 1024),
    imageKBAfterScroll: Math.round(median(samples.map(s => s.imageBytesAfterScroll)) / 1024),
    mediaKB: Math.round(median(samples.map(s => s.mediaBytes)) / 1024),
    mp4Requests: [...new Set(samples.flatMap(s => s.mp4))],
    imagesBeforeScroll: samples[0].imagesBeforeScroll,
    selected: samples[0].selected,
    fastScroll: { photos: fast.length, medianMs: median(delays), p90Ms: [...delays].sort((a, b) => a - b)[Math.floor(delays.length * 0.9)], over500ms: delays.filter(d => d > 500).length, neverShown: delays.filter(d => d === 99999).length, detail: fast },
  };
  const r = results[key];
  console.log(`${key.padEnd(18)} LCP ${r.lcp}ms (${r.lcpEl})  CLS ${r.cls}  img before scroll ${r.imageKBBeforeScroll}KB  after full scroll ${r.imageKBAfterScroll}KB  video ${r.mediaKB}KB mp4=${r.mp4Requests.join(",") || "none"}  fast-scroll median ${r.fastScroll.medianMs}ms p90 ${r.fastScroll.p90Ms}ms >500ms ${r.fastScroll.over500ms}/${r.fastScroll.photos}`);
}
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(results, null, 2));
await browser.close();
