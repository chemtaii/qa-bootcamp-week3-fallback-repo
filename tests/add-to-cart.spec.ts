import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

test.describe('Add to cart', () => {
  let products: ProductsPage;
  let cart: CartPage;

  test.beforeEach(async ({ page }) => {
    products = new ProductsPage(page);
    cart = new CartPage(page);
    await products.goto();
  });

  test('adding a product puts it in the cart with the right name and quantity', async () => {
    const name = await products.openProductAt(0);
    await expect(products.productTitle).toHaveText(name);

    // Empty cart: no count is shown yet
    await expect(cart.cartCount).toBeHidden();

    await products.addToCartButton.click();

    // Item count increases
    await expect(cart.cartCount).toHaveText('1');

    // Cart shows the correct product and quantity
    await cart.open();
    await expect(cart.lineNames).toHaveCount(1);
    await expect(cart.lineNames.first()).toContainText(name);
    await expect(cart.lineQuantities.first()).toHaveValue('1');
  });

  test('adding a product with quantity 2 is reflected in the cart', async ({ page }) => {
    const name = await products.openProductAt(0);
    await expect(products.productTitle).toHaveText(name);

    await page.getByTestId('increase-quantity').click();
    await expect(page.getByTestId('quantity')).toHaveValue('2');
    await products.addToCartButton.click();

    await expect(cart.cartCount).toHaveText('2');

    await cart.open();
    await expect(cart.lineNames.first()).toContainText(name);
    await expect(cart.lineQuantities.first()).toHaveValue('2');
  });
});