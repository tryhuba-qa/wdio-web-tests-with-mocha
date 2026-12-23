import HomePage from '../../POM/home-page.js';
import DynamicContent from '../../POM/dynamic-content.js';

describe('Dynamic Content', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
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
    
    it('should display base page elements', async() => {
       await expect(DynamicContent.header).toBeDisplayed();
       await expect(DynamicContent.clickableLink).toBeDisplayed();
       await expect(DynamicContent.clickableLink).toBeClickable();
       await expect(DynamicContent.images).toBeElementsArrayOfSize(3);
       await expect(DynamicContent.texts).toBeElementsArrayOfSize(3);
    });



    it('Checking how content is displayed after the page reloads', async() => {
       await DynamicContent.clickOnLink();
       await verifyAllContentSections();
 
       await browser.refresh();
       await verifyAllContentSections();
    });
})