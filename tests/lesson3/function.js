const { count } = require("console");

//khai bao
 function sayHelloWorld()
{
     console.log("Hello World");
 }
 sayHelloWorld();//gọi hàm
function thao() 
{
    console.log("This is thao function");

}
thao();//gọi hàm
// function countBeforeHello() {
//     for (let i =0;i<5; i++){
//         console.log(i);
//     }
//     countBeforeHello();
// }
//truyền tham số, tham số n
function countBeforeHello(n) {
    for (let i =0;i<n; i++){
        console.log(i);
    }
    sayHelloWorld();
   
}
countBeforeHello(10);
function sum(a,b) {
    const sum = a +b;
    return sum;
}
let total = sum (4,8);
//console.log("Total =",total); hoặc chạy
console.log(sum (4,8));
//getMax(a,b) =>max
function getMax(a,b)
{ if (a>b)
    {
        return a;
    }
    return b;
}
console.log(getMax(10,5));
function inSo(h)
{ if(h>0)
    {
        console.log("h là số dương");
        
    }
    if (h<0)
    {
        console.log("h là số âm");
        
    }
    if (h==0)
    {
        console.log("h là số 0");   
} 
}
inSo(10);