import {BasePage} from './base-page.js';

class NotificationMessages extends BasePage {
get header() {
    return $('h3');
}
get notification() {
    return $('#flash')
}
get clickHere() {
    return $('=Click here')
}
get closeButton() {
    return $('.close')
}
async clickOnTheButton() {
    return this.clickHere.click();
}
async closeTheNotification() {
    return (await this.closeButton).click();
}

}
export default new NotificationMessages();