import { APIRequestContext , expect } from "@playwright/test";
export class TodoAPIPage {
    request: APIRequestContext; //APIRequestContext là một lớp của Playwright, đại diện cho một ngữ cảnh yêu cầu API
    constructor(requestParam: APIRequestContext) {
        this.request = requestParam;
    }
    //getalltodo
    async getAllTodos() {
        const response = await this.request.get('https://material.playwrightvn.com/api/todo-app/v1/todos.php');
        const responseJson = await response.json();
        expect(response.status()).toBe(200);// dungf để kiểm tra mã trạng thái của phản hồi có phải là 200 hay không
        return responseJson;
    }

    //getsigletodo
    async getSingleTodo(id: number) {
        const response = await this.request.get(`https://material.playwrightvn.com/api/todo-app/v1/todo.php?id=${id}`);
        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        return responseJson;
    }
    //createtodo
    //updatetodo
    //deletetodo

}