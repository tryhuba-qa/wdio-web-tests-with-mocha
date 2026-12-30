import HomePage from '../../Page Object Model/home-page.js';
import Dropdown from '../../Page Object Model/dropdown.js';

describe('Dropdown', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.dropdownLink.click();
    });

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(Dropdown.pageFooter).toBeDisplayed();
        await expect(Dropdown.homeLink).toBeDisplayed();
        await expect(Dropdown.homeLink).toBeClickable();

        await Dropdown.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display page header and default placeholder option', async () => {
        await expect(Dropdown.header).toBeDisplayed();
        await expect(Dropdown.header).toHaveText('Dropdown List');
        await expect(Dropdown.dropdownField).toBeDisplayed();
        await expect(Dropdown.dropdownField).toHaveText(expect.stringContaining('Please select an option'));
    });

    it('should select Option 1 from the dropdown', async () => {
        await Dropdown.selectOptionByValue('1');

        await expect(Dropdown.dropdownField).toHaveValue('1');
        await expect(Dropdown.dropdownField).toHaveText(expect.stringContaining('Option 1'));
    });

    it('should select Option 2 from the dropdown', async () => {
        await Dropdown.selectOptionByValue('2');

        await expect(Dropdown.dropdownField).toHaveValue('2');
        await expect(Dropdown.dropdownField).toHaveText(expect.stringContaining('Option 2'));
    });
});
