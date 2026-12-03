import { expect, test } from "@playwright/test";

const formOf = (page: import("@playwright/test").Page) => page.locator("form");

test.beforeEach(async ({ page }) => {
  await page.goto("/contato");
});

test("valida campos obrigatórios", async ({ page }) => {
  const form = formOf(page);
  await page.getByRole("button", { name: "Enviar mensagem" }).click();
  await expect(page.getByText("Informe seu nome.")).toBeVisible();
  await expect(page.getByText("Informe o nome da empresa.")).toBeVisible();
  await expect(page.getByText("Informe um e-mail válido.")).toBeVisible();
  await expect(page.getByText("Selecione um segmento.")).toBeVisible();
  await expect(form.getByRole("textbox", { name: "Nome", exact: true })).toHaveAttribute("aria-invalid", "true");
});

test("não simula sucesso quando o envio falha", async ({ page }) => {
  const form = formOf(page);
  await form.getByRole("textbox", { name: "Nome", exact: true }).fill("Teste Automatizado");
  await form.getByRole("textbox", { name: "Empresa", exact: true }).fill("Empresa Teste");
  await form.getByRole("textbox", { name: "E-mail", exact: true }).fill("teste@example.com");
  await form.getByRole("textbox", { name: "Telefone / WhatsApp", exact: true }).fill("(11) 99999-9999");
  await form.getByRole("combobox", { name: "Segmento", exact: true }).selectOption("Food Service");
  await form.getByRole("combobox", { name: "Tipo de necessidade", exact: true }).selectOption("Integração");
  await form.getByRole("textbox", { name: "Mensagem", exact: true }).fill("Mensagem de teste automatizado com mais de vinte caracteres.");
  await page.getByRole("button", { name: "Enviar mensagem" }).click();

  const status = page.getByRole("status");
  await expect(status).toContainText("Seus dados não foram enviados", { timeout: 30_000 });
  await expect(status).not.toContainText("Mensagem enviada");
  await expect(form.getByRole("textbox", { name: "Nome", exact: true })).toHaveValue("Teste Automatizado");
});
