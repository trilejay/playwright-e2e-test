import { expect, Page } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  private title = () => this.page.locator('.title');
  private cartBadge = () => this.page.locator('.shopping_cart_badge');
  private cartLink = () => this.page.locator('.shopping_cart_link');

  // Adds item by visible name
  async addItemToCart(itemName: string) {
    const item = this.page.locator('.inventory_item', {
      has: this.page.locator('.inventory_item_name', { hasText: itemName }),
    });
    await item.locator('button:has-text("Add to cart")').click();
  }

  async goToCart() {
    await this.cartLink().click();
  }

  async assertOnInventory() {
    await expect(this.title()).toHaveText('Products');
  }

  async assertCartCount(expected: number) {
    await expect(this.cartBadge()).toHaveText(String(expected));
  }
}
