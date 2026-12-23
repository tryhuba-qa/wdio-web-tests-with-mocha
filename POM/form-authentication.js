import { HomePage } from './home-page.js';

class FormAuthentication extends HomePage {
     get header() {
        return $('h2');
     }

     get usernameInput() {
        return $('#username');
     }

     get passwordInput() {
        return $('#password');
     }

     get loginButton() {
        return $('.radius');
     }

     get errorMessage() {
         return $('#flash');
     }

      async clickOnTheLoginButton() {
         return this.loginButton.click();
      }

      async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.clickOnTheLoginButton();
      }
}
export default new FormAuthentication();