import { HomePage } from "./home-page.js";

class DynamicContent extends HomePage {

     get header() {
        return $('h3');
    }
    get clickableLink() {
        return $('p > a')
    }
    get images() {
        return $$('#content > .row > .large-2 > img');
    }
    get texts() {
        return $$('#content > .row > .large-2 + .large-10');
    }

    async clickOnLink() {
        return this.clickableLink.click();
    }

    async getImageByIndex(index) {
        return this.images[index];
    }

    async getTextByIndex(index) {
        return this.texts[index];
    }


}

export default new DynamicContent();