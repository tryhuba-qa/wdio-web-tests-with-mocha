import HomePage from "../../POM/home-page.js";
import AddRemoveElements from "../../POM/add-remove-elements.js";

describe('Add/Remove Elements', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.addRemoveElementsLink.click();
    });

     afterEach(async () => {
            await HomePage.homeLink.click();
        });

    it('Checking visual elements', async() => {
       await expect(AddRemoveElements.header).toBeDisplayed();
       await expect(AddRemoveElements.addElement).toBeDisplayed();
    });

    it('Testing the “Add” button', async() => {
       await AddRemoveElements.clickOnAddElement();

       await expect(AddRemoveElements.deleteElement).toBeDisplayed();
       await expect(AddRemoveElements.deleteElement).toBeClickable();
    });

    it('Make sure the number of clicks on the [ADD ITEM] button matches the number of items displayed in the [DELETE] section.', async() => {
       await AddRemoveElements.clickOnAddElement(5);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(5);
       await browser.refresh();

       await AddRemoveElements.clickOnAddElement(10);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(10);
       await browser.refresh();
    });

    it('Testing the "Delete" button', async() => {
       await AddRemoveElements.clickOnAddElement();

       await expect(AddRemoveElements.deleteElement).toBeDisplayed();
       await expect(AddRemoveElements.deleteElement).toBeClickable();

       await AddRemoveElements.clickOnDeleteElement();
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(0);
    });

    it('Make sure the number of times you click the [DELETE] button matches the number of items deleted', async() => {
       await AddRemoveElements.clickOnAddElement(10);
       await AddRemoveElements.clickOnDeleteElement(1);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(9);
       await browser.refresh();

       await AddRemoveElements.clickOnAddElement(10);
       await AddRemoveElements.clickOnDeleteElement(3);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(7);
       await browser.refresh();

       await AddRemoveElements.clickOnAddElement(10);
       await AddRemoveElements.clickOnDeleteElement(5);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(5);
       await browser.refresh();

       await AddRemoveElements.clickOnAddElement(10);
       await AddRemoveElements.clickOnDeleteElement(7);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(3);
       await browser.refresh();

       await AddRemoveElements.clickOnAddElement(10);
       await AddRemoveElements.clickOnDeleteElement(10);
       await expect(AddRemoveElements.deleteArray).toBeElementsArrayOfSize(0);
    });

});