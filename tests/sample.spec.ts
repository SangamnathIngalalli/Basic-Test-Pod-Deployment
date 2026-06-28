import { test, expect } from '@playwright/test';

const BASE_URL =
process.env.BASE_URL ||
'https://playwright.dev';

test('Verify homepage', async ({ page }) => {

  await page.goto(BASE_URL);

  await expect(page).toHaveTitle(/Playwright/);

});
