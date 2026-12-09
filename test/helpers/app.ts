export const APP_PACKAGE = 'com.saucelabs.mydemoapp.android'

export function byId(resourceId: string): string {
  return `id:${APP_PACKAGE}:id/${resourceId}`
}

export function byText(text: string): string {
  return `android=new UiSelector().text("${text}")`
}

/** Restarts the app under test so every test starts from a clean state. */
export async function relaunchApp(): Promise<void> {
  await driver.terminateApp(APP_PACKAGE)
  await driver.activateApp(APP_PACKAGE)
}
