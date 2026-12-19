import HomePage from '../../POM/home-page.js';
import FormAuthentication from '../../POM/form-authentication.js';

describe('Checking the link', () => {
       it('Checking the link', async () => {
        await browser.url('https://the-internet.herokuapp.com');

       await expect(HomePage.formAuthenticationLink).toBeDisplayed();
      await expect(HomePage.formAuthenticationLink).toBeClickable();
        });
});

describe('Form Authentication', () => {

    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.formAuthenticationLink.click();
    });

     afterEach(async () => {
            await HomePage.homeLink.click();
            
        });

//Positive test cases

    it('should login with valid credentials', async () => {
        await FormAuthentication.login('tomsmith', 'SuperSecretPassword!');

        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/secure');
        await expect ( await $('h2')).toHaveText('Secure Area');

    });

 //Negative test cases 

    it('should not login with invalid credentials', async () => {
        await FormAuthentication.login('invalidUser', 'invalidPassword');

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining('Your username is invalid!'));

    });

    it('should not login with invalid email', async () => {
        await FormAuthentication.login('invalidUser', 'SuperSecretPassword!');

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining('Your username is invalid!'));

    });

    it('should not login with invalid password', async () => {
        await FormAuthentication.login('tomsmith', 'invalidPassword');

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining('Your password is invalid!'));

    });

    it('should not login with empty credentials', async () => {
        await FormAuthentication.login('', '');

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining('Your username is invalid!'));
    });

    it('should not login with empty email', async () => {
        await FormAuthentication.login('', 'SuperSecretPassword!');

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining('Your username is invalid!'));
    });

    it('should not login with empty password', async () => {
        await FormAuthentication.login('tomsmith', '');

        await expect(FormAuthentication.errorMessage).toBeDisplayed();
        await expect(FormAuthentication.errorMessage).toHaveText(expect.stringContaining('Your password is invalid!'));
    });
});


