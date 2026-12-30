import HomePage from '../../Page Object Model/home-page.js';
import RadioButton from '../../Page Object Model/radio-buttons.js';

describe('Radio Buttons', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.radioButtonLink.click();
    });

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(RadioButton.pageFooter).toBeDisplayed();
        await expect(RadioButton.homeLink).toBeDisplayed();
        await expect(RadioButton.homeLink).toBeClickable();

        await RadioButton.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    it('should display page header with correct text', async () => {
        await expect(RadioButton.header).toBeDisplayed();
        await expect(RadioButton.header).toHaveText('Radio Buttons');
    });

    it('should display form with Favorite color and Favorite sport sections', async () => {
        await expect(RadioButton.form).toBeDisplayed();

        await expect(RadioButton.colorSection).toBeDisplayed();
        await expect(RadioButton.colorLegend).toBeDisplayed();
        await expect(RadioButton.colorLegend).toHaveText('Favorite color');

        await expect(RadioButton.sportSection).toBeDisplayed();
        await expect(RadioButton.sportLegend).toBeDisplayed();
        await expect(RadioButton.sportLegend).toHaveText('Favorite sport');
    });

    it('should display all color radio buttons as clickable', async () => {
        await expect(RadioButton.redRadio).toBeDisplayed();
        await expect(RadioButton.redRadio).toBeClickable();

        await expect(RadioButton.blueRadio).toBeDisplayed();
        await expect(RadioButton.blueRadio).toBeClickable();

        await expect(RadioButton.greenRadio).toBeDisplayed();
        await expect(RadioButton.greenRadio).toBeClickable();
    });

    it('should have Blue selected by default in Favorite color section', async () => {
        await expect(RadioButton.redRadio).not.toBeChecked();
        await expect(RadioButton.blueRadio).toBeChecked();
        await expect(RadioButton.greenRadio).not.toBeChecked();
    });

    it('should display Football and Tennis as clickable and Hockey as disabled', async () => {
        await expect(RadioButton.footballRadio).toBeDisplayed();
        await expect(RadioButton.footballRadio).toBeClickable();

        await expect(RadioButton.tennisRadio).toBeDisplayed();
        await expect(RadioButton.tennisRadio).toBeClickable();

        await expect(RadioButton.hockeyRadio).toBeDisplayed();
        await expect(RadioButton.hockeyRadio).toBeDisabled();
    });

    it('should have no sport selected by default in Favorite sport section', async () => {
        await expect(RadioButton.footballRadio).not.toBeChecked();
        await expect(RadioButton.tennisRadio).not.toBeChecked();
        await expect(RadioButton.hockeyRadio).not.toBeChecked();
        await expect(RadioButton.hockeyRadio).toBeDisabled();
    });

    it('should display default selection in result text', async () => {
        await expect(RadioButton.resultText).toBeDisplayed();
        await expect(RadioButton.resultText).toHaveText('Color: blue, Sport: none');
    });

    it('should switch selected color and update result text', async () => {
        await RadioButton.redRadio.click();

        await expect(RadioButton.redRadio).toBeChecked();
        await expect(RadioButton.blueRadio).not.toBeChecked();
        await expect(RadioButton.greenRadio).not.toBeChecked();
        await expect(RadioButton.resultText).toHaveText('Color: red, Sport: none');
    });

    it('should select a sport and update result text without changing color', async () => {
        await RadioButton.tennisRadio.click();

        await expect(RadioButton.tennisRadio).toBeChecked();
        await expect(RadioButton.blueRadio).toBeChecked();
        await expect(RadioButton.resultText).toHaveText('Color: blue, Sport: tennis');

        await expect(RadioButton.greenRadio).not.toBeChecked();
        await expect(RadioButton.redRadio).not.toBeChecked();
        await expect(RadioButton.footballRadio).not.toBeChecked();
        await expect(RadioButton.hockeyRadio).toBeDisabled();
    });
});
