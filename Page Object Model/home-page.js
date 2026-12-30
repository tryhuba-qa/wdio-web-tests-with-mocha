import {BasePage} from './base-page.js';

class HomePage extends BasePage {
    get header() {
        return $('.heading');
    }
    get formAuthenticationLink() {
        return $('=Form Authentication');
    }
    get dragAndDropLink() {
        return $('=Drag and Drop');
    }
    get dropdownLink() {
        return $('=Dropdown');
    }
    get accessibilityIssuesLink() {
        return $('=Accessibility Issues');
    }
    get addRemoveLink(){
        return $('=Add/Remove Elements');
    }
    get dynamicContentLink(){
        return $('=Dynamic Content');
    }
    get notificationMessagesLink(){
        return $('=Notification Messages');
    } 
    get checkboxesLink(){
        return $('=Checkboxes');
    } 
    get radioButtonLink() {
        return $('=Radio Buttons');
    } 
    get hoversLink() {
        return $('=Hovers');
    } 
    get keyPressesLink() {
        return $('=Key Presses');
    }

}
export default new HomePage();