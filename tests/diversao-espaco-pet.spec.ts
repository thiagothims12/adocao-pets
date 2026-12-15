import { expect, test } from '@playwright/test';

test.describe('Espaço Pet (/diversao) — Joguinho, Curiosidades, Quiz e Animações', () => {
  test('renderiza /diversao sem erros, permite montar amiguinho, filtrar curiosidades e jogar o quiz', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/diversao', { waitUntil: 'networkidle' });
    expect(response?.status()).toBeLessThan(400);

    await expect(
      page.getByRole('heading', { name: 'Monte o seu Amiguinho dos Sonhos' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Curiosidades legais sobre animais' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: /Quiz: Verdade ou Mito sobre Adoção Consciente/i })
    ).toBeVisible();

    // Testa trocar espécie no joguinho para Passarinho (também dispara animação de clique)
    await page.getByRole('button', { name: 'Passarinho', exact: true }).click();
    await expect(page.getByRole('status').first()).toBeVisible();

    // Testa filtrar curiosidades por Gatos
    await page.getByRole('tab', { name: 'Gatos' }).click();
    await expect(
      page.getByText('O ronronar também acalma quem está por perto')
    ).toBeVisible();

    // Testa responder a primeira pergunta do Quiz
    await page.getByRole('button', { name: 'Mito', exact: true }).click();
    await expect(page.getByText('Acertou em cheio!')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(pageErrors).toEqual([]);
  });
});
