import { test, expect } from '@playwright/test';
import { productsApiMock } from './fixtures/productsMock';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see docs/TASK.md, Feature 9):
// add to cart, change quantity, the cart persists across navigation and reload, toggle the theme.
test.beforeEach(async ({ page }) => {
  await productsApiMock(page);
  await page.goto('/');
});

test('switching the visual theme', async ({ page }) => {
  const rootElement = page.locator('html');
  await expect(rootElement).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: /Dark🌙/iu }).click();
  await expect(rootElement).toHaveAttribute('data-theme', 'dark');
});

test('the theme remains the same when the page is reloaded.', async ({ page }) => {
  const rootElement = page.locator('html');
  await expect(rootElement).toHaveAttribute('data-theme', 'light');

  await page.getByRole('button', { name: /Dark🌙/iu }).click();
  page.reload();
  await expect(rootElement).toHaveAttribute('data-theme', 'dark');
});

test('adding to cart', async ({ page }) => {
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();

  await expect(page.getByRole('link', { name: 'Cart: 1pcs' })).toBeVisible();
});

test('changing the number of product cards', async ({ page }) => {
  await page
    .getByRole('button', { name: /add to cart/iu })
    .first()
    .click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  await page.getByRole('button', { name: '+' }).click();
  await expect(page.getByText('2', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: '-' }).click();
  await expect(page.getByText('1', { exact: true })).toBeVisible();

  await page.getByRole('button', { name: /remove/iu }).click();
  await expect(page.getByText('cart is empty')).toBeVisible();
});

test('retaining the contents of the shopping cart when navigating between pages', async ({
  page,
}) => {
  const firstCard = page.getByRole('article').first();
  const productTitle = await firstCard.getByRole('heading').innerHTML();

  await firstCard.getByRole('button', { name: /add to cart/iu }).click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  await expect(page.getByText(productTitle)).toBeVisible();

  await page.reload();
  await expect(page.getByText(productTitle)).toBeVisible();
});
