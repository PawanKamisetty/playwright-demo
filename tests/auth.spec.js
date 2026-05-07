// tests/auth.spec.js
// Tests for login / logout — run in parallel with other files

const { test, expect } = require('../fixtures');

// ── All tests in this file run in their own worker (default) ──

test('standard user can log in successfully', async ({ loginPage, page }) => {
  await loginPage.loginAsStandardUser();
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('locked out user sees error message', async ({ loginPage }) => {
  await loginPage.loginAsLockedUser();
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('locked out');
});

test('empty credentials shows validation error', async ({ loginPage, page }) => {
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('wrong password shows error', async ({ loginPage }) => {
  await loginPage.login('standard_user', 'wrong_password');
  const error = await loginPage.getErrorMessage();
  expect(error).toContain('Username and password do not match');
});

test('user can log out', async ({ inventoryPage, page }) => {
  // inventoryPage fixture already logged us in
  await inventoryPage.logout();
  await expect(page).toHaveURL('/');
  await expect(page.locator('[data-test="login-button"]')).toBeVisible();
});
