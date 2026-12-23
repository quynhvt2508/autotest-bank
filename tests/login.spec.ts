import { test } from '../fixtures';
import { expect } from '@playwright/test';
import {validUser} from '../test-data/users';

// ParaBank là web ngân hàng giả lập để luyện test.
// Tài khoản demo công khai của ParaBank: john / demo
test.describe('Đăng nhập ParaBank', () => {
  test('đăng nhập đúng thì vào được trang tài khoản', async ({page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);

    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log Out' })).toBeVisible();
  });

  test('đăng nhập sai mật khẩu thì báo lỗi', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('john', 'sai-mat-khau');

    await loginPage.expectLoginError();
  });

  test('đăng nhập tên không tồn tại thì báo lỗi', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('test123', 'demo');

    await loginPage.expectLoginError();
  });

 test('đăng xuất thì quay về form đăng nhập', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await page.getByRole('link', { name: 'Log Out' }).click();
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
    await expect(page.getByRole('link',{name: 'Log Out'})).toBeHidden(); 
  });

  test('Mở trang chuyển tiền thì thấy tiêu đề Transfer Funds', async ({page, loginPage, menuPage}) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await menuPage.openLink('Transfer Funds');
    await menuPage.expectHeading('Transfer Funds');
  });
  
  test('Mở trang tổng quan tài khoản thì thấy tiêu đề Accounts Overview', async ({page, loginPage, menuPage}) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await menuPage.openLink('Accounts Overview');
    await menuPage.expectHeading('Accounts Overview');
  });

  
  test('Mở trang thanh toán hóa đơn thì thấy tiêu đề Bill Payment Service', async ({page, loginPage, menuPage}) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await menuPage.openLink('Bill Pay');
    await menuPage.expectHeading('Bill Payment Service');
  });
  
  test('Mở trang mở tài khoản mới thì thấy tiêu đề Open New Acconut', async ({page, loginPage, menuPage}) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await menuPage.openLink('Open New Account');
    await menuPage.expectHeading('Open New Account');
  });

   test('Mở trang tìm kiếm giao dịch thì thấy tiêu đề Find transactions', async ({page, loginPage, menuPage}) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await menuPage.openLink('Find transactions');
    await menuPage.expectHeading('Find transactions');
  });

   test('Mở trang cập nhận thông tin liên hê thì thấy tiêu đề Update Contact Info', async ({page, loginPage, menuPage}) => {
    await loginPage.goto();
    await loginPage.login(validUser.username, validUser.password);
    await expect(page.getByText(/welcome john smith/i)).toBeVisible();
    await menuPage.openLink('Update Contact Info');
    await menuPage.expectHeading('Update Profile');
  });
});
