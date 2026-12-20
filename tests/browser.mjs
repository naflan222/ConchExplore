import { chromium } from "playwright";
import assert from "node:assert/strict";
import { existsSync, mkdirSync } from "node:fs";
const base = process.env.BASE_URL || "http://localhost:3100";
const browser = await chromium.launch({
  executablePath:
    process.env.BROWSER_PATH ||
    (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
  args: ["--no-sandbox"],
});
const errors = [];
const ctx = await browser.newContext({
  baseURL: base,
  reducedMotion: "reduce",
  viewport: { width: 1440, height: 910 },
});
const p = await ctx.newPage();
p.setDefaultTimeout(20000);
ctx.on("page", observe);
function observe(tab) {
  tab.on("pageerror", (e) => errors.push(e.message));
  tab.on("response", (r) => {
    if (r.status() >= 400 && !r.url().includes("missing-test"))
      errors.push([r.status(), r.url()]);
  });
}
observe(p);
const visit = async (path) => {
  const r = await p.goto(path);
  assert.equal(r.status(), 200);
  await p.waitForSelector("body[data-ready]");
};
async function interactions() {
  await visit("/");
  await p.locator(".hero select").selectOption("destinations/ella");
  await p.locator(".hero .people input").fill("2");
  await p.locator(".hero .start input").fill("2030-03-02");
  await p.locator(".hero .end input").fill("2030-03-01");
  await p.locator(".hero .btn").click();
  await p.waitForSelector("[role=alert]");
  await p.locator(".hero .end input").fill("2030-03-02");
  await p.locator(".hero .btn").click();
  await p.waitForURL("**/contact#enquiry");
  await p.waitForSelector("body[data-ready]");
  assert.equal(await p.locator(".full .people input").inputValue(), "2");
  await p.locator(".full .name input").fill("Test & Co");
  await p.locator(".full .phone input").fill("+1 202 555 0155");
  await p.locator(".full button").click();
  const msg = async () => {
    const u = new URL(await p.locator("#enquiry a.btn").getAttribute("href"));
    assert.equal(u.pathname, "/94765774646");
    return u.searchParams.get("text");
  };
  assert.match(await msg(), /Ella/);
  assert.match(await msg(), /Test & Co/);
  assert.ok(!p.url().includes("Test"));
  await visit("/vehicle-with-driver");
  const days = p.locator(".calculator input").first();
  await days.fill("2");
  const kms = p.locator(".calculator input[inputmode=decimal]");
  await kms.first().fill("100");
  await kms.last().fill("200");
  await p.getByText("LKR 57,500").first().waitFor();
  await days.fill("1");
  await days.fill("2");
  assert.equal(await kms.last().inputValue(), "200");
  await p.locator(".calculator .btn").click();
  await p.locator(".full button").click();
  assert.match(await msg(), /57,500/);
  await visit("/tours/tea-country");
  await p.locator("summary").nth(1).click();
  assert.ok(
    await p
      .locator("details")
      .nth(1)
      .evaluate((d) => d.open),
  );
  assert.ok((await p.locator("a.map").getAttribute("href")).includes("Kandy"));
  for (const l of ["de", "fr", "si", "ta", "en"]) {
    await p.locator(".lang select").selectOption(l);
    await p.waitForURL(
      base + (l === "en" ? "" : "/" + l) + "/tours/tea-country",
    );
    await p.waitForSelector("body[data-ready]");
    assert.equal(
      await p.locator(".full .name input").inputValue(),
      "Test & Co",
    );
    assert.equal(
      await p.locator(".full .dest select").inputValue(),
      "tours/tea-country",
    );
  }
  await visit("/gallery");
  await p.locator(".photos button").first().click();
  await p.keyboard.press("ArrowRight");
  assert.equal(await p.locator("dialog b").textContent(), "Sigiriya");
  await p.keyboard.press("ArrowLeft");
  assert.equal(await p.locator("dialog b").textContent(), "Galle Fort");
  await p.keyboard.press("Escape");
  await p.setViewportSize({ width: 390, height: 850 });
  await p.locator(".hamb").click();
  await p.locator(".navItem button").first().focus();
  await p.keyboard.press("Enter");
  await p.locator(".drop a").last().click();
  await p.waitForURL("**/guides");
  await p.waitForSelector("body[data-ready]");
  await p.goBack();
  await p.waitForURL("**/gallery");
  await p.waitForSelector("body[data-ready]");
  await p.reload();
  await visit("/tours");
  await p.locator(".filters select").first().selectOption("3");
  await p.locator(".filters select").last().selectOption("1");
  await p.waitForSelector("[role=status]");
  await p.locator(".filters button").click();
  assert.equal(await p.locator(".tourgrid a").count(), 12);
  assert.equal((await p.goto("/missing-test")).status(), 404);
  await p.locator(".error .btn").click();
  await p.waitForURL(base + "/");
  console.log("Interactions passed");
}
async function sweep() {
  const xml = await (await ctx.request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  assert.equal(paths.length, 320);
  const shots = process.env.SHOTS;
  if (shots) mkdirSync(shots, { recursive: true });
  const templates = [
    "/",
    "/tours",
    "/destinations",
    "/gallery",
    "/faq",
    "/about",
    "/how-we-plan",
    "/contact",
    "/guides",
    "/guides/walking-galle-fort",
    "/tours/tea-country",
    "/vehicle-with-driver",
    "/destinations/ella",
    "/privacy",
    "/missing-test",
  ];
  const queue = [...paths, "/missing-test"];
  let count = 0;
  await Promise.all(
    Array.from({ length: 3 }, async () => {
      const tab = await ctx.newPage();
      while (queue.length) {
        const path = queue.shift();
        const res = await tab.goto(path);
        assert.equal(res.status(), path === "/missing-test" ? 404 : 200, path);
        assert.match(res.headers()["x-robots-tag"], /noindex/);
        await tab.evaluate(async () => {
          document
            .querySelectorAll("img")
            .forEach((im) => (im.loading = "eager"));
          await document.fonts.ready;
        });
        await tab.waitForLoadState("load");
        const widths = [1440, 390, 360, 768, 800, 1024];
        for (const width of widths) {
          await tab.setViewportSize({ width, height: 900 });
          const stats = await tab.evaluate(() => {
            const bad = [...document.querySelectorAll("img")]
              .filter((im) => im.complete && !im.naturalWidth)
              .map((im) => im.src);
            return {
              bad,
              overflow: document.documentElement.scrollWidth - innerWidth,
              headings: document.querySelectorAll("h1").length,
              phone: document.querySelectorAll('footer a[href^="tel:"]').length,
            };
          });
          if (
            stats.bad.length ||
            stats.overflow > 0 ||
            stats.headings !== 1 ||
            stats.phone !== 2
          )
            errors.push([path, width, stats]);
          if (
            shots &&
            templates.includes(path) &&
            [1440, 390].includes(width)
          ) {
            const height = await tab.evaluate(() => document.body.scrollHeight);
            await tab.setViewportSize({ width, height });
            await tab.evaluate(() =>
              Promise.all([...document.images].map((im) => im.decode())),
            );
            await tab.waitForTimeout(170);
            await tab.screenshot({
              path:
                shots +
                "/" +
                (path === "/" ? "home" : path.slice(1).replaceAll("/", "-")) +
                "-" +
                width +
                ".jpg",
              fullPage: false,
              quality: 82,
            });
          }
        }
        count++;
        if (count % 20 === 0) console.log(count, "paths");
      }
      await tab.close();
    }),
  );
  console.log(count, "direct routes including 404");
}
try {
  if (!process.env.ONLY_SWEEP) await interactions();
  if (!process.env.ONLY_INTERACTIONS) await sweep();
  console.log("Errors", errors.length, JSON.stringify(errors.slice(0, 15)));
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
