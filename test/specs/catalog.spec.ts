import { relaunchApp } from '../helpers/app'
import CatalogScreen from '../pageobjects/catalog.screen'
import CartScreen from '../pageobjects/cart.screen'
import LoginScreen from '../pageobjects/login.screen'
import ProductScreen from '../pageobjects/product.screen'

async function loginAsStandardUser(): Promise<void> {
  await LoginScreen.open()
  await LoginScreen.login('bob@example.com', '10203040')
  await CatalogScreen.header.waitForDisplayed()
}

describe('Product catalog', () => {
  beforeEach(async () => {
    await relaunchApp()
    await loginAsStandardUser()
  })

  it('sorts products by price, ascending', async () => {
    await CatalogScreen.sortButton.click()
    await CatalogScreen.sortPriceAscending.click()
    // the dialog closes and the list re-renders in the chosen order
    await CatalogScreen.sortPriceAscending.waitForDisplayed({ reverse: true })

    const prices = await CatalogScreen.visiblePrices()
    expect(prices.length).toBeGreaterThan(1)
    const sorted = [...prices].sort((a, b) => a - b)
    expect(prices).toEqual(sorted)
  })

  it('adds a product to the cart and shows it on the cart screen', async () => {
    const title = await CatalogScreen.firstProductTitle()
    await CatalogScreen.openFirstProduct()

    await ProductScreen.addToCart()
    await expect(ProductScreen.cartBadge).toHaveText('1')

    await CatalogScreen.cartButton.click()
    expect(await CartScreen.firstItemTitle()).toBe(title)
  })
})
