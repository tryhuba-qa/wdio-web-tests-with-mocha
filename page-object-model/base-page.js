class BasePage {
    get formAuthenticationLink() {
        return $('=Form Authentication');
    }
    get dragAndDropLink() {
        return $('=Drag and Drop');
    }
}
export default new BasePage();