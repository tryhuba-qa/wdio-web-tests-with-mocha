import HomePage from "../../POM/home-page.js";
import Checkboxes from "../../POM/checkboxes.js";

describe('Checkboxes', () => {
    beforeEach(async () => {
            await browser.url('https://the-internet.herokuapp.com');
            await HomePage.checkboxesLink.click();
        });

    it('should display page header with correct text', async() =>{
        await expect(Checkboxes.header).toBeDisplayed();
        await expect(Checkboxes.header).toHaveText('Checkboxes');
    });

    it('should display checkboxes form and both checkboxes', async() =>{
        await expect(Checkboxes.checkboxForm).toBeDisplayed();
        await expect(Checkboxes.firstCheckbox).toBeDisplayed();
        await expect(Checkboxes.secondCheckbox).toBeDisplayed();
    });

    it('should have second checkbox checked and first unchecked by default', async() =>{
        await expect(Checkboxes.secondCheckbox).toBeChecked();
        await expect(Checkboxes.firstCheckbox).not.toBeChecked();
    });

    it('should uncheck second checkbox without affecting the first one', async() =>{
        await Checkboxes.secondCheckbox.click();
        await expect(Checkboxes.secondCheckbox).not.toBeChecked();
        await expect(Checkboxes.firstCheckbox).not.toBeChecked();
    });

    it('should check first checkbox without affecting the second one', async() =>{
        await Checkboxes.firstCheckbox.click();
        await expect(Checkboxes.firstCheckbox).toBeChecked();

        await expect(Checkboxes.secondCheckbox).toBeChecked();
    });

    it('should reset checkboxes to default state after page refresh', async () => {
    await Checkboxes.firstCheckbox.click();
    await Checkboxes.secondCheckbox.click();

    await browser.refresh();

    await expect(Checkboxes.firstCheckbox).not.toBeChecked();
    await expect(Checkboxes.secondCheckbox).toBeChecked();
});




})