export class BasePage {
    get homeLink() {
        return $('.home-link');
    }
    
    get pageFooter() {
        return $('#page-footer');
    }

    async clickHomeLink() {
        await this.homeLink.click();
    }
    async open() {
        await browser.url('https://the-internet.herokuapp.com');
    }

}
