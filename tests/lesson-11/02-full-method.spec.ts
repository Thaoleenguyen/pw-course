import { test } from '@playwright/test';
let id: number;
test.describe('Full method', async () => {
    test("1.create new todo", async ({ request }) => {
        const response = await request.post('https://material.playwrightvn.com/api/todo-app/v1/todo.php', {
            data: { //body request

                "title": "thao_test",
                "description": "Write comprehensive docs for the API",
                "status": "pending",
                "priority": "high",
                "due_date": "2025-10-25T17:00:00",
                "user_id": 1

            }
        });
        const responseBody = await response.json();//json là lấy ra dạng json, có thể là response.text() để lấy ra dạng text
    
        console.log(responseBody);
        //lấy ra id
        id = responseBody.todo.id;
        console.log(id);
    });
    test("2.Delete todo", async ({ request }) => {
        const responseDelete = await request.delete('https://material.playwrightvn.com/api/todo-app/v1/todo.php', {
            data: {
                "id": id
            }
        });
        const responseDeleteBody = await responseDelete.json();
        console.log(responseDeleteBody);
    });
})
//response text : lấy dạng text
//const responseText = await response.text();
//const responseJson = JSON.parse(responseText); //chuyển text sang json
