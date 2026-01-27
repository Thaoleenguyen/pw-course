//khai báo object
let studentName = {
    firstName: "John",
    lastName: "Doe",
    age: 21,
    class : {
        className: "K18",
        subject: "Automation Testing",
        }
    }
    //tạo 1 object
    console.log(studentName.firstName);
    console.log(studentName.class.className);
    console.log(studentName["class"]["subject"]);
    console.log(studentName);
    