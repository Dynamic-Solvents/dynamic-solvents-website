import { expect, test } from "@playwright/test";

for (const path of ["/", "/services", "/about", "/resources"]) {
  test(`the marketing page and its hero load: ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.ok()).toBe(true);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const hero = page.locator(".td-hero-photo img");
    await expect(hero).toHaveAttribute("fetchpriority", "high");
    await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    expect((await hero.evaluate((image: HTMLImageElement) => new URL(image.currentSrc).pathname)).startsWith("/media/")).toBe(true);
    const preload = await page.locator('link[rel="preload"][href="/container-yard.png"]').count();
    expect(preload).toBe(0);
  });
}

test("legacy FAQ URL redirects and navigation still reaches homepage FAQs", async ({page, request}, info) => {
  const old = await request.get("/faqs", { maxRedirects: 0 });
  expect(old.status()).toBe(308);
  expect(old.headers()["location"]).toBe("/#faqs");
  await page.goto("/services");
  const links = page.getByRole("link", { name: "FAQs", exact: true });
  if (info.project.name !== "chromium-desktop") await page.locator(".menu-button").click();
  await links.filter({ visible: true }).first().click();
  await expect(page).toHaveURL(/\/#faqs$/);
  await expect(page.locator("#faqs-title")).toBeInViewport();
  const question = page.locator("#faqs details").nth(1);
  await question.locator("summary").press("Enter");
  await expect(question).toHaveAttribute("open", "");
});

test("scrolling does not request the road video; Play adds the source", async ({ page }) => {
  const videoRequests: string[] = [];
  page.on("request", request => { if (/\.mp4(?:$|\?)/.test(request.url())) videoRequests.push(request.url()); });
  await page.route("**/regional-road-v1.mp4", route => route.abort());
  await page.goto("/");
  const play = page.getByRole("button", { name: "Play regional road video" });
  await play.scrollIntoViewIfNeeded();
  expect(videoRequests).toEqual([]);
  const request = page.waitForRequest("**/regional-road-v1.mp4");
  await play.click();
  expect((await request).url()).toContain("/media/regional-road-v1.mp4");
});

test("mobile home serves the portrait hero crop", async ({ page }, info) => {
  test.skip(info.project.name === "chromium-desktop", "Phone art direction only");
  await page.goto("/");
  await expect.poll(() => page.locator(".td-hero-photo img").evaluate((image: HTMLImageElement) => image.currentSrc)).toMatch(info.project.name === "chromium-mobile" ? /HOME-02-9x16(?:-800w)?\.(?:avif|webp)$/ : /HOME-02-9x16(?:-480w|-800w)?\.(?:avif|webp)$/);
});

test("reduced motion leaves the FAQ readable", async ({page}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#faqs");
  const question = page.locator("#faqs summary").nth(1);
  await expect(question).toBeVisible();
  await expect(question.locator("..")).toHaveCSS("opacity", "1");
});

test("Services hero: phones get only the phone crop, desktop only the desktop crop", async ({ page }, info) => {
  const heroRequests: string[] = [];
  page.on("request", request => {
    const name = new URL(request.url()).pathname;
    if (/\/media\/hero-regional-road(?:-phone)?(?:-\d+w)?\.(?:avif|webp)$/.test(name)) heroRequests.push(name);
  });
  await page.goto("/services");
  const hero = page.locator(".td-hero-photo img");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  await expect(hero).toHaveAttribute("loading", "eager");
  await expect.poll(() => hero.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  const selected = new URL(await hero.evaluate((image: HTMLImageElement) => image.currentSrc)).pathname;
  await page.waitForLoadState("networkidle");
  if (info.project.name === "chromium-desktop") {
    expect(selected).toMatch(/^\/media\/hero-regional-road(?:-\d+w)?\.(?:avif|webp)$/);
    expect(heroRequests.filter(name => name.includes("-phone"))).toEqual([]);
  } else {
    // Mobile Chromium (Pixel 7) and iPhone WebKit: the phone crop, never the desktop file as well.
    expect(selected).toMatch(/^\/media\/hero-regional-road-phone(?:-640w)?\.(?:avif|webp)$/);
    expect(heroRequests.filter(name => !name.includes("-phone"))).toEqual([]);
    // The crop still covers the whole slot, so nothing shifts or letterboxes.
    const fit = await hero.evaluate((image: HTMLImageElement) => {
      const slot = image.closest(".td-hero-photo")!.getBoundingClientRect();
      return { cover: getComputedStyle(image).objectFit, ratio: image.naturalWidth / image.naturalHeight, slot: slot.width / slot.height };
    });
    expect(fit.cover).toBe("cover");
    expect(fit.ratio).toBeGreaterThanOrEqual(fit.slot);
  }
  expect(heroRequests).toHaveLength(1);
  info.annotations.push({ type: "selected", description: selected });
});

test("first load stays light: small logo and favicon, inline hero preview, no next/image script", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", request => requests.push(new URL(request.url()).pathname));
  await page.goto("/services");
  await page.waitForLoadState("networkidle");
  await expect(page.locator(".site-header .brand img")).toHaveAttribute("src", "/dynamic-solvents-logo.webp");
  expect(requests).not.toContain("/dynamic-solvents-logo.png");
  expect(requests.filter(name => /\/assets\/image-[^/]+\.js$/.test(name))).toEqual([]);
  // The hero paints a blurred inline preview while its file downloads.
  const preview = await page.locator(".td-hero-photo .td-picture").evaluate(element => getComputedStyle(element).backgroundImage);
  expect(preview).toMatch(/^url\("data:image\/webp;base64,/);
});
