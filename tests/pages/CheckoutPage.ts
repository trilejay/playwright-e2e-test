import { expect, Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  private firstName = () => this.page.locator('[data-test="firstName"]');
  private lastName = () => this.page.locator('[data-test="lastName"]');
  private postalCode = () => this.page.locator('[data-test="postalCode"]');
  private continueBtn = () => this.page.locator('[data-test="continue"]');
  private finishBtn = () => this.page.locator('[data-test="finish"]');
  private completeHeader = () => this.page.locator('.complete-header');

  async fillShippingInfo(first: string, last: string, zip: string) {
    await this.firstName().fill(first);
    await this.lastName().fill(last);
    await this.postalCode().fill(zip);
    await this.continueBtn().click();
  }

  async finish() {
    await this.finishBtn().click();
  }

  async assertOrderComplete() {
    await expect(this.completeHeader()).toHaveText('Thank you for your order!');
  }
}
