import { byId } from '../helpers/app'

class ProductScreen {
  get addToCartButton() { return $(byId('cartBt')) }
  get cartBadge() { return $(byId('cartTV')) }

  async addToCart(): Promise<void> {
    await this.addToCartButton.waitForDisplayed()
    await this.addToCartButton.click()
  }
}

export default new ProductScreen()
