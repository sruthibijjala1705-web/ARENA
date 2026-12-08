import { test, expect } from '@playwright/test';

test('Login validation and cart removal', async ({ page }) => {

    // 1. Launch the application
    await page.goto('https://www.saucedemo.com/');

    // 2-3. Invalid credentials and login
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').fill('wrong_password');
    await page.getByRole('button', { name: 'Login' }).click();

    // 4. Verify the error message
    await expect(page.locator('[data-test="error"]')).toContainText(
        'Username and password do not match any user in this service'
    );

    // 5. Login with valid credentials
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    // 6. Verify the Products page
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');

    // 7. Sort by Price (low to high)
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    // 8. Verify ascending price order
    const priceTexts = await page.locator('.inventory_item_price').allTextContents();
    const prices = priceTexts.map(p => parseFloat(p.replace('$', '')));
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);

    // 9. Add two products to the cart
    const names = await page.locator('.inventory_item_name').allTextContents();
    const addButtons = page.getByRole('button', { name: 'Add to cart' });
    await addButtons.first().click();
    await addButtons.first().click(); // first one is now "Remove", so this adds the next product

    // 10. Verify the cart badge shows 2
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    // 11. Open the cart
    await page.locator('.shopping_cart_link').click();
    await expect(page).toHaveURL(/cart/);

    // 12. Verify both selected products are displayed
    const cartItems = page.locator('.cart_item');
    await expect(cartItems).toHaveCount(2);
    await expect(page.locator('.inventory_item_name')).toHaveText([names[0], names[1]]);

    // 13. Remove one product
    await page.getByRole('button', { name: 'Remove' }).first().click();

    // 14. Verify only one product remains
    await expect(cartItems).toHaveCount(1);

    // 15. Verify the cart badge shows 1
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 16. Continue Shopping
    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    // 17. Verify redirect to the Products page
    await expect(page).toHaveURL(/inventory/);
    await expect(page.locator('.title')).toHaveText('Products');
});
