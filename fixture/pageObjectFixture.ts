import { test as base } from '@playwright/test'
import LoginPage from '../pages/LoginPage';
import productListPage from '../pages/productListPage';
import CartPage from '../pages/cartPage';

    type MyFixtures = {
       login:LoginPage;
       productList:productListPage;
       cart:CartPage;
    };

    export const test = base.extend<MyFixtures>({
        login: async ({ page }, use) => {
            await use(new LoginPage(page));
        },
        productList: async ({ page }, use) => {
            await use(new productListPage(page));
        },
        cart: async ({ page }, use) => {
            await use(new CartPage(page));
        }
    });