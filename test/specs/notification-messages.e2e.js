import HomePage from '../../Page Object Model/home-page.js';
import NotificationMessages from '../../Page Object Model/notification-messages.js';

describe('Notification Messages', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.notificationMessagesLink.click();
    });

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(NotificationMessages.pageFooter).toBeDisplayed();
        await expect(NotificationMessages.homeLink).toBeDisplayed();
        await expect(NotificationMessages.homeLink).toBeClickable();

        await NotificationMessages.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display page header with correct text', async () => {
        await expect(NotificationMessages.header).toBeDisplayed();
        await expect(NotificationMessages.header).toHaveText('Notification Message');
    });

    it('should display default notification banner and close button', async () => {
        await expect(NotificationMessages.notification).toBeDisplayed();
        await expect(NotificationMessages.closeButton).toBeDisplayed();
        await expect(NotificationMessages.closeButton).toBeClickable();
    });

    it('should display "Click here" link as clickable', async () => {
        await expect(NotificationMessages.clickHere).toBeDisplayed();
        await expect(NotificationMessages.clickHere).toBeClickable();
    });

    it('should display valid notification text and close notification on click', async () => {
        await NotificationMessages.clickOnTheButton();
        await expect(NotificationMessages.notification).toBeDisplayed();

        const messageText = await NotificationMessages.notification.getText();
        const isValidMessage =
            messageText.includes('Action successful') ||
            messageText.includes('Action unsuccesful, please try again');
        expect(isValidMessage).toBe(true);

        await NotificationMessages.closeTheNotification();
        await expect(NotificationMessages.notification).not.toExist();
    });
});
