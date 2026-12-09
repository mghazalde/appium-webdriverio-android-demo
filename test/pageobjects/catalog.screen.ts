import { byId, byText } from '../helpers/app'

class CatalogScreen {
  get header() { return $(byId('productTV')) }
  get menuButton() { return $(byId('menuIV')) }
  get sortButton() { return $(byId('sortIV')) }
  get cartButton() { return $(byId('cartRL')) }
  get sortPriceAscending() { return $(byId('priceAscCL')) }
  get productTitles() { return $$(byId('titleTV')) }
  get productPrices() { return $$(byId('priceTV')) }

  async openMenuItem(label: string): Promise<void> {
    await this.menuButton.waitForDisplayed()
    await this.menuButton.click()
    const item = $(byText(label))
    await item.waitForDisplayed()
    await item.click()
  }

  async firstProductTitle(): Promise<string> {
    const first = this.productTitles[0]
    await first.waitForDisplayed()
    return first.getText()
  }

  async openFirstProduct(): Promise<void> {
    const first = this.productTitles[0]
    await first.waitForDisplayed()
    await first.click()
  }

  /** Visible prices as numbers, e.g. "$29.99" -> 29.99 */
  async visiblePrices(): Promise<number[]> {
    const prices: number[] = []
    for (const el of this.productPrices) {
      const text = await el.getText()
      prices.push(parseFloat(text.replace('$', '')))
    }
    return prices
  }
}

export default new CatalogScreen()
