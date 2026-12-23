import { HomePage } from "./home-page.js";

class Checkboxes extends HomePage {
    get header() {
        return $('h3');
    }
    get checkboxForm() {
        return $('#checkboxes');
    }
    get checkboxes() {
        return $$('#checkboxes input[type="checkbox"]');
    }

    get firstCheckbox() {
        return $('#checkboxes input[type="checkbox"]:nth-of-type(1)');
    }

    get secondCheckbox() {
        return $('#checkboxes input[type="checkbox"]:nth-of-type(2)');
    }

    async toggleFirstCheckbox() {
        await this.firstCheckbox.click();
    }

    async toggleSecondCheckbox() {
        await this.secondCheckbox.click();
    }
}
export default new Checkboxes();