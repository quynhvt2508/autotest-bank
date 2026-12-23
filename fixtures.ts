import { test as base } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { MenuPage } from './pages/MenuPage';
type MyFixtures = {
    loginPage: LoginPage;
    menuPage: MenuPage;
};

export const test = base.extend<MyFixtures>({
    loginPage:async({page}, use)=>{
        await use(new LoginPage(page));
    },
    menuPage:async({page}, use)=>{
        await use(new MenuPage(page));
    },
});