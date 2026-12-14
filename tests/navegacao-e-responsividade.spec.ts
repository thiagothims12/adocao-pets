import { expect, test } from '@playwright/test';

const SITEMAP_ROUTES = ['/', '/animais', '/abrigos', '/conexoes', '/sobre', '/entrar'] as const;

test.describe('Navegação e responsividade das rotas do Sitemap', () => {
  for (const route of SITEMAP_ROUTES) {
    test(`carrega ${route} sem erros nem overflow horizontal`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });
      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });

      const response = await page.goto(route, { waitUntil: 'networkidle' });
      expect(response?.status()).toBeLessThan(400);

      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('main')).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();

      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(hasHorizontalOverflow).toBe(false);
      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test('abre o menu mobile no celular sem quebrar o layout', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Validação específica do menu hambúrguer no viewport mobile');

    await page.goto('/', { waitUntil: 'networkidle' });
    const menuButton = page.getByRole('button', { name: 'Abrir menu' });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const mobileNav = page.getByRole('navigation', { name: 'Menu mobile' });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Animais' })).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Abrigos' })).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Conexões' })).toBeVisible();
    await expect(mobileNav.getByRole('link', { name: 'Sobre' })).toBeVisible();
  });
});
