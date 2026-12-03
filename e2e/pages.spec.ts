import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: /Tecnologia que conecta negócios/ },
  { path: "/solucoes", heading: /Tudo conectado/ },
  { path: "/segmentos", heading: /Cada operação tem o seu ritmo/ },
  { path: "/segmentos/food-service", heading: /Do salão à cozinha/ },
  { path: "/segmentos/fast-food", heading: /Velocidade no pico/ },
  { path: "/segmentos/varejo", heading: /Venda, estoque e gestão/ },
  { path: "/empresa", heading: /Conectar tecnologia/ },
  { path: "/contato", heading: /Conte qual desafio/ },
];

for (const route of routes) {
  test(`página ${route.path} carrega sem erros`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(error.message));

    const response = await page.goto(route.path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(route.heading);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${route.path === "/" ? "/?" : route.path}$`));

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, "sem rolagem horizontal").toBeLessThanOrEqual(0);
    expect(consoleErrors).toEqual([]);
  });
}

test("links internos respondem 200", async ({ page, request }) => {
  const hrefs = new Set<string>();
  for (const route of routes) {
    await page.goto(route.path);
    const pageLinks = await page.locator('a[href^="/"]').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute("href") ?? ""));
    pageLinks.forEach((href) => hrefs.add(href.split("#")[0] || "/"));
  }
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
  }
});

test("robots e sitemap usam a URL configurada", async ({ request, baseURL }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain(`${baseURL}/sitemap.xml`);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of routes) expect(sitemap).toContain(`<loc>${new URL(route.path, baseURL).toString()}</loc>`);
});

test("ícone e imagem de compartilhamento gerados", async ({ page, request }) => {
  await page.goto("/solucoes");
  const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(ogImage).toMatch(/opengraph-image/);
  const icon = await page.locator('link[rel="icon"]').first().getAttribute("href");
  expect(icon).toMatch(/icon/);
  for (const url of [new URL(ogImage ?? "").pathname, icon ?? ""]) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
  }
});
