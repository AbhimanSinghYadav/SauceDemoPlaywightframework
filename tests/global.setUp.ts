import { expect } from '@playwright/test';
import { testData } from '../data/testData';
import { test } from '../fixture/pageObjectFixture';


test('Validate authentication', async ({ page, login }) => {



    await login.openapp();
    await login.dologin();
    await expect(page).toHaveURL(testData.url.inventoryPageUrl);
    await page.context().storageState({ path: 'authuserstate.json' });


})