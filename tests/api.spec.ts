import { test, expect } from '@playwright/test';

test('Lấy danh sách tài khoản của khách bằng API', async({ request }) => {
  const response = await request.get('https://parabank.parasoft.com/parabank/services/bank/customers/12212/accounts');
  expect(response.status()).toBe(200);
 const body = await response.text();
 expect(body).toContain('CHECKING');
});


test('Lấy danh sách tài khoản của khách không tồn tại bằng API', async({ request }) => {
  const response = await request.get('https://parabank.parasoft.com/parabank/services/bank/customers/999999/accounts');
  expect(response.status()).toBe(400);
});

test( 'lấy thông tin khách hàng', async({request})=>{
  const response = await request.get('https://parabank.parasoft.com/parabank/services/bank/customers/12212');
  expect(response.status()).toBe(200);
});