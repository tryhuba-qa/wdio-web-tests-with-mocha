import { Key } from 'webdriverio';
import HomePage from '../../Page Object Model/home-page.js';
import KeyPresses from '../../Page Object Model/key-presses.js';

describe('Key Presses', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.keyPressesLink.click();
    });

    async function verifyKeyPress(key, expectedText) {
        await KeyPresses.pressKey(key);
        await expect(KeyPresses.result).toBeDisplayed();
        await expect(KeyPresses.result).toHaveText(`You entered: ${expectedText}`);
    }

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(KeyPresses.pageFooter).toBeDisplayed();
        await expect(KeyPresses.homeLink).toBeDisplayed();
        await expect(KeyPresses.homeLink).toBeClickable();

        await KeyPresses.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display page header with correct text', async () => {
        await expect(KeyPresses.header).toBeDisplayed();
        await expect(KeyPresses.header).toHaveText('Key Presses');
    });

    it('should display input field and empty result text by default', async () => {
        await expect(KeyPresses.input).toBeDisplayed();
        await expect(KeyPresses.result).toHaveText('');
    });

    it('should display "You entered: SPACE" when pressing SPACE', async () => {
        await verifyKeyPress(Key.Space, 'SPACE');
    });

    it('should display "You entered: TAB" when pressing TAB', async () => {
        await verifyKeyPress(Key.Tab, 'TAB');
    });

    it('should display "You entered: ESCAPE" when pressing ESCAPE', async () => {
        await verifyKeyPress(Key.Escape, 'ESCAPE');
    });

    it('should display "You entered: UP" when pressing ARROW UP', async () => {
        await verifyKeyPress(Key.ArrowUp, 'UP');
    });

    it('should display "You entered: DOWN" when pressing ARROW DOWN', async () => {
        await verifyKeyPress(Key.ArrowDown, 'DOWN');
    });

    it('should display "You entered: LEFT" when pressing ARROW LEFT', async () => {
        await verifyKeyPress(Key.ArrowLeft, 'LEFT');
    });

    it('should display "You entered: RIGHT" when pressing ARROW RIGHT', async () => {
        await verifyKeyPress(Key.ArrowRight, 'RIGHT');
    });
});
