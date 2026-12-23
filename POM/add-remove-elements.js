import { HomePage } from "./home-page.js";

class AddRemoveElements extends HomePage {
    get header() {
        return $('h3');
    }
    get addElement() {
        return $('button[onclick="addElement()"]');
    }
    get deleteElement() {
        return $('button[onclick="deleteElement()"]', { strict: false });
    }
    get deleteArray() {
    return $$('#elements button.added-manually');
    }

    async clickOnAddElement(count = 1) {
      for (let i = 0; i < count; i++) {
        await this.addElement.click();
      }
    }

    async clickOnDeleteElement(count = 1) {
      for (let i = 0; i < count; i++) {
        await this.deleteElement.click();
    }
    }
}

export default new AddRemoveElements();