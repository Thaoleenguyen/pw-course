import { test } from '@playwright/test'; //importing test object from playwright

test('basic actions', async ({ page }) => {
    await test.step('step 1 : navigate', async () => {
        // Navigate to the example page
        await page.goto('https://material.playwrightvn.com/');
    });


    await test.step('step 2 : click ', async () => {
        // Perform a click action on a link
        await page.locator("//a[text()='Bài học 1: Register Page (có đủ các element)']").click();
    });
    await test.step('step 3 : input', async () => {
        // Fill out the registration form
        await page.locator("//input[@id='username']").fill('thaotest');
        await page.locator("//input[@id='email']").pressSequentially("thaotest@example.com", { delay: 1_000 });
    });
    await test.step('step 4 : radio button', async () => {
        let isCheckedMale = await page.locator("//input[@id='male']").isChecked();
        console.log(isCheckedMale);
        await page.locator("//input[@id='male']").check();
        isCheckedMale = await page.locator("//input[@id='male']").isChecked();
        console.log(isCheckedMale);
    });
    await test.step('step 5:select',async()=>{
        await page.locator('//select[@id="country"]').selectOption({label :'Canada'});
    })
    await test.step('step 6: uploadfile',async()=>{
        await page.locator('//input[@id="profile"]').setInputFiles('tests\lesson5\datatest.txt');
    });
});