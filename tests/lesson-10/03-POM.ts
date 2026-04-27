import { Page } from '@playwright/test';

export class MyloginPage {
    page : Page; //page có kiểu Page đuợc import từ thư viện Playwright, page là đối tượng đại diện cho trang web mà chúng ta đang tương tác trong bài kiểm tra tự động hóa
    logoXpath : string = "//img[@class='logo']";
    usernameXpath : string = "//input[@id='user_login']";
    passwordXpath : string = "//input[@id='user_pass']";
    loginButtonXpath : string = "//input[@id='wp-submit']";
    rememberMeCheckboxXpath : string = "//input[@id='remember_me']";

    constructor(page : Page) {
        this.page = page;
    }
    //vì Xpath là cố định nên không cần truyền tham số vào constructor để khởi tạo các thuộc tính logoXpath, usernameXpath, passwordXpath, loginButtonXpath, rememberMeCheckboxXpath, LoginXpath của class MyloginPage
    //thuộc tính (method)
    async fillUsername(username : string) {
        await this.page.locator(this.usernameXpath).fill(username);
    }
    //thêm điền giá trị thêm async, await 
    async fillPassword(password : string) {
        await this.page.locator(this.passwordXpath).fill(password);
    }
    async clickLoginButton() {
        await this.page.locator(this.loginButtonXpath).click();
    }
}




