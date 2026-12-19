import HomePage from "../../POM/home-page.js";
import DragAndDrop from "../../POM/drag-and-drop.js";

describe('Checking the link', () => {
       it('Checking the link', async () => {
        await browser.url('https://the-internet.herokuapp.com');

       await expect(HomePage.dragAndDropLink).toBeDisplayed();
      await expect(HomePage.dragAndDropLink).toBeClickable();
        });
});

describe('Drag and Drop', () => {

    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.dragAndDropLink.click();
    });

     afterEach(async () => {
            await HomePage.homeLink.click();
        });

    it('Items for verification', async () => {
    await expect(DragAndDrop.typeA).toBeDisplayed();
    await expect(DragAndDrop.typeB).toBeDisplayed();

     await expect(DragAndDrop.typeA).toHaveText('A');
     await expect(DragAndDrop.typeB).toHaveText('B');
    });

    it('Should drag and drop element type A to type B', async () => {
        await DragAndDrop.dragAndDropToTypeB;

        await expect(DragAndDrop.typeA).toHaveText('B');
        await expect(DragAndDrop.typeB).toHaveText('A');
    });
    it('Should drag and drop element type B to type A', async () => {
        await DragAndDrop.dragAndDropToTypeA;

        await expect(DragAndDrop.typeA).toHaveText('B');
        await expect(DragAndDrop.typeB).toHaveText('A');
    });

});


