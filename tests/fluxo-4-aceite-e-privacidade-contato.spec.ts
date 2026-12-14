import { expect, test } from '@playwright/test';

const SAMPLE_CONNECTION_ID = '55555555-5555-4555-8555-000000000002';

test.describe('Fluxo 4 — Aceite/recusa pelo abrigo, privacidade de contato e sugestões', () => {
  test('bloqueia tentativa anônima de aceitar ou recusar conexão via PATCH /api/connections', async ({
    request,
  }) => {
    const patchResponse = await request.patch('/api/connections', {
      data: {
        connectionId: SAMPLE_CONNECTION_ID,
        decision: 'aceita',
      },
    });

    // Visitante sem sessão nunca pode alterar status nem liberar dados de contato
    expect([401, 405, 503]).toContain(patchResponse.status());
  });

  test('mantém contatos ocultos até o aceite e exibe a área de Sugestões em /conexoes', async ({
    page,
  }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const response = await page.goto('/conexoes', { waitUntil: 'networkidle' });
    expect(response?.status()).toBeLessThan(400);

    await expect(page.getByRole('heading', { name: 'Conexões', exact: true })).toBeVisible();
    await expect(
      page.getByText('Os dados de contato só são liberados após o abrigo aceitar o pedido.')
    ).toBeVisible();

    // Visitante anônimo não deve ver nenhum contato liberado na tela
    await expect(page.getByText(/Contato liberado entre as partes/i)).toHaveCount(0);

    // Alterna para aba de pedidos recebidos (visão do abrigo)
    const receivedTab = page.getByRole('tab', { name: /Interesses recebidos/i });
    await receivedTab.click();
    await expect(receivedTab).toHaveAttribute('aria-selected', 'true');

    // Seção de Sugestões (#23) presente
    await expect(page.getByRole('heading', { name: 'Sugestões para você' })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);
    expect(pageErrors).toEqual([]);
  });
});
