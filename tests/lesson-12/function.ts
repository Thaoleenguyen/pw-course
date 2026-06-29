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
//"use strict";

// Định nghĩa hàm async (như phần comment mẫu của bạn)
// async function ten_ham(thamso: string): Promise<string> {
//     return "kết quả";
// }

// 1. Hàm cơ bản kiểu void
function hamtest() : void {
    console.log("đây là 1 hàm cơ bản");
} 
hamtest();

// 2. Hàm mũi tên kiểu void
const hamtest_muiten = () : void => {
    console.log("đây là 1 hàm cơ bản mũi tên");
};
hamtest_muiten();

// 3. Hàm nhận tham số, kiểu trả về void
function tinhtong(a: number , b: number) : void {
    console.log(a + b);
}
tinhtong(5, 10);

// 4. Hàm trả về kiểu number (đã tối ưu cách viết)
function tinhtong2(a: number , b: number) : number {
    return (a + 5) + (b + 10);
}
console.log(tinhtong2(5, 10)); // Kết quả: 30

// 5. Khai báo mảng kiểu any[] (ĐÃ SỬA LỖI CÚ PHÁP)
let ar1: any[] = ["hello", 1, "world", 2, true, false];
console.log(ar1[0]);

ar1.push("new value"); // Thêm phần tử
ar1.splice(1, 2, "updated value"); // Xóa 2 phần tử từ vị trí 1, thêm "updated value"

console.log(ar1); 
// Kết quả in ra: [ 'hello', 'updated value', 2, true, false, 'new value' ]