import { byId } from '../helpers/app'

class CartScreen {
  get items() { return $$(byId('titleTV')) }

  async firstItemTitle(): Promise<string> {
    const items = await this.items
    const first = items[0]
    await first.waitForDisplayed()
    return first.getText()
  }
}

export default new CartScreen()
