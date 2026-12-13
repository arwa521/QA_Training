class CheckoutPage {
    constructor(page) {
      this.page = page;
  
      // Page Elements
      this.firstName = page.getByPlaceholder('First Name');
      this.lastName = page.getByPlaceholder('Last Name');
      this.postalCode = page.getByPlaceholder('Zip/Postal Code');
  
      this.continueButton = page.getByRole('button', { name: 'Continue' });
      this.finishButton = page.getByRole('button', { name: 'Finish' });
      this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  
      this.errorMessage = page.locator('[data-test="error"]');
      this.completeHeader = page.locator('.complete-header');
    }
  
    // Fill Customer Information
    async fillCustomerInfo(firstName, lastName, postalCode) {
      await this.firstName.fill(firstName);
      await this.lastName.fill(lastName);
      await this.postalCode.fill(postalCode);
    }
  
    // Checkout Actions
    async continue() {
      await this.continueButton.click();
    }
  
    async finish() {
      await this.finishButton.click();
    }
  
    async cancel() {
      await this.cancelButton.click();
    }
  
    // Validations
    async getErrorMessage() {
      return await this.errorMessage.textContent();
    }
  
    async getCompleteMessage() {
      return await this.completeHeader.textContent();
    }
  }
  
  module.exports = CheckoutPage;