# playwright-e2e-test
A small end-to-end automation suite I built with Playwright + TypeScript using the Page Object Model. Tests login, add-to-cart, and checkout flows on a sample e-commerce website (https://www.saucedemo.com/).

## Tech
- Playwright Test runner
- Page Object Model
- GitHub Actions CI

## Run locally
```bash
npm install
npx playwright install
npm test
npm run report
