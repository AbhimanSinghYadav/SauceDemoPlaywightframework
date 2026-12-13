

import { testData } from '../data/testData';
import { test } from '../fixture/pageObjectFixture';
import { expect } from '@playwright/test';

test('Validate Login', async ({ page, login }) => {

    //await login.openapp();

   // await login.dologin();

    await expect(page).toHaveURL(testData.url.inventoryPageUrl);

});

test('Validate Cart', async ({ page, login, productList }) => {

    //await login.openapp();

    //await login.dologin();
    await page.waitForTimeout(5000);
    await expect(page).toHaveURL(/inventory.html/);

    await productList.addproducttocart();
    expect(await productList.Cartbadge.textContent()).toBe('1');
    await productList.clickoncarticon();

})

test('Validate Cartitem', async ({ page, login, productList, cart }) => {

    //await login.openapp();

    //await login.dologin();
    await expect(page).toHaveURL(/inventory.html/);

    await productList.addproducttocart();
    expect(await productList.Cartbadge.textContent()).toBe('1');
    await productList.clickoncarticon();

    await expect(cart.CartProduct).toHaveText('Sauce Labs Backpack');

})
