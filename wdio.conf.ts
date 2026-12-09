import { join } from 'node:path'

const APK_PATH = process.env.APK_PATH ?? join(process.cwd(), 'apps', 'mda-2.3.0-27.apk')

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/**/*.spec.ts'],
  maxInstances: 1,

  logLevel: 'warn',
  bail: 0,
  waitforTimeout: 15000,
  connectionRetryTimeout: 180000,
  connectionRetryCount: 3,

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 180000
  },

  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false
    }]
  ],

  services: [
    ['appium', {
      command: 'appium',
      args: {
        address: '127.0.0.1',
        port: 4723,
        basePath: '/',
        relaxedSecurity: true
      },
      logPath: './appium-logs'
    }]
  ],

  capabilities: [{
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:app': APK_PATH,
    'appium:appPackage': 'com.saucelabs.mydemoapp.android',
    'appium:appActivity': '.view.activities.SplashActivity',
    'appium:appWaitActivity': '.view.activities.MainActivity',
    'appium:appWaitDuration': 60000,
    'appium:noReset': false,
    'appium:newCommandTimeout': 240,
    'appium:adbExecTimeout': 120000,
    'appium:uiautomator2ServerInstallTimeout': 120000,
    'appium:androidInstallTimeout': 180000
  }]
}
