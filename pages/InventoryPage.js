// pages/InventoryPage.js

class InventoryPage {
  constructor(page) {
    this.page = page;

    // ── Locators ──────────────────────────────
    this.inventoryItems    = page.locator('.inventory_item');
    this.pageTitle         = page.locator('.title');
    this.sortDropdown      = page.locator('[data-test="product-sort-container"]');
    this.cartBadge         = page.locator('.shopping_cart_badge');
    this.cartIcon          = page.locator('.shopping_cart_link');
    this.menuButton        = page.locator('#react-burger-menu-btn');
    this.logoutLink        = page.locator('#logout_sidebar_link');
  }

  // Add the first item in the list to cart
  async addFirstItemToCart() {
    const firstAddBtn = this.page
      .locator('[data-test^="add-to-cart"]')
      .first();
    await firstAddBtn.click();
  }

  // Add item by its name
  async addItemToCart(itemName) {
    const slug = itemName.toLowerCase().replace(/ /g, '-');
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  // Get all visible item names
  async getItemNames() {
    return this.inventoryItems
      .locator('.inventory_item_name')
      .allTextContents();
  }

  async sortBy(option) {
    // option: 'az', 'za', 'lohi', 'hilo'
    await this.sortDropdown.selectOption(option);
  }

  async getItemPrices() {
    const prices = await this.inventoryItems
      .locator('.inventory_item_price')
      .allTextContents();
    return prices.map(p => parseFloat(p.replace('$', '')));
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };
