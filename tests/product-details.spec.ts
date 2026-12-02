import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Product details', () => {
  test('opening a product shows its name, price and add-to-cart button', async ({ page }) => {
    const products = new ProductsPage(page);
    await products.goto();

    const name = await products.openProductAt(0);

    await expect(page).toHaveURL(/\/product\//);
    await expect(products.productTitle).toHaveText(name);
    await expect(products.productPrice).toHaveText(/^\d+\.\d{2}$/);
    await expect(products.addToCartButton).toBeEnabled();
  });
});
