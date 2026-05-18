import { test } from '@playwright/test';
let id;
test("1.create new todo", async ({ request }) => {
    const response = await request.post('https://material.playwrightvn.com/api/todo-app/v1/todo.php', {
        data: { 
            
            "title": "thao,test",
            "description": "Write comprehensive docs for the API",
            "status": "pending",
            "priority": "high",
            "due_date": "2025-10-25T17:00:00",
            "user_id": 1
        }
    });
    const responseBody = await response.json();
    console.log(responseBody);
    //lấy ra id
    id = responseBody.todo.id;


    });
