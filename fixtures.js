// fixtures.js
// Central fixtures file — import { test, expect } from here in every test

const { test: base } = require('@playwright/test');
const { LoginPage }     = require('./pages/LoginPage');
const { InventoryPage } = require('./pages/InventoryPage');
const { CartPage }      = require('./pages/CartPage');
const { CheckoutPage }  = require('./pages/CheckoutPage');

exports.test = base.extend({

  // ─────────────────────────────────────────────
  // loginPage fixture
  // Gives you a LoginPage already navigated to /
  // ─────────────────────────────────────────────
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
    // No teardown needed —> browser closes automatically
  },

  // ─────────────────────────────────────────────
  // inventoryPage fixture
  // Gives you an InventoryPage after login
  // Every test using this is already logged in ✅
  // ─────────────────────────────────────────────
  inventoryPage: async ({ page }, use) => {
    // Setup: login
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();

    // Wait until we're on the inventory page
    await page.waitForURL('**/inventory.html');

    // Hand the ready-to-use InventoryPage to the test
    const inventoryPage = new InventoryPage(page);
    await use(inventoryPage);

    // Teardown: logout (good practice)
    try {
      await inventoryPage.logout();
    } catch {
      // Already logged out or page closed — that's fine
    }
  },

  // ─────────────────────────────────────────────
  // cartPage fixture
  // Gives you a CartPage with 1 item already added
  // ─────────────────────────────────────────────
  cartPage: async ({ page }, use) => {
    // Setup: login + add item to cart + go to cart
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();
    await page.waitForURL('**/inventory.html');

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addFirstItemToCart();
    await inventoryPage.goToCart();
    await page.waitForURL('**/cart.html');

    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  // ─────────────────────────────────────────────
  // checkoutPage fixture
  // Gives you a CheckoutPage (step 1) ready to fill
  // ─────────────────────────────────────────────
  checkoutPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.loginAsStandardUser();
    await page.waitForURL('**/inventory.html');

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addFirstItemToCart();
    await inventoryPage.goToCart();
    await page.waitForURL('**/cart.html');

    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();
    await page.waitForURL('**/checkout-step-one.html');

    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

});

exports.expect = require('@playwright/test').expect;
