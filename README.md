# Toolshop Playwright suite

Playwright tests, written in TypeScript, for the Toolshop practice site at https://practicesoftwaretesting.com. They run in Chromium.

## Prerequisites

- [Node.js](https://nodejs.org/) LTS. Check with `node --version`.

## Install

```bash
npm ci
```

```bash
npx playwright install chromium
```

## Run

```bash
npm test
```

To see the HTML report after a run:

```bash
npx playwright show-report
```

## Folders

| Folder or file | What it holds |
|---|---|
| `pages/` | The page object, `ProductsPage`: the locators and actions for the product catalogue. |
| `helpers/` | Small shared functions used by the tests. |
| `tests/` | The test files, one per feature. |
| `playwright.config.ts` | Base URL, browser, reporters and the `data-test` attribute used by `getByTestId()`. |
