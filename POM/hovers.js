import { HomePage } from "./home-page.js";

class Hovers extends HomePage {
    get header() {
       return $('h3');
    }
 // Усі 3 аватари
    get avatars() {
       return $$('.figure img');
    }

// Усі 3 приховані підписи
    get captions() {
        return $$('.figure .figcaption');
    }

    // Усі 3 заголовки з іменами (h5)
    get userNames() {
        return $$('.figure .figcaption h5');
    }

    // Усі 3 посилання "View profile"
    get profileLinks() {
        return $$('.figure .figcaption a');
    }

    async hoverOverAvatar(index) {
        await this.avatars[index].moveTo();
    }
    async clickOnProfileLink(index) {
        await this.hoverOverAvatar(index);
        await this.profileLinks[index].click();
    }

}
export default new Hovers();