//trim() : cắt bỏ khoảng trắng ở đầu và cuối chuỗi
let className = "   Xin chào các bạn   ";
console.log(className.trim()); // "Xin chào các bạn"
//toUpperCase() : chuyển chuỗi thành chữ in hoa
console.log(className.toUpperCase());
//toLowerCase() : chuyển chuỗi thành chữ thường
console.log(className.toLowerCase());
//includes() : kiểm tra chuỗi có chứa chuỗi con hay không, trả về true/false
console.log(className.includes("các bạn"));//trong include ("chuỗi muốn kiểm tra")
//replace() : thay thế chuỗi con bằng chuỗi mới
console.log(className.replace("Xin chào", "Hello")); // trong replace("chuỗi muốn thay thế", "chuỗi mới")
//nếu không tìm thấy chuỗi con thì không thay thế gì cả
//split() : tách chuỗi thành mảng con dựa trên ký tự phân tách
let languages = "JavaScript, Python, Java, C++";
let langArray = languages.split(","); // trong split("ký tự phân tách")
console.log(langArray); // ["JavaScript", "Python", "Java", "C++"]
//vidu2 
let email = "thao@gmail.com, minh@gmail.com, huy@gmail.com";
let emailArray = email.split("@");
console.log(emailArray); // ["thao", "gmail.com, minh", "gmail.com, huy", "gmail.com"]
//@ hay dấu phẩy đều là tham số, khi truyền vào tham số nó sẽ tự tách thành các phần tử khác nhau
//substring() : trích xuất một phần của chuỗi từ vị trí bắt đầu đến vị trí kết thúc
let className2 = "Xin chào các bạn học JavaScript";
let subStr = className2.substring(11, 20); // từ vị trí 11 đến vị trí 20
console.log(subStr); // "bạn học Ja"
//nếu không truyền vị trí kết thúc, nó sẽ trích xuất đến hết chuỗi
let subStr2 = className2.substring(11);
console.log(subStr2); // "bạn học JavaScript"
//indexOf() : tìm vị trí xuất hiện đầu tiên của chuỗi con trong chuỗi, trả về -1 nếu không tìm thấy
//vd : muốn tìm vị trí của từ "học" trong className2
let index = className2.indexOf("học");
console.log(index);