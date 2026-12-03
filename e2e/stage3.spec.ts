import { expect, test } from "@playwright/test";

test("Encontre soluções leva ao contato pré-preenchido", async ({ page }) => {
  await page.goto("/solucoes");
  const finder = page.locator("#encontre-titulo").locator("xpath=ancestor::section");
  await finder.getByRole("radio", { name: "Fast Food" }).check();
  await finder.getByRole("radio", { name: "Padronização de processos entre turnos e equipes" }).check();
  await expect(finder.getByRole("link", { name: "Treinamento" })).toBeVisible();

  await finder.getByRole("link", { name: "Conversar sobre esse desafio" }).click();
  await expect(page).toHaveURL(/\/contato\?segmento=fast-food&desafio=2$/);
  const form = page.locator("form");
  await expect(form.getByRole("combobox", { name: "Segmento" })).toHaveValue("Fast Food");
  await expect(form.getByRole("combobox", { name: "Tipo de necessidade" })).toHaveValue("Treinamento");
  await expect(form.getByRole("textbox", { name: "Mensagem" })).toHaveValue(/Padronização de processos/);
});

test("contato ignora parâmetros desconhecidos", async ({ page }) => {
  await page.goto("/contato?segmento=desconhecido&desafio=9");
  const form = page.locator("form");
  await expect(form.getByRole("combobox", { name: "Segmento" })).toHaveValue("");
  await expect(form.getByRole("textbox", { name: "Mensagem" })).toHaveValue("");
});

test("página de segmento lista desafios com links de contato", async ({ page }) => {
  await page.goto("/segmentos/varejo");
  await expect(page.getByRole("navigation", { name: "Trilha" })).toContainText("Varejo");
  const links = page.getByRole("link", { name: "Conversar sobre isso" });
  await expect(links).toHaveCount(3);
  await expect(links.first()).toHaveAttribute("href", "/contato?segmento=varejo&desafio=0");
});

test("segmento inexistente mostra página não encontrada sem indexação", async ({ page, request }) => {
  // Com Cache Components a resposta já está em streaming quando notFound() roda: status 200 + noindex.
  await page.goto("/segmentos/nao-existe");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada.");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  // Rotas fora de qualquer segmento dinâmico retornam 404 de fato.
  expect((await request.get("/rota-inexistente")).status()).toBe(404);
});

test("cada solução tem âncora própria", async ({ page }) => {
  await page.goto("/solucoes");
  for (const slug of ["automacao-comercial", "gestao-pdv", "integracao", "equipamentos", "infraestrutura", "implantacao", "treinamento", "suporte"]) {
    await expect(page.locator(`article#${slug}`)).toHaveCount(1);
  }
});

test("empresa sinaliza informações pendentes", async ({ page }) => {
  await page.goto("/empresa");
  await expect(page.getByText(/história da empresa será incluída/)).toBeVisible();
  await expect(page.getByText("(texto sugerido, a validar)").first()).toBeVisible();
});
