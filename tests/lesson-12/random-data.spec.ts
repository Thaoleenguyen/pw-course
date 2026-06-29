import { test, expect } from '@playwright/test';
test('ramdom data', () => {
    //random 1 số nguyên ngẫu nhiên
    const ramdomNumber = Math.floor(Math.random() * 100); //random 1 số nguyên từ 0 đến 99
    //bản thân hàm match.ramdom() trả ra 1 số ngẫu nhiên từ 0 tới 1 
    //math.flor() là hàm tròn xuống
    console.log(ramdomNumber);
    const randomTimestamp = Date.now().toString(2); //random 1 số nguyên ngẫu nhiên dựa trên thời gian hiện tại, trả ra số mili giây từ 1/1/1970 tới thời điểm hiện tại
    console.log(randomTimestamp);
    //in ra thành chuỗi 
    //const randomString = Math.random().toString(36);
    //  //random 1 chuỗi ngẫu nhiên từ 0 tới 1, chuyển sang hệ cơ số 36, cắt chuỗi từ vị trí 2 tới vị trí 15
    //console.log(randomString);

});

