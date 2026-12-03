import { expect, test } from "@playwright/test";

test("menu principal navega e marca a página ativa", async ({ page, isMobile }) => {
  await page.goto("/");
  const viewport = page.viewportSize();
  const isCompact = isMobile || (viewport?.width ?? 0) < 1024;

  if (isCompact) {
    const toggle = page.getByRole("button", { name: "Abrir menu" });
    await toggle.click();
    const mobileNav = page.getByRole("navigation", { name: "Navegação principal (móvel)" });
    await expect(mobileNav).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobileNav).toBeHidden();
    await toggle.click();
    await mobileNav.getByRole("link", { name: "Soluções" }).click();
    await expect(page).toHaveURL(/\/solucoes$/);
    await expect(mobileNav).toBeHidden();
  } else {
    const nav = page.getByRole("navigation", { name: "Navegação principal", exact: true });
    await nav.getByRole("link", { name: "Soluções" }).click();
    await expect(page).toHaveURL(/\/solucoes$/);
    await expect(nav.getByRole("link", { name: "Soluções" })).toHaveAttribute("aria-current", "page");
  }
});

test("link de pular para o conteúdo existe", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Pular para o conteúdo" })).toHaveAttribute("href", "#conteudo");
});
