import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
const data: typeof import("../src/data/cocktails.json") = JSON.parse(readFileSync(new URL("../src/data/cocktails.json", import.meta.url), "utf8"));

const siteUrl = process.env.SITE_URL;
const indexable = Boolean(siteUrl && process.env.SITE_INDEXABLE === "true" && process.env.MENU_APPROVED === "true");

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  test(`inicio sin desbordamiento ni errores a ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    expect((await page.goto("/"))?.ok()).toBe(true);
    await expect(page.getByRole("main")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

    const problems = await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map((image) => {
        image.loading = "eager";
        return image.decode();
      }));
      return {
        overflow: document.documentElement.scrollWidth > innerWidth,
        brokenAnchors: [...document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
          .filter((link) => !document.getElementById(link.hash.slice(1)))
          .map((link) => link.hash),
      };
    });

    expect(problems).toEqual({ overflow: false, brokenAnchors: [] });
    expect(errors).toEqual([]);
  });
}

test("navegación mediante teclado y enlace para saltar al contenido", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Saltar al contenido" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("navegación básica sin JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await page.getByRole("navigation", { name: "Secciones de la carta" }).getByRole("link").first().click();
    await expect(page).toHaveURL(/#carta-\d+$/);
    await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();
  } finally {
    await context.close();
  }
});

test("metadatos, indexación y sitemap coherentes", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page).toHaveTitle("Carta | Jara-Tusas");
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute("content", "");
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", "Carta | Jara-Tusas");

  if (siteUrl) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new URL("/", siteUrl).href);
  } else {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }

  const robots = await request.get("/robots.txt");
  const sitemap = await request.get("/sitemap.xml");
  expect(robots.ok()).toBe(true);
  expect(sitemap.ok()).toBe(true);
  const robotsText = await robots.text();
  const sitemapText = await sitemap.text();

  if (indexable && siteUrl) {
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    expect(robotsText).toContain(`Sitemap: ${new URL("/sitemap.xml", siteUrl).href}`);
    expect(sitemapText).toContain(`<loc>${new URL("/", siteUrl).href}</loc>`);
  } else {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
    expect(robotsText).not.toContain("Sitemap:");
    expect(sitemapText).not.toContain("<loc>");
  }
});

test("página no encontrada con enlace al inicio", async ({ page }) => {
  const response = await page.goto("/ruta-que-no-existe/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página no encontrada");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL("/");
});

test("cambio de idioma y precio compartido", async ({ page }) => {
  await page.goto("/");
  const firstDrink = data.categories.flatMap(category => category.cocktails).find(drink => drink.available);
  test.skip(!firstDrink, "No hay productos disponibles.");
  const firstPrice = await page.locator(".price").first().textContent();
  await page.getByRole("link", { name: "Galego" }).click();
  await expect(page).toHaveURL("/gl/");
  await expect(page.locator("html")).toHaveAttribute("lang", "gl");
  if ("ingredientsGl" in firstDrink! && firstDrink!.ingredientsGl) {
    await expect(page.locator(".item").first().locator("p").first()).toHaveText(firstDrink!.ingredientsGl);
  } else {
    await expect(page.locator(".item").first().locator("p:not(.allergens)")).toHaveCount(0);
  }
  expect((await page.locator(".price").first().textContent())?.replace(/\s/g,"")).toEqual(firstPrice?.replace(/\s/g,""));
  await page.getByRole("link", { name: "Castellano" }).click();
  await expect(page).toHaveURL("/");
});

test("la fuente de los encabezados cubre nuevas categorias", async ({ page }) => {
  await page.goto("/");
  const heading = page.locator(".section h2").first();
  const session = await page.context().newCDPSession(page);
  await session.send("DOM.enable");
  await session.send("CSS.enable");
  const { root } = await session.send("DOM.getDocument");
  const { nodeId } = await session.send("DOM.querySelector", {
    nodeId: root.nodeId,
    selector: ".section h2",
  });

  for (const title of [
    "Refrescos, Zumos y Caf\u00e9",
    "Vi\u00f1os, Auga e Infusi\u00f3ns",
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "abcdefghijklmnopqrstuvwxyz",
    "\u00c1\u00c9\u00cd\u00d3\u00da\u00dc\u00d1 \u00e1\u00e9\u00ed\u00f3\u00fa\u00fc\u00f1 0123456789",
    "2 x 1 - Caf\u00e9 & T\u00e9 / 5 \u20ac",
  ]) {
    await heading.evaluate((element, value) => { element.textContent = value; }, title);
    await page.evaluate(async () => { await document.fonts.ready; });
    const { fonts } = await session.send("CSS.getPlatformFontsForNode", { nodeId });
    expect(fonts, title).toHaveLength(1);
    expect(fonts[0]?.isCustomFont, title).toBe(true);
    expect(fonts[0]?.familyName, title).toBe("Curro Rotulo");
  }
  await session.detach();
});

test("muestra productos disponibles y omite las categorias vacias", async ({ page }) => {
  for (const [path, lang] of [["/", "es"], ["/gl/", "gl"]] as const) {
    await page.goto(path);
    const populated = data.categories.filter(category => category.cocktails.some(product => product.available));
    await expect(page.locator(".section h2")).toHaveText(populated.map(category => lang === "gl" ? category.titleGl : category.titleEs));
    await expect(page.locator(".item")).toHaveCount(populated.reduce((count, category) => count + category.cocktails.filter(product => product.available).length, 0));
  }
});
