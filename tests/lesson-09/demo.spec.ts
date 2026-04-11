import { test } from '@playwright/test';
import { title } from 'process';
test ('demo test', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/04-xpath-personal-notes.html");
    
    const tile2 = await page.getByRole("heading", { name: "Personal Notes" }).textContent();
  
    console.log(tile2);

});
test ('demo test 2', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/12-dom-nested.html");
    await page.getByRole("listitem").filter({ hasText: "Ph" }).textContent();
});
test ('demo test 3', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/03-playwright-selectors.html");
    await page.getByRole('button',{name : 'Save Changes'}).click();
});
test ('demo getbytext', async ({ page }) => {
    await page.goto("https://material.playwrightvn.com/03-playwright-selectors.html");
    await page.getByText('HocTest.Com').click();
    //await page.getByText('HocTest' , { exact: true }).click();
});