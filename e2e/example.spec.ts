import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.

test('Неизвестный URL выводит страницу с 404', async ({ page }) => {
  await page.goto('/unknown-page');
  await expect(page.getByRole('heading', { name: /page not found/iu })).toBeVisible();
});

test('Проверка кнопки возврата в каталог из страницы 404', async ({ page }) => {
  await page.goto('/unknown-page');
  await expect(page.getByRole('link', { name: /return to catalog/iu })).toBeVisible();
});

test('Кнопка возврата выводит страницу с каталогом', async ({ page }) => {
  await page.goto('/unknown-page');
  await expect(page.getByRole('link', { name: /return to catalog/iu })).toHaveAttribute(
    'href',
    '/characters',
  );
});

test('Проверка клика по кнопке возврата', async ({ page }) => {
  await page.goto('/unknown-page');
  await page.getByText('return to catalog').click();
  await expect(page).toHaveURL('/characters');
});
