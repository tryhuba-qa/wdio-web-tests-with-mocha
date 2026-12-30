
import { BasePage } from './base-page.js';

class AccessibilityIssues extends BasePage {
    get header() {
        return $('h3');
    }
    get linkForChecked() {
        return $('=Show the fixed page')
    }
    get table() {
        return $('#known-issues');
    }
    get image() {
        return $('#profile-image');
    }
    get searchInput(){
        return $('#search-input');
    }
    get searchLabel() { 
        return $('label[for="search-input"]'); 
    }
    get selectName() {
        return $('#size-select');
    }
    get sizeLabel() { 
        return $('label[for="size-select"]'); 
    }
    get buttonName() {
        return $('#icon-button');
    }
    get linkName() {
        return $('#icon-link');
    }
    get colorContrast() {
        return $('#faint-text');
    }
    get arieRoles() {
        return $('#bad-role');
    }
    get headingOrder() {
        return $('#skipped-heading');
    }

    async clickOnTheLinkForChecked() {
      return this.linkForChecked.click();
    }
    async getHeadingOrderTag() {
      return this.headingOrder.getTagName();
    }



}

export default new AccessibilityIssues();