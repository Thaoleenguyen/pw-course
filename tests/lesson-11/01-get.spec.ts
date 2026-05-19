import { expect, test } from '@playwright/test';
test ('Get all todo', async ({ request }) => {
     const response = await request.get('https://material.playwrightvn.com/api/todo-app/v1/todos.php');
     const responseBody = await response.json();
     console.log(responseBody.todos.length);//kiểm tra số lượng todo lớn hơn 0
     expect(response.status()).toBe(200);//kiểm tra hàm status code
     expect(responseBody.todos.length).toEqual(21);


    
});