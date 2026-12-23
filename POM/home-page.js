export class HomePage {
    get homeLink() {
        return $('.home-link');
    } 

//всього 78 посилань-тестів
    get formAuthenticationLink() {
        return $('=Form Authentication');
    }
    get dragAndDropLink() {
        return $('=Drag and Drop');
    }
    get dropdownLink() {
        return $('=Dropdown');
    }
    get accessibilityIssuesLink() {
        return $('=Accessibility Issues');
    }
    get addRemoveElementsLink(){
        return $('=Add/Remove Elements');
    }
    get dynamicContentLink(){
        return $('=Dynamic Content');
    }
    get notificationMessagesLink(){
        return $('=Notification Messages');
    }    

}
export default new HomePage();