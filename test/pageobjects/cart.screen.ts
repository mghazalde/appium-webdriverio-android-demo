import { byId } from '../helpers/app'

class CartScreen {
  get items() { return $$(byId('titleTV')) }

  async firstItemTitle(): Promise<string> {
    const first = this.items[0]
    await first.waitForDisplayed()
    return first.getText()
  }
}

export default new CartScreen()
