import {HomePage} from './home-page.js';

class Dropdown extends HomePage {
    get header() {
        return $('h3');
    }
    
    get dropdownField() {
        return $('#dropdown');
    }

    async selectOptionByValue(value) {
        await this.dropdownField.selectByAttribute('value', value);
    }


}

export default new Dropdown();