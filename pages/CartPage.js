// pages/CartPage.js

class CartPage {
  constructor(page) {
    this.page = page;

    // ── Locators ──────────────────────────────
    this.cartItems      = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueButton = page.locator('[data-test="continue-shopping"]');
    this.pageTitle      = page.locator('.title');
  }

  async getCartItemCount() {
    return this.cartItems.count();
  }

  async getCartItemNames() {
    return this.cartItems
      .locator('.inventory_item_name')
      .allTextContents();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
