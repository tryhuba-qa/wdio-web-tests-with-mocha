import HomePage from '../../POM/home-page.js';
import Hovers from '../../POM/hovers.js';

describe('Hovers', () => {
    beforeEach(async () => {
        await browser.url('https://the-internet.herokuapp.com');
        await HomePage.hoversLink.click();
    });

    async function verifyUserHover(index, expectedName) {
        await Hovers.hoverOverAvatar(index);

        await expect(Hovers.captions[index]).toBeDisplayed();
        await expect(Hovers.userNames[index]).toBeDisplayed();
        await expect(Hovers.userNames[index]).toHaveText(expectedName);
        await expect(Hovers.profileLinks[index]).toBeDisplayed();
        await expect(Hovers.profileLinks[index]).toBeClickable();
    }

    it('should display page header with correct text', async () => {
        await expect(Hovers.header).toBeDisplayed();
        await expect(Hovers.header).toHaveText('Hovers');
    });

    it('should display three user avatars', async () => {
        await expect(Hovers.avatars).toBeElementsArrayOfSize(3);

        for (let i = 0; i < 3; i++) {
            await expect(Hovers.avatars[i]).toBeDisplayed();
        }
    });

    it('should hide user captions and profile links by default', async () => {
        for (let i = 0; i < 3; i++) {
            await expect(Hovers.captions[i]).not.toBeDisplayed();
            await expect(Hovers.profileLinks[i]).not.toBeClickable();
        }
    });

    it('should display info for user1 on hover', async () => {
        await verifyUserHover(0, 'name: user1');
    });

    it('should display info for user2 on hover', async () => {
        await verifyUserHover(1, 'name: user2');
    });

    it('should display info for user3 on hover', async () => {
        await verifyUserHover(2, 'name: user3');
    });

    it('should navigate to user1 profile page when clicking View profile link', async () => {
        await Hovers.clickOnProfileLink(0);
        await expect(browser).toHaveUrl(expect.stringContaining('/users/1'));
    });

    it('should navigate to user2 profile page when clicking View profile link', async () => {
        await Hovers.clickOnProfileLink(1);
        await expect(browser).toHaveUrl(expect.stringContaining('/users/2'));
    });
    
    it('should navigate to user3 profile page when clicking View profile link', async () => {
        await Hovers.clickOnProfileLink(2);
        await expect(browser).toHaveUrl(expect.stringContaining('/users/3'));
    });
});
