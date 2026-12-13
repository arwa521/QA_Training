class LoginPage {

    constructor(page) {
      this.page = page;
  
      // Page Elements
      this.username = page.getByPlaceholder('Username');
      this.password = page.getByPlaceholder('Password');
      this.loginButton = page.getByRole('button', { name: 'Login' });
    }
  
    // Login Action
    async login(username, password) {
      await this.username.fill(username);
      await this.password.fill(password);
      await this.loginButton.click();
    }
  
  }
  
  module.exports = LoginPage;