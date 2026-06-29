// class LoginPage { 
//     usernameLoc : string; 
//     // hàm khởi tạo constructor
//     constructor(usernametest : string, password : string) {
//         this.usernameLoc = usernametest;
//         this.passwordLoc = password;
//     }
//     fillUsername(usernametest : string) {
//         // code to fill username
//         console.log("Filling username: " + usernametest);
//     }
//     fillPassword(password : string) {
//         // code to fill password
//         console.log("Filling password: " + password);
//     }

// }
class LoginPage {
    usernameLoc : string;
    passwordLoc : string;
    rememberMeLoc : string;
    btnLoginLoc : string;
    constructor(usernametest : string, password : string) {
        this.usernameLoc = usernametest;
        this.passwordLoc = password;
        this.rememberMeLoc = "rememberMeCheckbox";
        this.btnLoginLoc = "loginButton";
       
    };
    //fillUsername, fillPassword, clickRememberMe, clickLogin là các phương thức của class LoginPage hay gọi là hàm
    fillUsername(usernametest : string) {
        console.log("Filling username: " + usernametest);
    }
    fillPassword(password : string) //password là tham số của hàm fillPassword 
    {
        console.log("Filling password: " + password);
    }
    clickRememberMe() {
        console.log("Clicking remember me checkbox");
    }   
    clickLogin() {
        console.log("Clicking login button");
    }

}
class DashboardPage extends LoginPage {
    heading : string; //heading là thuộc tính của class DashboardPage
    constructor (headingLoc : string, usernametest : string, password : string) {
        super(usernametest, password); //super là từ khóa để gọi constructor của class cha LoginPage, truyền tham số usernametest và password vào constructor của class cha để khởi tạo các thuộc tính usernameLoc và passwordLoc của class cha
        //ê thằng cha hãy khởi tạo các thuộc tính usernameLoc và passwordLoc của class cha bằng các tham số usernametest và password truyền vào constructor của class con DashboardPage
        this.heading = headingLoc;
    }
}
const dashboardPage = new DashboardPage("dashboardHeading", "testuser", "testpassword");//phải truyền đủ 3 tham số vào constructor của class DashboardPage vì constructor của class DashboardPage có 3 tham số, nếu không sẽ bị lỗi khi khởi tạo đối tượng dashboardPage
dashboardPage.fillUsername("testuser");



