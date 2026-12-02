import { expect, type Locator, type Page } from '@playwright/test';

/** The Toolshop shopping cart: the header cart icon and the cart page listing the added products. */
export class CartPage {
  readonly page: Page;

  // Header
  readonly navCart: Locator;
  readonly cartCount: Locator;

  // Cart page
  readonly lineNames: Locator;
  readonly lineQuantities: Locator;

  constructor(page: Page) {
    this.page = page;

    this.navCart = page.getByTestId('nav-cart');
    this.cartCount = page.getByTestId('cart-quantity');

    this.lineNames = page.getByTestId('product-title');
    this.lineQuantities = page.getByTestId('product-quantity');
  }

  async open(): Promise<void> {
    await this.navCart.click();
    await expect(this.page).toHaveURL(/\/checkout/);
    await expect(this.lineNames.first()).toBeVisible();
  }
}