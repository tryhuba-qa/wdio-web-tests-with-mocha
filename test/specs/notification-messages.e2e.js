import HomePage from "../../POM/home-page.js";
import NotificationMessages from "../../POM/notification-messages.js";

describe('Notification Messages', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.notificationMessagesLink.click();
    });

    it('should display header', async() => {
        await expect(NotificationMessages.header).toBeDisplayed();
        await expect(NotificationMessages.header).toHaveText('Notification Message');   
    });

    it('should display Notification', async() => {
        await expect(NotificationMessages.notification).toBeDisplayed();
  
        await expect(NotificationMessages.closeButton).toBeDisplayed();
        await expect(NotificationMessages.closeButton).toBeClickable();
    });
    it('should display [Click here] button', async() => {
        await expect(NotificationMessages.clickHere).toBeDisplayed();
        await expect(NotificationMessages.clickHere).toBeClickable();
    });

    it('should close notification', async() => {
        await NotificationMessages.clickOnTheButton();
        await expect(NotificationMessages.notification).toBeDisplayed();
        await NotificationMessages.closeTheNotification();
        await expect(NotificationMessages.notification).not.toExist();
    });

})