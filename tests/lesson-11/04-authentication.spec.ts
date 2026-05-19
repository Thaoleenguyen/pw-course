import { test } from '@playwright/test';
test('Request method ', async ({ request }) => {
    const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';
    //login 
    const responseLogin = await request.post(`${baseURL}/login.php`, {
        data: {
            "email": "admin@example.com",
            "password": "password"
        }
    });
    //call api login để lấy token
    const loginResponseJSON = await responseLogin.json();
    const token = loginResponseJSON.token;
    //call api with token
    const userResponse = await request.get(`${baseURL}/users.php`, {
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });
    const userResponseJSON = await userResponse.json();
    console.log(userResponseJSON);
});
