# ARENA

Playwright end-to-end test project.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (check with `node -v` and `npm -v`)
- Git
- VS Code (optional, with the "Playwright Test for VS Code" extension)

## 1. Setting up Playwright

Run these commands from the project folder:

```bash
# Create package.json
npm init -y

# Install Playwright Test and create the project scaffolding
npm init playwright@latest
```

The installer asks a few questions. A typical set of answers:

| Prompt | Suggested answer |
| --- | --- |
| TypeScript or JavaScript | TypeScript |
| Tests folder name | `tests` |
| Add a GitHub Actions workflow | No (optional) |
| Install Playwright browsers | Yes |

To add the pieces by hand:

```bash
# Install the test runner as a dev dependency
npm install -D @playwright/test

# Download the browsers (Chromium, Firefox, WebKit)
npx playwright install

# Optional: install only one browser, or the OS-level dependencies
npx playwright install chromium
npx playwright install --with-deps
```

Check the install:

```bash
npx playwright --version
```

### Project structure

```
ARENA/
├── tests/                  # test files (*.spec.ts)
├── playwright.config.ts    # Playwright configuration
├── package.json
└── README.md
```

## 2. Configuring the project

### playwright.config.ts

Key settings to review:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',          // where the tests live
  timeout: 30_000,             // per-test timeout
  retries: 0,                  // retry failed tests (e.g. 2 on CI)
  workers: 1,                  // parallel workers
  reporter: 'html',            // HTML report in playwright-report/
  use: {
    baseURL: 'https://your-app-url.example.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },
  ],
});
```

### Environment variables (optional)

Keep URLs and credentials out of the code:

```bash
npm install -D dotenv
```

1. Create a `.env` file in the project root, for example:
   ```
   BASE_URL=https://your-app-url.example.com
   USERNAME=your-user
   PASSWORD=your-password
   ```
2. Add `.env` to `.gitignore` so credentials are never committed.
3. Load it at the top of `playwright.config.ts`:
   ```ts
   import dotenv from 'dotenv';
   dotenv.config();
   ```
4. Read values in tests with `process.env.BASE_URL` and so on.

## 3. Writing a test case

Create a file such as `tests/example.spec.ts`:

```ts
import { test, expect } from '@playwright/test';

test('home page has a title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/.+/);
});
```

## 4. Running the tests

```bash
# Run all tests (headless, all configured projects)
npx playwright test

# Run a single file
npx playwright test tests/example.spec.ts

# Run a test by title
npx playwright test -g "home page has a title"

# Run on one browser/project
npx playwright test --project=chromium

# Watch the browser while it runs
npx playwright test --headed

# Debug step by step with the Playwright Inspector
npx playwright test --debug

# Interactive UI mode
npx playwright test --ui

# Run with a single worker or with retries
npx playwright test --workers=1
npx playwright test --retries=2
```

### Reports and traces

```bash
# Open the HTML report
npx playwright show-report

# Open a trace file from a failed test
npx playwright show-trace path/to/trace.zip
```

### Recording tests with codegen

```bash
npx playwright codegen https://your-app-url.example.com
```

### Handy npm scripts

Add these to `package.json` so you can use `npm test` and similar commands:

```json
"scripts": {
  "test": "playwright test",
  "test:headed": "playwright test --headed",
  "test:ui": "playwright test --ui",
  "report": "playwright show-report",
  "codegen": "playwright codegen"
}
```

## 5. Quick start (clone and run)

```bash
git clone <repo-url>
cd ARENA
npm install                 # install dependencies
npx playwright install      # download browsers
# create .env if the project uses one
npx playwright test         # run the tests
npx playwright show-report  # view the results
```

## 6. Updating Playwright

```bash
npm install -D @playwright/test@latest
npx playwright install
```
