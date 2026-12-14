import { expect, test } from '@playwright/test';

const SAMPLE_SHELTER_ID = '11111111-1111-4111-8111-000000000001';
const SAMPLE_ANIMAL_ID = '33333333-3333-4333-8333-000000000003';

test.describe('Fluxo 3 — Interesse com 18+ e proteção de privacidade em /conexoes', () => {
  test('API /api/connections não expõe conexões para visitante anônimo e bloqueia POST sem sessão', async ({
    request,
  }) => {
    const getResponse = await request.get('/api/connections');
    expect(getResponse.status()).toBe(200);

    const getBody = (await getResponse.json()) as {
      authenticated: boolean;
      connections: unknown[];
    };
    expect(getBody.authenticated).toBe(false);
    expect(getBody.connections).toEqual([]);

    const postResponse = await request.post('/api/connections', {
      data: {
        shelterId: SAMPLE_SHELTER_ID,
        animalId: SAMPLE_ANIMAL_ID,
        interestType: 'adotar',
        isAdultConfirmed: false,
      },
    });
    expect([400, 401, 503]).toContain(postResponse.status());

    const postBody = (await postResponse.json()) as { error?: string };
    expect(postBody.error).toBeTruthy();
  });

  test('exibe formulário com trava 18+, aviso RLS e abas protegidas em /conexoes', async ({
    page,
  }) => {
    await page.goto(
      `/conexoes?abrigo=${SAMPLE_SHELTER_ID}&animal=${SAMPLE_ANIMAL_ID}`,
      { waitUntil: 'networkidle' }
    );

    await expect(page.getByText('Demonstrar interesse')).toBeVisible();
    await expect(page.getByText(/Confirmo que tenho 18 anos ou mais/i)).toBeVisible();
    await expect(
      page.getByText(/Registro protegido por RLS: terceiros nunca veem suas solicitações/i)
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Tenho interesse' })).toBeVisible();

    const sentTab = page.getByRole('tab', { name: /Interesses enviados/i });
    const receivedTab = page.getByRole('tab', { name: /Interesses recebidos/i });
    await expect(sentTab).toHaveAttribute('aria-selected', 'true');

    await receivedTab.click();
    await expect(receivedTab).toHaveAttribute('aria-selected', 'true');

    await expect(
      page.getByRole('heading', { name: /Entre para acompanhar suas conexões com privacidade/i })
    ).toBeVisible();
    await expect(page.getByRole('link', { name: 'Entrar ou criar conta' }).first()).toBeVisible();
  });
});
