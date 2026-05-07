// pages/CheckoutPage.js

class CheckoutPage {
  constructor(page) {
    this.page = page;

    // ── Step 1 locators ───────────────────────
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput  = page.locator('[data-test="lastName"]');
    this.postalCodeInput= page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage   = page.locator('[data-test="error"]');

    // ── Step 2 locators ───────────────────────
    this.finishButton   = page.locator('[data-test="finish"]');
    this.totalPrice     = page.locator('.summary_total_label');

    // ── Complete locators ─────────────────────
    this.successHeader  = page.locator('.complete-header');
    this.successText    = page.locator('.complete-text');
  }

  async fillShippingInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async getTotalPrice() {
    return this.totalPrice.textContent();
  }

  async finish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
