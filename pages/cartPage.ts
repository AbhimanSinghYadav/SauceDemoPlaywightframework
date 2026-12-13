import {Page,Locator} from '@playwright/test'

export default class CartPage{

      page:Page;
      CartProduct:Locator;


   constructor(page:Page){

    this.page=page;
    this.CartProduct=page.locator('.inventory_item_name');
   }
}
