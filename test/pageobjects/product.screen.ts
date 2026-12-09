import { APP_PACKAGE, byId } from '../helpers/app'

class ProductScreen {
  // The product screen is a ScrollView and the button starts below the fold,
  // so scroll it into view with UiScrollable instead of only looking it up.
  get addToCartButton() {
    return $(`android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().resourceId("${APP_PACKAGE}:id/cartBt"))`)
  }
  get cartBadge() { return $(byId('cartTV')) }

  async addToCart(): Promise<void> {
    await this.addToCartButton.waitForDisplayed()
    await this.addToCartButton.click()
  }
}

export default new ProductScreen()
