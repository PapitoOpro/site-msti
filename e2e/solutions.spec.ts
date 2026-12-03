import { expect, test, type Locator, type Page } from "@playwright/test";
import { solutions } from "../src/config/solutions";

const panelTitle = (page: Page) => page.locator("#solucao-painel-titulo");
/** Sanfona fechada: altura 0 e fora da árvore de acessibilidade (inert). */
async function expectClosed(details: Locator): Promise<void> {
  await expect(details).toHaveJSProperty("inert", true);
  await expect(details).toHaveCSS("height", "0px");
}

async function expectOpen(details: Locator): Promise<void> {
  await expect(details).toHaveJSProperty("inert", false);
  await expect(details.getByRole("heading", { name: "O que envolve" })).toBeVisible();
  await expect.poll(async () => (await details.boundingBox())?.height ?? 0).toBeGreaterThan(100);
}

const itemButton = (page: Page, slug: string) => page.locator(`article#${slug}`).getByRole("button").first();

test("todo o conteúdo das soluções vem renderizado do servidor", async ({ request }) => {
  const html = await (await request.get("/solucoes")).text();
  for (const solution of solutions) {
    expect(html).toContain(`id="${solution.slug}"`);
    for (const item of solution.includes) expect(html).toContain(item);
  }
});

test.describe("desktop: lista + painel", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) < 1024, "layout de desktop");

  test("clique troca o painel e o hash; conexões navegam no painel", async ({ page }) => {
    await page.goto("/solucoes");
    await expect(panelTitle(page)).toHaveText(solutions[0].title);

    await itemButton(page, "integracao").click();
    await expect(panelTitle(page)).toHaveText("Integração de sistemas");
    await expect(page).toHaveURL(/#integracao$/);
    await expect(itemButton(page, "integracao")).toHaveAttribute("aria-expanded", "true");

    await page.locator("#solucao-painel").getByRole("button", { name: "Sistemas de gestão e PDV" }).click();
    await expect(panelTitle(page)).toHaveText("Sistemas de gestão e PDV");
    await expect(page).toHaveURL(/#gestao-pdv$/);
  });

  test("hash na URL e link do rodapé abrem a solução certa", async ({ page }) => {
    await page.goto("/solucoes#treinamento");
    await expect(panelTitle(page)).toHaveText("Treinamento");

    // Último item da lista: o painel inteiro fica abaixo do cabeçalho fixo.
    await page.goto("/solucoes#suporte");
    await expect(panelTitle(page)).toHaveText("Suporte técnico e acompanhamento");
    await expect
      .poll(() => page.locator("#solucao-painel").evaluate((el) => el.getBoundingClientRect().top))
      .toBeGreaterThanOrEqual(76);

    await page.locator("footer").getByRole("link", { name: "Equipamentos" }).click();
    await expect(panelTitle(page)).toHaveText("Equipamentos e periféricos");
  });
});

test.describe("celular e tablet: sanfona", () => {
  test.skip(({ viewport }) => (viewport?.width ?? 0) >= 1024, "layout de sanfona");

  test("toque abre e fecha a solução", async ({ page }) => {
    await page.goto("/solucoes");
    const button = itemButton(page, "treinamento");
    const details = page.locator("#treinamento-detalhes");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expectClosed(details);

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expectOpen(details);
    await expect(page).toHaveURL(/#treinamento$/);

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expectClosed(details);
  });

  test("hash na URL abre a solução e conexões levam à outra", async ({ page }) => {
    await page.goto("/solucoes#gestao-pdv");
    await expect(itemButton(page, "gestao-pdv")).toHaveAttribute("aria-expanded", "true");

    await page.locator("#gestao-pdv-detalhes").getByRole("button", { name: "Automação comercial" }).click();
    await expect(itemButton(page, "automacao-comercial")).toHaveAttribute("aria-expanded", "true");
    await expect(itemButton(page, "gestao-pdv")).toHaveAttribute("aria-expanded", "false");
    await expectOpen(page.locator("#automacao-comercial-detalhes"));
    await expect(itemButton(page, "automacao-comercial")).toBeInViewport();
  });
});
