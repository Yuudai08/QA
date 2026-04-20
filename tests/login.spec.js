import { test, expect } from '@playwright/test';


test('Positive Login test', async ({ page }) => {
  await page.goto('http://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',timeout: 60000
  });
  await page.locator('input[name="username"]').fill('student');
  await page.locator('input[name="password"]').fill('Password123');
  await page.locator('#submit').click();

  await expect(page).toHaveURL(/.*logged-in-successfully/);

  const successMessage = page.locator('h1, p');
  await expect(successMessage).toContainText([
    'Congratulations',
    'successfully logged in',
  ]);

  await expect(page.locator('a[href*="logout"]')).toBeVisible();
});

test('Negative username test', async ({ page }) => {
  const ERROR_MESSAGE = 'Your username is invalid!';

  await page.goto('http://practicetestautomation.com/practice-test-login/', {
    waitUntil: 'domcontentloaded',timeout: 60000
  });

  await page.locator('input[name="username"]').fill('incorrectUser');
  await page.locator('input[name="password"]').fill('Password123');
  await page.locator('#submit').click();

  const errorLocator = page.locator('#error');
  await expect(errorLocator).toBeVisible();
  await expect(errorLocator).toHaveText(ERROR_MESSAGE);
});