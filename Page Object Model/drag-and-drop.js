import {BasePage} from './base-page.js';

class DragAndDrop extends BasePage {
    get header() {
        return $('h3');
    }
    get typeA() {
        return $('#column-a');
    }

     get typeB() {
        return $('#column-b');
    }

    async dragAndDropToTypeB() {
        await this.typeA.dragAndDrop(await this.typeB);
    }

    async dragAndDropToTypeA() {
        await this.typeB.dragAndDrop(await this.typeA);
    }


};

export default new DragAndDrop();