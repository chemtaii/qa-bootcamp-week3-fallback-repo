import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { containsIgnoringCase } from '../helpers/text';

test.describe('Category filter', () => {
  test('category filter shows only products from that category', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.goto();

    await products.filterByCategory('Hammer');

    await expect(products.categoryFilter('Hammer')).toBeChecked();
    await expect(products.productNames.first()).toBeVisible();
    // Every product in the Hammer category has "hammer" in its name.
    await expect(products.productNames.filter({ hasNotText: containsIgnoringCase('hammer') })).toHaveCount(0);
  });
});
