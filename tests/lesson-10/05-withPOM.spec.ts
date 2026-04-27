import { test } from '@playwright/test';
import { MyloginPage } from './03-POM';
test ('Login sucessfully', async ({ page }) => {
    const loginPage = new MyloginPage(page);//MyloginPage là kiểu 
    await test.step('Go to login page', async () => {
    await loginPage.page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
    });

    await test.step('Fill username', async()=> {
    await loginPage.fillUsername('betterbytes.academy.admin');
    });
    await test.step('Fill password', async()=> {
    await loginPage.fillPassword('StrongPass@BetterBytesAcademy');
    });
    await test.step('Click on login button', async()=> {
    await loginPage.clickLoginButton();
    });
    })
    test ('Login failed', async ({ page }) => {
    const loginPage = new MyloginPage(page);
    await test.step('Go to login page', async () => {
        
    
    await loginPage.page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
    });

    await test.step('Fill username', async()=> {
    await loginPage.fillUsername('betterbytes.academy.admin');
    });
    await test.step('Fill password', async()=> {
    await loginPage.fillPassword('StrongPass@BetterBytesAcademy');
    });
    await test.step('Click on login button', async()=> {
    await loginPage.clickLoginButton();
    });
    })

