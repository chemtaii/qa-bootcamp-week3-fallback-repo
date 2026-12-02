import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test('add in-stock Bolt Cutters to the cart', async ({ page }) => {
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  await products.goto();

  const boltCuttersCard = products.productCards
    .filter({ has: page.getByTestId('product-name').getByText('Bolt Cutters', { exact: true }) })
    .filter({ hasNot: page.getByTestId('out-of-stock') });
  await expect(boltCuttersCard).toBeVisible();
  await boltCuttersCard.click();

  await expect(page).toHaveURL(/\/product\//);
  await expect(products.productTitle).toHaveText('Bolt Cutters');
  await expect(page.getByTestId('quantity')).toHaveValue('1');

  await products.addToCartButton.click();
  await expect(page.getByRole('alert')).toHaveText('Product added to shopping cart.');

  await cart.open();
  await expect(cart.lineNames).toHaveCount(1);
  await expect(cart.lineNames.first()).toContainText('Bolt Cutters');
  await expect(cart.lineQuantities.first()).toHaveValue('1');
});