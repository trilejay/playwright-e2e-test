import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  private checkoutBtn = () => this.page.locator('[data-test="checkout"]');

  async assertItemInCart(itemName: string) {
    await expect(this.page.locator('.inventory_item_name', { hasText: itemName })).toBeVisible();
  }

  async checkout() {
    await this.checkoutBtn().click();
  }
}
