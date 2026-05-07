// tests/cart.spec.js
// Tests for the shopping cart — run in parallel with other files

const { test, expect } = require('../fixtures');

test.describe.configure({ mode: 'parallel' });

test('cart shows item that was added', async ({ cartPage }) => {
  // cartPage fixture already added 1 item and navigated to cart
  const count = await cartPage.getCartItemCount();
  expect(count).toBe(1);
});

test('cart page title is correct', async ({ cartPage }) => {
  await expect(cartPage.pageTitle).toHaveText('Your Cart');
});

test('cart shows item name', async ({ cartPage }) => {
  const names = await cartPage.getCartItemNames();
  expect(names.length).toBeGreaterThan(0);
  expect(names[0].trim()).not.toBe('');
});

test('checkout button is visible in cart', async ({ cartPage }) => {
  await expect(cartPage.checkoutButton).toBeVisible();
});

test('clicking checkout navigates to checkout step 1', async ({ cartPage, page }) => {
  await cartPage.proceedToCheckout();
  await expect(page).toHaveURL(/checkout-step-one/);
});
