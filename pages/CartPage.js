class CartPage {
    constructor(page) {
      this.page = page;
  
      // Page Elements
      this.cartItems = page.locator('.cart_item');
      this.productName = page.locator('.inventory_item_name');
      this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
      this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    }
  
    // Cart Actions
    async getCartItemsCount() {
      return await this.cartItems.count();
    }
  
    async checkout() {
      await this.checkoutButton.click();
    }
  
    async continueShopping() {
      await this.continueShoppingButton.click();
    }
  
    // Cart Validations
    async isProductVisible(name) {
      return await this.cartItems.filter({
        hasText: name
      }).isVisible();
    }
  
    async isCartPageVisible() {
      return this.page.url().includes('cart.html');
    }
  
    async isCheckoutPageVisible() {
      return this.page.url().includes('checkout-step-one.html');
    }
  
    async isProductsPageVisible() {
      return this.page.url().includes('inventory.html');
    }
  }
  
  module.exports = CartPage;