import { HomePage } from "./home-page.js";

class RadioButton extends HomePage {
    get resultText() {
        return $('#result');
    }
    get header() {
        return $('h3');
    }
    get form() {
        return $('#radio-buttons');
    }
    get colorSection() {
        return $('#radio-buttons fieldset:nth-of-type(1)');
    }

    get colorLegend() {
        return $('#radio-buttons fieldset:nth-of-type(1) legend');
    }

    // Секція спорту (другий fieldset)
    get sportSection() {
        return $('#radio-buttons fieldset:nth-of-type(2)');
    }

    get sportLegend() {
        return $('#radio-buttons fieldset:nth-of-type(2) legend');
    }
    // Блок Favorite color
    get redRadio() {
        return $('#red');
    }

    get blueRadio() {
        return $('#blue');
    }

    get greenRadio() {
        return $('#green');
    }

    // Блок Favorite sport
    get footballRadio() {
        return $('input[name="sport"][value="football"]');
    }

    get tennisRadio() {
        return $('input[name="sport"][value="tennis"]');
    }

    get hockeyRadio() {
        return $('input[name="sport"][value="hockey"]');
    }
}
export default new RadioButton();