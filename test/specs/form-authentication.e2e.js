import HomePage from '../../Page Object Model/home-page.js';
import FormAuthentication from '../../Page Object Model/form-authentication.js';

describe('Form Authentication', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.formAuthenticationLink.click();
    });

    async function verifyInvalidLogin(username, password, expectedError) {
        await FormAuthentication.login(username, password);

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining(expectedError));
    }

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(FormAuthentication.pageFooter).toBeDisplayed();
        await expect(FormAuthentication.homeLink).toBeDisplayed();
        await expect(FormAuthentication.homeLink).toBeClickable();

        await FormAuthentication.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display login page elements', async () => {
        await expect(FormAuthentication.header).toBeDisplayed();
        await expect(FormAuthentication.header).toHaveText('Login Page');
        await expect(FormAuthentication.usernameInput).toBeDisplayed();
        await expect(FormAuthentication.passwordInput).toBeDisplayed();
        await expect(FormAuthentication.loginButton).toBeDisplayed();
        await expect(FormAuthentication.loginButton).toBeClickable();
    });

    // Positive test case
    it('should login with valid credentials', async () => {
        await FormAuthentication.login('tomsmith', 'SuperSecretPassword!');

        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/secure');
        await expect(FormAuthentication.secureAreaHeader).toHaveText('Secure Area');
    });

    // Negative test cases
    it('should not login with invalid credentials', async () => {
        await verifyInvalidLogin('invalidUser', 'invalidPassword', 'Your username is invalid!');
    });

    it('should not login with invalid username', async () => {
        await verifyInvalidLogin('invalidUser', 'SuperSecretPassword!', 'Your username is invalid!');
    });

    it('should not login with invalid password', async () => {
        await verifyInvalidLogin('tomsmith', 'invalidPassword', 'Your password is invalid!');
    });

    it('should not login with empty credentials', async () => {
        await verifyInvalidLogin('', '', 'Your username is invalid!');
    });

    it('should not login with empty username', async () => {
        await verifyInvalidLogin('', 'SuperSecretPassword!', 'Your username is invalid!');
    });

    it('should not login with empty password', async () => {
        await verifyInvalidLogin('tomsmith', '', 'Your password is invalid!');
    });
});
