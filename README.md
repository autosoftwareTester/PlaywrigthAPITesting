# Playwright test framework

Install with `npm ci`, then run `npx playwright install` (`--with-deps` on Linux CI).

| Command | Runs |
| --- | --- |
| `npm test` | SauceDemo on Chromium, Firefox, and WebKit; ReqRes once |
| `npm run test:web` | SauceDemo on Chromium |
| `npm run test:api` | ReqRes only, without launching a browser |
| `npm run test:examples` | Standalone Playwright examples |
| `npx playwright show-report` | Latest HTML report |

- [Web specs](tests/web) are grouped by feature. Shared login behavior lives in the [login page object](core/web/pages/loginPage.ts).
- [API specs](tests/api) use the managed Playwright request fixture and [API clients](core/api/clients).
- [Fixtures](tests/fixtures) keep browser and request dependencies separate.
- [Test data](test-data) includes the spreadsheet used by the data-driven login spec.
- [Test plans](specs) describe expected behavior. The [planning seed](tests/seed.spec.ts) is not part of the regression run.

Set `REQRES_API_KEY` in an untracked `.env` or the process environment to run authenticated API tests. Set `SAUCEDEMO_BASE_URL` to override the default demo site. The Card API tests remain marked fixme until an endpoint and response contract are available.
