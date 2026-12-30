import { BasePage } from './base-page.js';

class FormAuthentication extends BasePage {
    get header() {
        return $('h2');
    }

    get secureAreaHeader() {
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
        await this.loginButton.click();
    }

    async login(username, password) {
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.clickOnTheLoginButton();
    }
}

export default new FormAuthentication();
