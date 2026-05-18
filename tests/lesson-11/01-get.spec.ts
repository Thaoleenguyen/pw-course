import { test } from '@playwright/test';
test ('Get all todo', async ({ request }) => {
     const response = await request.get('https://material.playwrightvn.com/api/todo-app/v1/todos.php');
     const responseBody = await response.json();
     console.log(responseBody);


    
});