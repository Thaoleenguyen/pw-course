const academy :string = "Playwright Academy";
// built in type : string, number, boolean ,...: kiểu dữ liệu cơ bản
//custom type : kiểu dữ liệu do người dùng định nghĩa
type User = {
    name: string,
    age: number,
    yearOfBirth: number,
};
//kiểu dữ liệu User có 3 thuộc tính : name, age, yearOfBirth
const user1 : User = {
    name: "John",
    age: 30,
    yearOfBirth: 1994,
};
 interface UserInterface {
    name: string,
    address: string,
    yearOfBirth: number
}
// interface và type tương tự nhau, nhưng interface có thể kế thừa từ interface khác, còn type thì không, interface không có dấu = còn type thì có dấu =
const user2 : UserInterface = {
    name: "John",
    address: "123 Main St",
    yearOfBirth: 1994,
};

//định nghĩa kiểu dữ liệu custom 

interface Gold {
    loaiVang: string,
    giaMua: number,
    giaBan: number,
};
//gold tên kiểu dữ liệu, có 3 thuộc tính : loaiVang, giaMua, giaBan
const vang1 : Gold = {
    loaiVang: "Vang 24K",
    giaMua: 5000000,
    giaBan: 5500000,
};
