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

test("carrossel de segmentos navega pelos controles", async ({ page }) => {
  await page.getByRole("heading", { name: "Cada operação tem o seu ritmo." }).scrollIntoViewIfNeeded();
  const prev = page.getByRole("button", { name: "Segmento anterior" });
  const next = page.getByRole("button", { name: "Próximo segmento" });
  await expect(next).toBeEnabled();
  await expect(prev).toBeDisabled();
  await next.click();
  await expect(prev).toBeEnabled();
  await expect(page.locator(".swiper-slide-active")).toContainText("Fast Food");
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
