import {HomePage} from './home-page.js';

class DragAndDrop extends HomePage {

    get typeA() {
        return $('#column-a');
    }

     get typeB() {
        return $('#column-b');
    }

    get dragAndDropToTypeB() {
        return this.typeA.dragAndDrop(this.typeB);
    }

    get dragAndDropToTypeA() {
        return this.typeB.dragAndDrop(this.typeA);
    }

};

export default new DragAndDrop();