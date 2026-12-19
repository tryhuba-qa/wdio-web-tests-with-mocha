import HomePage from '../../POM/home-page.js';
import Dropdown from '../../POM/dropdown.js';

describe('Dropdown', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.dropdownLink.click();
    });

    afterEach(async () => {
        await HomePage.homeLink.click();
    });

    it('should select option 1 from the dropdown', async () => {
        await Dropdown.selectOptionByValue('1');

        await expect(Dropdown.dropdownField).toHaveValue('1');
        await expect (Dropdown.dropdownField.$('option[value="1"]')).toBeSelected();
        await expect(Dropdown.dropdownField).toHaveText(expect.stringContaining('Option 1'));

    });

        it('should select option 2 from the dropdown', async () => {
        await Dropdown.selectOptionByValue('2');

        await expect(Dropdown.dropdownField).toHaveValue('2');
        await expect (Dropdown.dropdownField.$('option[value="2"]')).toBeSelected();
        await expect(Dropdown.dropdownField).toHaveText(expect.stringContaining('Option 2'));

    });


});