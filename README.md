# Appium + WebdriverIO Android Test Automation Demo

[![Android Tests](https://github.com/mghazalde/appium-webdriverio-android-demo/actions/workflows/android-tests.yml/badge.svg)](https://github.com/mghazalde/appium-webdriverio-android-demo/actions/workflows/android-tests.yml)

A portfolio project showing end-to-end mobile test automation for a native Android app:
**Appium (UiAutomator2) + WebdriverIO + TypeScript**, with page objects, Allure reports,
and a GitHub Actions pipeline that runs the tests on a real Android emulator on every push.

## Application under test

[My Demo App (Android)](https://github.com/saucelabs/my-demo-app-android), a demo e-commerce
app authored by **Sauce Labs**. This repository contains **only test code** — the APK is not
committed. Local setup and CI both download a pinned release
([`mda-2.3.0-27.apk`](https://github.com/saucelabs/my-demo-app-android/releases/tag/2.3.0))
from Sauce Labs' official releases page.

The app is a small shop: product catalog, sorting, product details, cart, and login with
known test users (a valid user, a locked-out user, and a visual user).

## Tech stack

| Layer | Choice |
| --- | --- |
| Test framework | WebdriverIO 10 (Mocha, `expect-webdriverio` assertions) |
| Mobile driver | Appium 4 with the UiAutomator2 driver |
| Language | TypeScript (compiled on the fly, typechecked in CI) |
| Reporting | Allure (artifact on every run, published to GitHub Pages from `main`) |
| CI | GitHub Actions + `android-emulator-runner` (Pixel 6 profile, API 31) |

## Test cases

| # | Area | Test case | What it verifies |
| --- | --- | --- | --- |
| 1 | Login | Valid login | `bob@example.com` signs in and lands on the **Products** catalog |
| 2 | Login | Locked-out user | `alice@example.com` is rejected with **"Sorry this user has been locked out."** |
| 3 | Catalog | Sort by price | Sorting **Price - Ascending** returns all visible prices in ascending order |
| 4 | Cart | Add to cart | Adding the first product sets the cart badge to **1** and the same product appears on the cart screen |

Selectors use the app's stable resource IDs (verified against the app's source layouts), and
every test restarts the app (`terminateApp` / `activateApp`) so tests are independent and can
run in any order.

## Project structure

```
.github/workflows/android-tests.yml   CI pipeline (emulator, tests, Allure report, Pages)
scripts/download-apk.mjs              Fetches the pinned APK from Sauce Labs releases
test/helpers/app.ts                   Selector helpers and app restart helper
test/pageobjects/                     Page objects (catalog, login, product, cart)
test/specs/                           Test suites (login, catalog)
wdio.conf.ts                          WebdriverIO configuration (capabilities, Appium service, reporters)
```

## Run locally

Prerequisites:

- **Node.js 22+** and **JDK 17**
- **Android SDK** with a bootable emulator (Android Studio, or `cmdline-tools` + `avdmanager`)
- An AVD, e.g. a Pixel 6 with API 31 (`google_apis;google_apis_playstore;x86_64`)

Steps:

```bash
git clone https://github.com/mghazalde/appium-webdriverio-android-demo.git
cd appium-webdriverio-android-demo

npm ci                  # installs Appium, the UiAutomator2 driver and the test framework
npm run app:download    # downloads the pinned APK into apps/

# start your emulator, then:
npm test
```

Reports:

```bash
npm run report:generate   # builds allure-report/ from allure-results/
npm run report:open       # opens the report in your browser
```

Useful knobs:

- `APK_PATH=/path/to/app.apk npm test` — run against a different build of the app
- `npm run typecheck` — TypeScript check without running tests

## CI pipeline

Every push and pull request runs [`.github/workflows/android-tests.yml`](.github/workflows/android-tests.yml):

1. Sets up JDK 17 and Node 22, installs dependencies (`npm ci`)
2. Downloads the pinned APK from Sauce Labs' official release
3. Typechecks the TypeScript sources
4. Boots an Android emulator (API 31, Pixel 6) with KVM acceleration
5. Starts Appium via WebdriverIO's Appium service and runs the full suite
6. Generates the Allure report and uploads it as a build artifact
7. Publishes the report to GitHub Pages on `main` runs

The latest report from `main` is published at
**https://mghazalde.github.io/appium-webdriverio-android-demo/**.

## Notes

- The APK version is pinned (`2.3.0`), so an upstream change cannot silently change what
  the tests run against.
- Appium server logs are uploaded as an artifact when a run fails.
- My Demo App is provided by Sauce Labs for test-automation practice; all credit for the app
  goes to Sauce Labs.

## License

MIT — see [LICENSE](LICENSE). This license covers the test code in this repository only, not
the My Demo App application.
