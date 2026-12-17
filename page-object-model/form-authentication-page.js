class FormAuthentication extends BasePage {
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

     get clickOnTheLoginButton() {
        return this.loginButton.click();
     }

     get errorMessage() {
         return $('#flash');
     }

     async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.clickOnTheLoginButton;
     }
}
export default new FormAuthentication();