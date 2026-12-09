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
