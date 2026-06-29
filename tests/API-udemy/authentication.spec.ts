import { test, expect } from "@playwright/test";
const USER_MANAGER_BASE = "";
test("admin can list all users", async ({ request }) => {
    //step 1: login to get token
    const loginResponse = await request.post(`https://material.playwrightvn.com/api/user-management/v1/login.php`, {
        data: {
            "email": "admin@example.com",
            "password": "password"
        },
    }
    );
    const loginBody = await loginResponse.json();
    const token = loginBody.data.token;
    //step 2: use token to get all users
    const response = await request.get(`https://material.playwrightvn.com/api/user-management/v1/users.php`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    }
    );
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(Array.isArray(body.users)).toBe(true);
    expect(body.users.length).toBeGreaterThan(0);
    //step 3: update user
    const responseUpdate = await request.put(`https://material.playwrightvn.com/api/user-management/v1/users.php`, {
        headers: {
            "Authorization": `Bearer ${token}`
        },
        data: 
        {
            "id": 1,
            "name": "Updated Name",
            "email": "updated@example.com",
            "facebook": "https://facebook.com/updated",
            "avatar": "https://i.pravatar.cc/150?img=15",
            "hobbies": "Travel, Photography",
            "role": "user"
        }
    
}
);
expect(responseUpdate.status()).toBe(200);

const bodyput = await responseUpdate.json();

expect(bodyput.success).toBe(true);
expect(bodyput.data.id).toBe(1);
expect(bodyput.data.name).toBe("Updated Name");
expect(bodyput.data.email).toBe("updated@example.com");
});