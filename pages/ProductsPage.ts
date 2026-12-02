import { expect, type Locator, type Page } from '@playwright/test';

/** The Toolshop product catalogue: the home page grid, its search and filters, and an opened product. */
export class ProductsPage {
  readonly page: Page;

  // Search
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchTerm: Locator;
  readonly noResultsMessage: Locator;

  // Filters
  readonly filterCompleted: Locator;

  // Product grid
  readonly productCards: Locator;
  readonly productNames: Locator;

  // Opened product
  readonly productTitle: Locator;
  readonly productPrice: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.searchTerm = page.getByTestId('search-term');
    this.noResultsMessage = page.getByTestId('no-results');

    this.filterCompleted = page.getByTestId('filter_completed');

    this.productCards = page.getByRole('link').filter({ has: page.getByTestId('product-name') });
    this.productNames = page.getByTestId('product-name');

    this.productTitle = page.getByRole('heading', { level: 1 });
    this.productPrice = page.getByTestId('unit-price');
    this.addToCartButton = page.getByTestId('add-to-cart');
  }

  categoryFilter(name: string): Locator {
    return this.page.getByRole('checkbox', { name, exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.productCards.first()).toBeVisible();
  }

  async searchFor(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
    await expect(this.searchTerm).toHaveText(term);
  }

  async filterByCategory(name: string): Promise<void> {
    await this.categoryFilter(name).check();
    await expect(this.filterCompleted).toBeAttached();
  }

  /** Opens the product card at the given position in the grid and returns the product's name. */
  async openProductAt(index: number): Promise<string> {
    const card = this.productCards.nth(index);
    const name = (await card.getByTestId('product-name').innerText()).trim();
    await card.click();
    return name;
  }
}
