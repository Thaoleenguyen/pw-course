import { test } from '@playwright/test';
test ('Login sucessfully', async ({ page }) => {
    await test.step('Go to login page', async () => {
    
    await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
    });

    await test.step('Fill username', async()=> {
    await page.locator('#user_login').fill('betterbytes.academy.admin');
    });
    await test.step('Fill password', async()=> {
    await page.locator('#user_pass').fill('StrongPass@BetterBytesAcademy1');
    });
    await test.step('Click on login button', async()=> {
    await page.locator('input#wp-submit').click();
    });
    })
    test ('Login failed', async ({ page }) => {
    await test.step('Go to login page', async () => {
    
    await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
    });

    await test.step('Fill username', async()=> {
    await page.locator('#user_login').fill('betterbytes.academy.admin');
    });
    await test.step('Fill password', async()=> {
    await page.locator('#user_pass').fill('StrongPass@BetterBytesAcademy');
    });
    await test.step('Click on login button', async()=> {
    await page.locator('input#wp-submit').click();
    });
    })
