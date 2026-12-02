import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { containsIgnoringCase } from '../helpers/text';

test.describe('Search', () => {
  test('search shows only products whose name contains the term', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.goto();

    await products.searchFor('pliers');

    await expect(products.productNames.first()).toBeVisible();
    await expect(products.productNames.filter({ hasNotText: containsIgnoringCase('pliers') })).toHaveCount(0);
  });

  test('search for an unknown term shows the no-results message', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.goto();

    await products.searchFor('no-such-tool-xyz');

    await expect(products.noResultsMessage).toBeVisible();
    await expect(products.productCards).toHaveCount(0);
  });
});
