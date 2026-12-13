class ProductsPage {

    constructor(page) {
      this.page = page;
  
      // Page Elements
      this.title = page.getByText('Products');
      this.products = page.locator('.inventory_item');
      this.cartButton = page.locator('.shopping_cart_link');
      this.cartBadge = page.locator('.shopping_cart_badge');
    }
  
    // Get products count
    async getProductsCount() {
      return await this.products.count();
    }
  
    // Get product by name
    getProduct(name) {
      return this.products.filter({
        has: this.page.getByText(name, { exact: true })
      });
    }
  
    // Add product to cart
    async addProductToCart(name) {
      await this.getProduct(name)
        .getByRole('button', { name: 'Add to cart' })
        .click();
    }
  
    // Remove product from cart
    async removeProductFromCart(name) {
      await this.getProduct(name)
        .getByRole('button', { name: 'Remove' })
        .click();
    }
  
    // Open cart
    async openCart() {
      await this.cartButton.click();
    }
  }
  
  module.exports = ProductsPage;