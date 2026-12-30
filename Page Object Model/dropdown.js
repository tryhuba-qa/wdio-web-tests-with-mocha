import {BasePage} from './base-page.js';

class Dropdown extends BasePage {
    get header() {
        return $('h3');
    }
    
    get dropdownField() {
        return $('#dropdown');
    }

    async selectOptionByValue(value) {
        return this.dropdownField.selectByAttribute('value', value);
    }


}

export default new Dropdown();