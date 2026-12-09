import { relaunchApp } from '../helpers/app'
import CatalogScreen from '../pageobjects/catalog.screen'
import LoginScreen from '../pageobjects/login.screen'

describe('Login', () => {
  beforeEach(async () => {
    await relaunchApp()
  })

  it('logs in with valid credentials and lands on the product catalog', async () => {
    await LoginScreen.open()
    await LoginScreen.login('bob@example.com', '10203040')

    await expect(CatalogScreen.header).toBeDisplayed()
    await expect(CatalogScreen.header).toHaveText('Products')
  })

  it('rejects the locked-out user with an error message', async () => {
    await LoginScreen.open()
    await LoginScreen.login('alice@example.com', '10203040')

    await expect(LoginScreen.passwordError).toBeDisplayed()
    await expect(LoginScreen.passwordError).toHaveText('Sorry this user has been locked out.')
  })
})
