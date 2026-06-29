import { Locator , Page } from "@playwright/test";
export class MaterialPage { //ui page
    page : Page; //Page là thuộc tính của Playwright, đại diện cho một tab trình duyệt
    bai1Locator : Locator; //thuộc tính phần tử trên trang
    constructor(page: Page) {
        this.page = page;
        this.bai1Locator =this.page.locator('//a[text()="Bài học 1: Register Page (có đủ các element)"]');
    }
    async clickLesson(name: string) {
        if( name =="bai1") {
            await this.bai1Locator.click();
        }
        //assertion vào POM
    } //async await là các hành động, click, select ...

}