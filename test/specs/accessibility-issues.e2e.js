import HomePage from '../../Page Object Model/home-page.js';
import AccessibilityIssues from '../../Page Object Model/accessibility-issues.js';

describe('Accessibility Issues', () => {
    beforeEach(async () => {
        await HomePage.open();
        await HomePage.accessibilityIssuesLink.click();
    });

    it('should display footer and navigate to home page when clicking home link', async () => {
        await expect(AccessibilityIssues.pageFooter).toBeDisplayed();
        await expect(AccessibilityIssues.homeLink).toBeDisplayed();
        await expect(AccessibilityIssues.homeLink).toBeClickable();

        await AccessibilityIssues.clickHomeLink();
        await expect(browser).toHaveUrl('https://the-internet.herokuapp.com/');
        await expect(HomePage.header).toHaveText('Welcome to the-internet');
    });

    describe('Initial state (with intentional issues)', () => {
        it('should display base page elements', async () => {
            await expect(AccessibilityIssues.header).toBeDisplayed();
            await expect(AccessibilityIssues.linkForChecked).toBeDisplayed();
            await expect(AccessibilityIssues.linkForChecked).toBeClickable();
            await expect(AccessibilityIssues.table).toBeDisplayed();
        });

        it('should have missing alt attribute on the image', async () => {
            await expect(AccessibilityIssues.image).toBeDisplayed();
            await expect(AccessibilityIssues.image).not.toHaveAttribute('alt', '');
        });

        it('should have missing labels for search input and size select', async () => {
            await expect(AccessibilityIssues.searchInput).toBeDisplayed();
            await expect(AccessibilityIssues.searchLabel).not.toExist();

            await expect(AccessibilityIssues.selectName).toBeDisplayed();
            await expect(AccessibilityIssues.sizeLabel).not.toExist();
        });

        it('should have missing aria-labels on button and link', async () => {
            await expect(AccessibilityIssues.buttonName).toBeDisplayed();
            await expect(AccessibilityIssues.buttonName).not.toHaveAttribute('aria-label', '');

            await expect(AccessibilityIssues.linkName).toBeDisplayed();
            await expect(AccessibilityIssues.linkName).not.toHaveAttribute('aria-label', '');
        });

        it('should have low color contrast', async () => {
            await expect(AccessibilityIssues.colorContrast).toBeDisplayed();
            await expect(AccessibilityIssues.colorContrast).toHaveAttribute('style', 'color: #cccccc;');
        });

        it('should have an invalid ARIA role attribute', async () => {
            await expect(AccessibilityIssues.arieRoles).toBeDisplayed();
            // Intentional typo on the demo page: 'buton' instead of 'button'
            await expect(AccessibilityIssues.arieRoles).toHaveAttribute('role', 'buton');
        });

        it('should have an incorrect heading order tag', async () => {
            await expect(AccessibilityIssues.headingOrder).toBeDisplayed();
            const tag = await AccessibilityIssues.getHeadingOrderTag();
            expect(tag).not.toBe('h4');
        });
    });

    describe('Fixed state (after clicking the fix link)', () => {
        beforeEach(async () => {
            await AccessibilityIssues.clickOnTheLinkForChecked();
        });

        it('should add alt attribute to the image', async () => {
            await expect(AccessibilityIssues.image).toHaveAttribute('alt', 'Profile photo');
        });

        it('should add labels for search input and size select', async () => {
            await expect(AccessibilityIssues.searchLabel).toExist();
            await expect(AccessibilityIssues.searchLabel).toHaveText('Search');

            await expect(AccessibilityIssues.sizeLabel).toExist();
            await expect(AccessibilityIssues.sizeLabel).toHaveText('Size');
        });

        it('should add aria-labels to button and link', async () => {
            await expect(AccessibilityIssues.buttonName).toHaveAttribute('aria-label', 'Settings');
            await expect(AccessibilityIssues.linkName).toHaveAttribute('aria-label', 'Home');
        });

        it('should fix color contrast', async () => {
            await expect(AccessibilityIssues.colorContrast).toHaveAttribute('style', 'color: #595959;');
        });

        it('should fix the ARIA role attribute', async () => {
            await expect(AccessibilityIssues.arieRoles).toHaveAttribute('role', 'button');
        });

        it('should fix the heading order tag to h4', async () => {
            const tag = await AccessibilityIssues.getHeadingOrderTag();
            expect(tag).toBe('h4');
        });
    });
});
