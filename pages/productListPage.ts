import { Page,Locator } from "@playwright/test";

export default class ProdcutListPage{
   

         page:Page;
       addtocartbutton:Locator;
       Carticon:Locator;
       Cartbadge:Locator;

       constructor(page:Page){
           this.page=page;
           this.addtocartbutton=page.locator('#add-to-cart-sauce-labs-backpack');
           this.Carticon=page.locator('.shopping_cart_link');
           this.Cartbadge=page.locator('.shopping_cart_badge');
       }


      async addproducttocart(){

        await this.addtocartbutton.click();
      }

      async clickoncarticon(){
        await this.Carticon.click();
      }




    
}