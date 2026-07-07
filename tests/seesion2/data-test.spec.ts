import { test , expect } from '@playwright/test';
import { dataLogin } from '../../data/dataconfig';  
test ('login', async ({ page }) => {
    await page.goto ('https://www.demoblaze.com/'); 
    await page.locator ('#login2').click();
    await expect(page.locator('#logInModal')).toBeVisible();
    await page.locator ('#loginusername').fill (dataLogin.username);
    await page.locator ('#loginpassword').fill(dataLogin.password);
    await page.getByRole("button" , {name : 'Log in'} ).click();
    
    


})