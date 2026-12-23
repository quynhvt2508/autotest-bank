# ParaBank UI Automation Tests

 Playwright + TypeScript test project for ParaBank, a demo banking website.

 ## Test coverage

- Login: valid, wrong password, non-existent username
- Logout
- Open pages: Transfer Funds, Accounts Overview, Bill Pay, Open New Account, Find Transactions, Update Contact Info

## How to run

```bash
npm install
npx playwright install chromium
npm test
npx playwright show-report
```

## Project structure

- `tests/` — test cases
- `pages/` — Page Object Model classes (LoginPage, MenuPage)
- `fixtures.ts` — custom fixtures that provide page objects to tests
- `test-data/` — test data

## Notes

ParaBank is a demo banking website. Sometimes it accepts a wrong
password, so the two negative login tests can fail because of a
ParaBank bug, not a test bug. The HTML report screenshot shows the
account page after a wrong-password login as evidence.