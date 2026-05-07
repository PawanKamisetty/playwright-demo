// tests/checkout.spec.js
// Tests for the full checkout flow — run in parallel with other files

const { test, expect } = require('../fixtures');

test.describe.configure({ mode: 'parallel' });

test('checkout step 1 form is visible', async ({ checkoutPage }) => {
  // checkoutPage fixture already navigated us to step 1
  await expect(checkoutPage.firstNameInput).toBeVisible();
  await expect(checkoutPage.lastNameInput).toBeVisible();
  await expect(checkoutPage.postalCodeInput).toBeVisible();
});

test('empty form submission shows error', async ({ checkoutPage, page }) => {
  await checkoutPage.continueButton.click();
  await expect(page.locator('[data-test="error"]')).toBeVisible();
});

test('can fill shipping form and proceed to step 2', async ({ checkoutPage, page }) => {
  await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
  await expect(page).toHaveURL(/checkout-step-two/);
});

test('step 2 shows order summary', async ({ checkoutPage, page }) => {
  await checkoutPage.fillShippingInfo('Jane', 'Doe', '67890');
  await expect(page.locator('.summary_info')).toBeVisible();
  await expect(checkoutPage.finishButton).toBeVisible();
});

test('complete checkout shows success message', async ({ checkoutPage, page }) => {
  await checkoutPage.fillShippingInfo('Test', 'User', '10001');
  await checkoutPage.finish();
  await expect(page).toHaveURL(/checkout-complete/);
  await expect(checkoutPage.successHeader).toHaveText('Thank you for your order!');
});
