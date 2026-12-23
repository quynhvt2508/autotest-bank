import { Page, expect } from '@playwright/test';

// Page Object: gom locator + hành động của trang đăng nhập vào một chỗ.
// Test chỉ gọi hàm, không lặp selector khắp nơi.
export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('index.htm');
  }

  async login(username: string, password: string) {
    await this.page.locator('input[name="username"]').fill(username);
    await this.page.locator('input[name="password"]').fill(password);
    await this.page.getByRole('button', { name: 'Log In' }).click();
  }

  async expectLoginError() {
    await expect(this.page.getByText(/could not be verified/i)).toBeVisible();
  }
}
