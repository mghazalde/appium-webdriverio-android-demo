import { byId } from '../helpers/app'
import CatalogScreen from './catalog.screen'

class LoginScreen {
  get usernameInput() { return $(byId('nameET')) }
  get passwordInput() { return $(byId('passwordET')) }
  get loginButton() { return $(byId('loginBtn')) }
  get passwordError() { return $(byId('passwordErrorTV')) }

  /** From the catalog, open the drawer and go to the login form. */
  async open(): Promise<void> {
    await CatalogScreen.openMenuItem('Log In')
    await this.usernameInput.waitForDisplayed()
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.setValue(username)
    await this.passwordInput.setValue(password)
    if (await driver.isKeyboardShown()) {
      await driver.hideKeyboard()
    }
    await this.loginButton.click()
  }
}

export default new LoginScreen()
