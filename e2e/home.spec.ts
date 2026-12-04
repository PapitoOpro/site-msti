import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("mapa da operação mostra as soluções da parte selecionada", async ({ page }) => {
  const map = page.getByRole("group", { name: /Mapa da operação/ });
  await expect(map.getByRole("button", { name: "Integração" })).toHaveAttribute("aria-pressed", "true");

  const gestao = map.getByRole("button", { name: "Gestão" });
  await gestao.click();
  await expect(gestao).toHaveAttribute("aria-pressed", "true");
  await expect(map.getByRole("button", { name: "Integração" })).toHaveAttribute("aria-pressed", "false");
  await expect(page.getByText("Informação para decidir")).toBeVisible();
  await expect(page.getByRole("link", { name: "Sistemas de gestão e PDV" }).first()).toHaveAttribute("href", "/solucoes#gestao-pdv");
});

test("segmentos aparecem lado a lado no desktop e rolam no celular", async ({ page }) => {
  const region = page.getByRole("region", { name: "Segmentos atendidos" });
  await region.scrollIntoViewIfNeeded();
  await expect(region.getByRole("article")).toHaveCount(3);
  const { scrollWidth, clientWidth } = await region.evaluate((el) => ({ scrollWidth: el.scrollWidth, clientWidth: el.clientWidth }));
  const width = page.viewportSize()?.width ?? 0;
  if (width >= 1024) expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
  else expect(scrollWidth).toBeGreaterThan(clientWidth);
});

test("respeita movimento reduzido", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  // Sem animação, as linhas do mapa já começam desenhadas.
  const firstPath = page.locator('[role="group"] svg path').first();
  await expect(firstPath).not.toHaveAttribute("stroke-dasharray", /0px/);
  // Etapas da metodologia visíveis sem depender de rolagem.
  const steps = page.locator("ol.group\\/steps > li");
  await expect(steps).toHaveCount(5);
  for (const step of await steps.all()) await expect(step).toHaveCSS("opacity", "1");
  // Seções abaixo da dobra também não dependem de rolagem.
  await expect(page.locator('section[aria-labelledby="diferenciais-titulo"] [data-state]')).toHaveCSS("opacity", "1");
  await context.close();
});

test("metodologia aparece ao rolar até a seção", async ({ page }) => {
  await page.goto("/");
  const steps = page.locator("ol.group\\/steps");
  await expect(steps).toHaveAttribute("data-state", "pending");
  await steps.scrollIntoViewIfNeeded();
  await expect(steps).toHaveAttribute("data-state", "revealed");
  await expect(steps.locator("li").last()).toHaveCSS("opacity", "1");
});

test("seções abaixo da dobra entram ao rolar; as visíveis no carregamento não animam", async ({ page }) => {
  await expect(page.locator('section[aria-labelledby="hero-titulo"] [data-state]')).toHaveCount(0);
  const differentials = page.locator('section[aria-labelledby="diferenciais-titulo"] [data-state]');
  await expect(differentials).toHaveAttribute("data-state", "pending");
  await differentials.scrollIntoViewIfNeeded();
  await expect(differentials).toHaveAttribute("data-state", "revealed");
  await expect(differentials).toHaveCSS("opacity", "1");
});

test("camada em foco acompanha a rolagem nos dois sentidos", async ({ page }) => {
  const rows = page.locator("[data-active]");
  await expect(rows).toHaveCount(4);
  const centerOn = (index: number) =>
    rows.nth(index).evaluate((el) => {
      document.documentElement.style.scrollBehavior = "auto";
      const rect = el.getBoundingClientRect();
      window.scrollTo(0, window.scrollY + rect.top + rect.height / 2 - window.innerHeight / 2);
    });
  await centerOn(3);
  await expect(rows.nth(3)).toHaveAttribute("data-active", "true");
  await centerOn(0);
  await expect(rows.nth(0)).toHaveAttribute("data-active", "true");
  await centerOn(2);
  await expect(rows.nth(2)).toHaveAttribute("data-active", "true");
});
