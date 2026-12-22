import { expect, test } from '@playwright/test';

test('переход на следующую страницу списка', async ({ page }) => {
  await page.goto('/characters?page=1');
  await expect(page.getByRole('button', { name: /next/iu })).toBeEnabled();

  await page.getByRole('button', { name: /next/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=2/u);
});

test('открытие и закрытие подробностей персонажа', async ({ page }) => {
  await page.goto('/characters?page=1');
  await page.getByRole('link', { name: /rick sanchez/iu }).click();

  await expect(page.getByText('Species: Human', { exact: true })).toBeVisible();
  await page.getByRole('link', { name: /close/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
});

test('поиск персонажа сбрасывает номер страницы', async ({ page }) => {
  await page.goto('/characters?page=2');

  await page.getByRole('textbox', { name: /character search/iu }).fill('Rick');
  await page.getByRole('button', { name: /search/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=1&search=Rick/u);
  await expect(page.getByRole('heading', { name: /rick sanchez/iu })).toBeVisible();
});

test('404 позволяет вернуться в каталог', async ({ page }) => {
  await page.goto('/unknown-page');

  await expect(page.getByRole('heading', { name: /page not found/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /return to catalog/iu })).toHaveAttribute(
    'href',
    '/characters',
  );
  await page.getByRole('link', { name: /return to catalog/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=1/u);
});
