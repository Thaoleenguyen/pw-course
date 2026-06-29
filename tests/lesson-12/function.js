"use strict";
//async function ten_ham( tham so : kiểu dữ liệu ) : Promise<kiểu dữ liệu trả về> {
//     //các hành động, click, select ...
//     return giá trị trả về;
// }
//tham số không require async , tham số , kiểu dữ liệu, return
//kiểu trả về thường gặp 
///void : không cần return
//string
//number
//boolean
//promise<string> async dùng cái này, trong cũng có kiểu dữ liệu
//string []
//gọi hàm ten_ham(giá trị truyền vào nếu có)
//vidu kiểu vvoid không có return
function hamtest() {
    console.log("đây là 1 hàm cơ bản");
}
//tên hàm test , gọi hàm thì sẽ chạy đoạn code trong hàm
hamtest();
const hamtest_muiten = () => {
    console.log("đây là 1 hàm cơ bản mũi tên");
};
hamtest_muiten();
function tinhtong(a, b) {
    console.log(a + b);
}
tinhtong(5, 10);
function tinhtong2(a11, b1) {
    a11 = a11 + 5;
    b1 = b1 + 10;
    return a11 + b1;
}
console.log(tinhtong2(5, 10));
//xử lý chuỗi 
let string1 = "hello";
let string2 = "world";
console.log(string1.toUpperCase() + " " + string2.toUpperCase());
console.log(string1.indexOf("e"));//tìm vị trí của e trong chuỗi, nếu không có thì trả về -1
console.log(string2.indexOf("r".toLowerCase()));//tìm vị trí của r trong chuỗi, nếu không có thì trả về -1  , nếu ký tự có nhiều chữ r thì trả ra chữ r đầu tiên
///arr
// let ar1: any[] = ["hello", 1, "world", 2, true, false];
// console.log(ar1[0]);
// ar1.push("new value");// thêm phần tử
// ar1.splice(1, 2, "updated value"); //xóa phần tử từ vị trí 1, xóa 2 phần tử và thêm phần tử mới
// console.log(ar1);
//tìm kiếm
let foundElement = ar1.find(x=> x === "world");//tìm kiếm phần tử trong mảng, nếu có thì trả về phần tử đó, nếu không có thì trả về undefined
//mảng object
const arrObj = [
    { name: "John", age: 30 },
    { name: "Jane", age: 25 },
    { name: "Jim", age: 35 }
];
const foundObj = arrObj.find(obj => obj.name === "Jane");//obj là tự đặt
console.log(foundObj); // { name: "Jane", age: 25 } 
