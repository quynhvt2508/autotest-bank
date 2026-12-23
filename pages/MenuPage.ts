import{Page, expect} from '@playwright/test';
export class MenuPage{
  constructor(private page: Page){}
  async openLink(namelink: string){
    await this.page.getByRole('link',{name: namelink}).click();
  }
  async expectHeading(nameheading: string){
    await expect(this.page.getByRole('heading', {name: nameheading})).toBeVisible();
  }
}