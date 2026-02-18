import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test.describe('Sauce Demo E2E', () => {
  test('login → add to cart → checkout', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login('standard_user', 'secret_sauce');

    await inventory.assertOnInventory();

    const item = 'Sauce Labs Backpack';
    await inventory.addItemToCart(item);
    await inventory.assertCartCount(1);

    await inventory.goToCart();
    await cart.assertItemInCart(item);

    await cart.checkout();
    await checkout.fillShippingInfo('Matthew', 'Ilejay', '90001');
    await checkout.finish();
    await checkout.assertOrderComplete();
  });

  test('invalid login shows error (negative test)', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login('standard_user', 'wrong_password');
    await login.assertLoginFailed();
  });
});
