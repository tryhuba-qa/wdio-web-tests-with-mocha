import HomePage from "../../Page Object Model/home-page.js";
import DragAndDrop from "../../Page Object Model/drag-and-drop.js";

describe('Drag and Drop', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.dragAndDropLink.click();
    });

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(DragAndDrop.pageFooter).toBeDisplayed();
        await expect(DragAndDrop.homeLink).toBeDisplayed();
        await expect(DragAndDrop.homeLink).toBeClickable();

        await DragAndDrop.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display page header and draggable columns A and B by default', async () => {
        await expect(DragAndDrop.header).toBeDisplayed();
        await expect(DragAndDrop.header).toHaveText('Drag and Drop');

        await expect(DragAndDrop.typeA).toBeDisplayed();
        await expect(DragAndDrop.typeB).toBeDisplayed();
        await expect(DragAndDrop.typeA).toHaveText('A');
        await expect(DragAndDrop.typeB).toHaveText('B');
    });

    it('should drag and drop element A onto element B', async () => {
        await DragAndDrop.dragAndDropToTypeB();

        await expect(DragAndDrop.typeA).toHaveText('B');
        await expect(DragAndDrop.typeB).toHaveText('A');
    });

    it('should drag and drop element B onto element A', async () => {
        await DragAndDrop.dragAndDropToTypeA();

        await expect(DragAndDrop.typeA).toHaveText('B');
        await expect(DragAndDrop.typeB).toHaveText('A');
    });
});
