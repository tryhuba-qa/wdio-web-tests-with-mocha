export class HomePage {
    get homeLink() {
        return $('.home-link');
    }
    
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
}
export default new HomePage();