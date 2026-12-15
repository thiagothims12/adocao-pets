import { expect, test } from '@playwright/test';

test.describe('Fluxo 2 — Conta (/entrar), Abrigos (/abrigos) e Meu Painel (/painel)', () => {
  test('permite alternar abas e escolher tipo de conta Pessoa ou Abrigo/ONG em /entrar', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/entrar', { waitUntil: 'networkidle' });

    await expect(page.getByRole('heading', { name: 'Entrar ou criar conta' })).toBeVisible();

    const signupTab = page.getByRole('tab', { name: 'Criar conta' });
    const loginTab = page.getByRole('tab', { name: 'Entrar' });
    await expect(signupTab).toHaveAttribute('aria-selected', 'true');

    // Seleção obrigatória do tipo de conta: Pessoa vs Abrigo/ONG
    const personOption = page.getByRole('radio', { name: /Quero adotar ou ajudar/i });
    const shelterOption = page.getByRole('radio', { name: /Represento um abrigo/i });
    await expect(personOption).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByLabel('Nome completo')).toBeVisible();

    await shelterOption.click();
    await expect(shelterOption).toHaveAttribute('aria-checked', 'true');
    await expect(page.getByLabel('Nome do abrigo ou ONG')).toBeVisible();

    // Aviso de privacidade do e-mail
    await expect(
      page.getByText(/Seu e-mail não fica visível publicamente\. Só é liberado após aceite do abrigo/i)
    ).toBeVisible();

    // Alterna para aba Entrar
    await loginTab.click();
    await expect(loginTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('button', { name: 'Entrar na minha conta' })).toBeVisible();

    // Abre recuperação de senha e volta para Entrar
    await page.getByRole('button', { name: 'Esqueci minha senha' }).click();
    await expect(page.getByRole('heading', { name: 'Recuperar senha' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Enviar link de redefinição' })).toBeVisible();
    await page.getByRole('button', { name: 'Voltar para Entrar' }).click();
    await expect(page.getByRole('button', { name: 'Entrar na minha conta' })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(pageErrors).toEqual([]);
  });

  test('carrega /abrigos sem expor endereço completo e navega para perfil do abrigo quando houver dados', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/abrigos', { waitUntil: 'networkidle' });
    expect(response?.status()).toBeLessThan(400);

    await expect(page.getByRole('heading', { name: 'Abrigos e ONGs parceiras' })).toBeVisible();

    const shelterLink = page.getByRole('link', { name: 'Ver abrigo e animais' }).first();
    const hasSeededShelters = await shelterLink.isVisible().catch(() => false);

    if (hasSeededShelters) {
      await expect(page.getByLabel('Cidade')).toBeVisible();
      await expect(page.getByLabel('Necessidade principal')).toBeVisible();
      await expect(page.getByText('Apenas bairro e cidade')).toBeVisible();

      await shelterLink.click();
      await page.waitForLoadState('networkidle');

      await expect(page.getByText(/endereço completo privado até o aceite/i)).toBeVisible();
      await expect(
        page.getByRole('heading', { name: 'O que este abrigo precisa hoje' })
      ).toBeVisible();
      await expect(page.getByRole('link', { name: /Tenho interesse em ajudar/i })).toBeVisible();
    } else {
      // Estado vazio ou banco em configuração deve renderizar de forma amigável sem quebrar
      await expect(
        page.getByRole('heading', {
          name: /Ainda não há abrigos cadastrados|Conexão com o banco de abrigos em configuração/i,
        })
      ).toBeVisible();
    }

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(pageErrors).toEqual([]);
  });

  test('carrega /painel sem erros de runtime nem overflow horizontal', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/painel', { waitUntil: 'networkidle' });
    expect(response?.status()).toBeLessThan(400);

    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(pageErrors).toEqual([]);
  });
});
