// tests/inventory.spec.js
// Tests for the products page — run in parallel with other files

const { test, expect } = require('../fixtures');

// Run tests INSIDE this file in parallel too ⚡
test.describe.configure({ mode: 'parallel' });

test('inventory page shows 6 products', async ({ inventoryPage }) => {
  const count = await inventoryPage.inventoryItems.count();
  expect(count).toBe(6);
});

test('all product names are visible', async ({ inventoryPage }) => {
  const names = await inventoryPage.getItemNames();
  expect(names.length).toBe(6);
  // Every name should be a non-empty string
  names.forEach(name => expect(name.trim()).not.toBe(''));
});

test('sort by price low to high works', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('lohi');
  const prices = await inventoryPage.getItemPrices();

  // Check prices are in ascending order
  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
  }
});

test('sort by price high to low works', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('hilo');
  const prices = await inventoryPage.getItemPrices();

  // Check prices are in descending order
  for (let i = 0; i < prices.length - 1; i++) {
    expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
  }
});

test('sort by name A to Z works', async ({ inventoryPage }) => {
  await inventoryPage.sortBy('az');
  const names = await inventoryPage.getItemNames();
  const sorted = [...names].sort();
  expect(names).toEqual(sorted);
});

test('adding item updates cart badge', async ({ inventoryPage }) => {
  await inventoryPage.addFirstItemToCart();
  await expect(inventoryPage.cartBadge).toHaveText('1');
});
