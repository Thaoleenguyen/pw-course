import { expect, test } from '@playwright/test';
import { TodoAPIPage } from '../lesson-12/todo-POM.api.page';
test ('Get all todo', async ({ request }) => { //fixture
     const todoAPIPage = new TodoAPIPage(request);
     const responseJson = await todoAPIPage.getAllTodos();
     expect(responseJson.todos.length).toEqual(21);












































    
});