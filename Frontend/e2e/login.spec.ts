import { test, expect } from "@playwright/test";

test.describe("Autenticação - Web-Lib", () => {
  test("deve apresentar o formulário de login", async ({ page }) => {
    // Acessa a página
    await page.goto("/login");

    // Verifica o título
    await expect(page.getByRole("heading", { name: "Web-Lib" })).toBeVisible();

    // Verifica o campo de e-mail
    await expect(page.getByLabel("E-mail")).toBeVisible();

    // Verifica o campo de senha
    await expect(page.getByLabel("Senha")).toBeVisible();

    // Verifica o botão
    await expect(
      page.getByRole("button", {
        name: "Entrar no Sistema",
      }),
    ).toBeVisible();
  });

  test("deve rejeitar login com credenciais inválidas", async ({ page }) => {
    // Acessa a página de login
    await page.goto("/login");

    // Preenche o formulário
    await page.getByLabel("E-mail").fill("usuario-inexistente-e2e@example.com");

    await page.getByLabel("Senha").fill("senha-incorreta-123");

    // Envia o formulário
    await page
      .getByRole("button", {
        name: "Entrar no Sistema",
      })
      .click();

    // Verifica a mensagem de erro
    await expect(page.getByText("Credenciais inválidas.")).toBeVisible();

    // Verifica se o usuário continua na página
    await expect(page).toHaveURL(/\/login$/);
  });
});
