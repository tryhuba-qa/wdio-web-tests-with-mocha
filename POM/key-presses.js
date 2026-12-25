import { HomePage } from "./home-page.js";

class KeyPresses extends HomePage {
   get header() {
    return $('h3');
   }
   get input() {
    return $('#target');
   }
   get result() {
    return $('#result');
   }

   async pressKey(key) {
        await this.input.click(); // ставимо фокус у поле вводу
        await browser.keys(key);
    }

}
export default new KeyPresses();