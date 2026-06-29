class testClass {
    testpro:string; //thuộc tính 
    constructor(testpro1:string){ //contructor là hàm khởi tạo, có thể truyền tham số vào constructor để khởi tạo các thuộc tính của class, constructor được gọi khi khởi tạo đối tượng của class
        //hàm bth tên hàm (tham số : any)
    
        this.testpro = testpro1; //gán giá trị testpro bằng giá trị của testpro1 truyền vào constructor, this.testpro là thuộc tính của class testClass, còn testpro1 là tham số truyền vào constructor
        //this là khi truy cập 1 thuộc tính ở trong 1 cái hàm , this là 1 từ khóa để truy cập vào thuộc tính của class, this.testpro là thuộc tính của class testClass, còn testpro1 là tham số truyền vào constructor
    }
    //method
    testClass(){
     console.log("This is a method of testClass");
    }
    //trước khi truy cập class thì phải khởi tạo đối tượng của class đó, sau đó mới truy cập vào các thuộc tính và phương thức của class thông qua đối tượng đó
    //hay là 
    //test('testClass', () => {
        //const obj = new testClass("test value");//obj là 1 cái object chứa thuộc tính testpro và phương thức testClass của class testClass, í là obj là đối tượng 
        //obj.testClass(); tên của object 
    //});
}
//class là nơi để chứa thuộc tính và method
//thêm các từ khóa public, private, protected vào trước thuộc tính và phương thức của class để xác định phạm vi truy cập của chúng.
//private: chỉ có thể truy cập trong class đó
//protected: có thể truy cập trong class đó và các class kế thừa từ class đó
//public: có thể truy cập từ bất kỳ đâu
//constructor
