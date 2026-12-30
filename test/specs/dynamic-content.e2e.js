import HomePage from '../../Page Object Model/home-page.js';
import DynamicContent from '../../Page Object Model/dynamic-content.js';

describe('Dynamic Content', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.dynamicContentLink.click();
    });

    async function verifyAllContentSections() {
        for (let i = 0; i < 3; i++) {
            await expect(DynamicContent.getImageByIndex(i)).toBeDisplayed();
            await expect(DynamicContent.getImageByIndex(i)).toHaveAttribute('src');
            await expect(DynamicContent.getTextByIndex(i)).toBeDisplayed();
            await expect(DynamicContent.getTextByIndex(i)).toHaveText(/\S+/);
        }
    }

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(DynamicContent.pageFooter).toBeDisplayed();
        await expect(DynamicContent.homeLink).toBeDisplayed();
        await expect(DynamicContent.homeLink).toBeClickable();

        await DynamicContent.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display base page elements', async () => {
        await expect(DynamicContent.header).toBeDisplayed();
        await expect(DynamicContent.header).toHaveText('Dynamic Content');
        await expect(DynamicContent.clickableLink).toBeDisplayed();
        await expect(DynamicContent.clickableLink).toBeClickable();
        await expect(DynamicContent.images).toBeElementsArrayOfSize(3);
        await expect(DynamicContent.texts).toBeElementsArrayOfSize(3);
    });

    it('should keep all content sections displayed after page reload', async () => {
        await DynamicContent.clickOnLink();
        await verifyAllContentSections();

        await browser.refresh();
        await verifyAllContentSections();
    });
});
