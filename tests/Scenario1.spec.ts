import { test, expect } from '@playwright/test';

test('Verify that a user can log in, select a product, add it to the cart, and successfully complete the checkout process', async ({ page }) => {

    
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/inventory/);

    
    await page.getByRole('button', { name: 'Add to cart' }).first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart/);
    await page.getByRole('button', { name: 'Checkout' }).click();

    
    await page.getByPlaceholder('First Name').fill('John');
    await page.getByPlaceholder('Last Name').fill('Tester');
    await page.getByPlaceholder('Zip/Postal Code').fill('500001');
    await page.getByRole('button', { name: 'Continue' }).click();

    
    await expect(page).toHaveURL(/checkout-step-two/);
    await page.getByRole('button', { name: 'Finish' }).click();

   
    await expect(page).toHaveURL(/checkout-complete/);
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
});
