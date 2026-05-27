import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Login', () => {
  test('logs in with valid credentials', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    // fill credentials and submit
    await page.fill('input[name="username"]', 'Admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');

    // verify dashboard visible after login
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('shows error on invalid credentials', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    await page.fill('input[name="username"]', 'wronguser');
    await page.fill('input[name="password"]', 'wrongpass');
    await page.click('button[type="submit"]');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });
});
