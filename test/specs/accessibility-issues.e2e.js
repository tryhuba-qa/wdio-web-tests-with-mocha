import HomePage from '../../POM/home-page.js';
import AccessibilityIssues from '../../POM/accessibility-issues.js';

describe('Accessibility Issues', () => {
 
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.accessibilityIssuesLink.click();
    });
    
    afterEach(async () => {
        await HomePage.homeLink.click();
        });


    it('Elements with  accessibility issues on purpose', async () => {
       await expect(AccessibilityIssues.header).toBeDisplayed();

       await expect(AccessibilityIssues.linkForChecked).toBeDisplayed();
       await expect(AccessibilityIssues.linkForChecked).toBeClickable();

       await expect(AccessibilityIssues.table).toBeDisplayed();

       await expect(AccessibilityIssues.image).toBeDisplayed();
       await expect(AccessibilityIssues.image).not.toHaveAttribute('alt', '');

       await expect(AccessibilityIssues.searchInput).toBeDisplayed();
       await expect(AccessibilityIssues.searchLabel).not.toExist();

       await expect(AccessibilityIssues.selectName).toBeDisplayed();
       await expect(AccessibilityIssues.sizeLabel).not.toExist();

       await expect(AccessibilityIssues.buttonName).toBeDisplayed();
       await expect(AccessibilityIssues.buttonName).not.toHaveAttribute('aria-label', '');

       await expect(AccessibilityIssues.linkName).toBeDisplayed();
       await expect(AccessibilityIssues.linkName).not.toHaveAttribute('aria-label', '');

       await expect(AccessibilityIssues.colorContrast).toBeDisplayed();
       await expect(AccessibilityIssues.colorContrast).toHaveAttribute('style','color: #cccccc;');

       await expect(AccessibilityIssues.arieRoles).toBeDisplayed();
       //Навмисна помилка у написанні button - > buton
       await expect(AccessibilityIssues.arieRoles).toHaveAttribute('role', 'buton');

       await expect(AccessibilityIssues.headingOrder).toBeDisplayed();
       const tag = await AccessibilityIssues.headingOrder.getTagName();
           expect(tag).not.toBe('h4');
    });

    it('Click on the link for checked', async () => {
       await AccessibilityIssues.clickOnTheLinkForChecked();

       await expect(AccessibilityIssues.image).toHaveAttribute('alt', 'Profile photo');
      
       await expect(AccessibilityIssues.searchLabel).toExist();
       await expect(AccessibilityIssues.searchLabel).toHaveText('Search');

       await expect(AccessibilityIssues.sizeLabel).toExist();
       await expect(AccessibilityIssues.sizeLabel).toHaveText('Size');

       await expect(AccessibilityIssues.buttonName).toHaveAttribute('aria-label', 'Settings');

       await expect(AccessibilityIssues.linkName).toHaveAttribute('aria-label', 'Home');
      
       await expect(AccessibilityIssues.colorContrast).toHaveAttribute('style','color: #595959;');
      
       await expect(AccessibilityIssues.arieRoles).toHaveAttribute('role', 'button');
      
       const tag = await AccessibilityIssues.headingOrder.getTagName();
            expect(tag).toBe('h4');

    });
});