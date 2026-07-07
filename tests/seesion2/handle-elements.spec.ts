/// <reference types="node" />
//quay video

import { test, expect} from '@playwright/test';
import fs from 'fs';
test('xử lý textbox', async ({ page }) => {

  await page.goto('https://demoqa.com/text-box');
  //kiểm tra text
  await expect(page.locator('.text-center')).toHaveText('Text Box');
  //await page.getByRole('textbox', { name: 'Full Name' }).fill('thao');
  await page.getByPlaceholder('Full Name').fill('thao');
  //await page.getByRole('textbox', { name: 'name@example.com' }).fill('thao@gmail.com');
  await page.getByPlaceholder('name@example.com').type('thao@gmail.com'); //should be
  //xóa text 
  await page.getByPlaceholder('name@example.com').clear();
  //await page.getByRole('textbox', { name: 'Current Address' }).fill('test');
  await page.getByRole('button', { name: 'Submit' }).click();



})
test('btn', async ({ page }) => {
    await page.goto('https://demoqa.com/buttons');
    await page.getByRole('button', { name: 'Double Click Me' }).dblclick();
    //await page.locator('#doubleClickBtn').dblclick();
    await expect(page.locator('#doubleClickMessage')).toHaveText('You have done a double click');
    await page.getByRole('button', { name: 'Click Me', exact: true }).click();
    await expect(page.locator('#dynamicClickMessage')).toHaveText('You have done a dynamic click');
//cách 2 
//const textclick = page.locator('#dynamicClickMessage');
//expect (textclick).toEqual('You have done a dynamic click');//
})
test('checkbox', async ({ page }) => {
  await page.goto('https://demoqa.com/checkbox');
  //kiểm tra checkbox đã được chọn hay chưa
  const isChecked = await page.getByRole('checkbox', { name: 'Select Home' }).isChecked();
  if (!isChecked) { // if (isChecked === false)
    await page.getByRole('checkbox', { name: 'Select Home' }).click();
    await expect(page.locator('#result')).toContainText('You have selected'); 
     //phải có wait ở mỗi tương tác với element, nếu không sẽ bị lỗi vì element chưa load xong
  }
  await page.locator('.rc-tree-switcher.rc-tree-switcher_close').click(); //để mở ra các checkbox con
  await page.getByRole('checkbox', { name: 'Desktop' }).setChecked(false);
   //bỏ check checkbox con
})
test('radio button', async ({ page }) => {
  await page.goto('https://demoqa.com/radio-button');
  await page.getByRole('radio', { name: 'Yes' }).check();
  expect(page.getByRole('radio', { name: 'Yes' })).toBeChecked();
 // await expect(page.getByText('You have selected Yes')).toBeVisible();//nhưng thường sẽ không dùng với radio button, vì radio button thường chỉ có 1 lựa chọn, nên sẽ dùng click() thay cho check()
 expect(page.locator('.mt-3')).toHaveText('You have selected Yes');
 
})
test('dropdown with select ', async ({ page }) => {
  await page.goto('https://www.qa-practice.com/elements/select/single_select');
  await page.locator('#id_choose_language').selectOption('1');
  //chọn theo text hiển thị trên screen
  await page.locator('#id_choose_language').selectOption({ label: 'Java' });
  await page.locator('#submit-id-submit').click();
  await expect(page.locator('#result')).toHaveText('You selected Java');
  //chọn theo index (vị trí của option trong select, bắt đầu từ 0), index là số thứ tự
  await page.locator('#id_choose_language').selectOption({ index: 2 });
})
test ('table,listview',async ({ page }) => {
  await page.goto('https://demoqa.com/webtables');
  //lấy tên cột đầu tiên
    const firstColumnHeader = await page.locator('thead>tr>th:first-child').innerText();   
    console.log('Tên cột đầu tiên là: ', firstColumnHeader); 
    //lấy toàn bộ cột : nên dùng vòng lặp
    //lấy số lượng cột
    const columnCount = await page.locator('thead>tr>th').count();
    const headerNames = [];
    for (let i = 1; i < columnCount; i++) {
      const columnName = await page.locator(`thead>tr>th:nth-child(${i})`).innerText();
      headerNames.push(columnName);
    }
    console.log(headerNames.join(', '));//biến từ mảng sang chuỗi

    //lấy dòng data đầu tiên
    const dongName = [];
    for (let i = 1; i < columnCount; i++) {
      const rowData = await page.locator(`tbody>tr:first-child>td:nth-child(${i})`).innerText(); 
      dongName.push(rowData);
    }
    console.log('Dữ liệu dòng đầu tiên là: ', dongName.join(', '));
    //lấy toàn bộ dữ liệu trong bảng
    //phải lấy số dòng trước 
    const cellcount = await page.locator('tbody>tr').count();
    const rowData = [];
    //duyệt theo số dòng 
    for (let i = 1; i <= cellcount; i++) {
      for (let j = 1; j < columnCount; j++) {
        const cellData = await page.locator(`tbody>tr:nth-child(${i})>td:nth-child(${j})`).innerText();
        console.log(`Dữ liệu dòng ${i}, cột ${j} là: ${cellData}`);
        rowData.push(cellData);
      }
      console.log(`Dữ liệu dòng ${i} là: ${rowData.join(', ')}`);
    }
}) 
    test ('iframe',async ({ page }) => {
      await page.goto('https://www.qa-practice.com/elements/iframe/iframe_page');
      //khai báo iframe
      const iframe = await page.frameLocator('#content>iframe');
      console.log(await iframe.locator("//h1[text()='Album example']").innerText());


    });
    test ('alert',async ({ page }) => {
      //aler là 1 opop-up của trình duyệt chứ kp của trangweb
      await page.goto('https://vinothqaacademy.com/alert-and-popup/');
      test.setTimeout(10000);
      //cú pháp bắt alert
      page.on('dialog', async (dialog) => {
        //code xử lý dialog
        // console.log(dialog.message()); //lấy ra text của alert
        // await dialog.accept(); //nhấn ok
        const type = dialog.type(); //lấy ra loại alert
        if (type === 'alert') {
          await dialog.accept(); //nhấn ok
          expect(page.locator('#demotwo')).toHaveText('You clicked on OK!'); //kiểm tra text của alert

        } else if (type === 'confirm') {
          await dialog.dismiss(); //nhấn cancel
          expect(page.locator('#demo')).toHaveText('You clicked on Cancel!');
        } else if (type === 'prompt') {
          await dialog.accept('Yes'); //nhấn ok và nhập text vào prompt
          expect(page.locator('#demoone')).toHaveText('Thanks for Liking Automation');
        }

      });
      //click để mở alert
      await page.getByRole('button', { name: 'Alert Box' , exact: true }).click();
      //promt alert
      await page.getByRole('button', { name: 'Prompt Alert Box' , exact: true }).click();
      //confirm alert
      await page.getByRole('button', { name: 'Confirm Alert Box' , exact: true }).click();
       //set timeout cho test case này là 10s, vì alert sẽ mất thời gian để load ra

    });
    test ('redirectpage', async ({ page }) => {
      await page.goto('https://demoqa.com/browser-windows');
      const [newPage] = await Promise.all([ //khai báo tab mới mở ra
        page.context().waitForEvent('page'), //chờ tab mới,page là page gốc
        page.click("#tabButton") //click để mở sang tab mới
      ]);
      await newPage.waitForLoadState(); //chờ tab mới load xong
      console.log(await newPage.locator('#sampleHeading').innerText());
      //close tab mới
      await newPage.close();

      // btn2 
      const [newPage1] = await Promise.all([ //khai báo tab mới mở ra
        page.context().waitForEvent('page'), //chờ tab mới,page là page gốc
        page.click("#windowButton") //click để mở sang tab mới
      ]);
      await newPage1.waitForLoadState(); //chờ tab mới load xong
      console.log(await newPage1.locator('#sampleHeading').innerText());
      //close tab mới
      await newPage1.close();

    });
    test ('fileupload', async ({ page }) => {
      await page.goto('https://demoqa.com/upload-download');
      // await page.locator('#uploadFile').setInputFiles('C:/bba-three-way-merge/file1.txt');
      //nếu như k có thể input file thì dùng cách sau
      const [fileChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator('#uploadFile').click() //click để mở file chooser
      ]);
      await fileChooser.setFiles('C:/bba-three-way-merge/file1.txt');
      //nếu cho upload nhiều file thì dùng mảng
      // await fileChooser.setFiles(['C:/bba-three-way-merge/file1.txt', 'C:/bba-three-way-merge/file2.txt']);
      //kiểm tra file đã upload thành công hay chưa
      // const uploadedFileName = await page.locator('#uploadedFilePath').innerText();
      // console.log('Tên file đã upload là: ', uploadedFileName);


    });
test ('filedownload', async ({ page }) => {
      await page.goto('https://demoqa.com/upload-download');
      const savePath = `C:/bba-three-way-merge/file_${Date.now()}.txt`; //đường dẫn lưu file download
      const [fileDownload] = await Promise.all([
        page.waitForEvent('download'), //chờ file download
        page.locator('#downloadButton').click() //click để mở file chooser
      ]);
      await fileDownload.saveAs(savePath); //lấy đường dẫn file đã download
      //kiểm tra file đã download thành công hay chưa
      expect(fs.existsSync(savePath)).toBeTruthy(); //kiểm tra file đã tồn tại hay chưa


});
test ('tooltip', async ({ page }) => {
  //case1 : tooltip nằm trong element
  // await page.goto('https://kenh14.vn/');
  // await page.locator('.sprite.kwtm-logo').getAttribute('title'); //getattribute() để lấy ra giá trị của thuộc tính, vd: href, src, alt, title...
//case 2
await page.goto('https://demoqa.com/tool-tips');
await page.hover('#toolTipButton'); //hover vào element để hiển thị tooltip
console.log(await page.getByText('You hovered over the Button').innerText() ); //lấy ra text của tooltip

});
test('drag and drop', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/drag_and_drop');
  await expect(page).toHaveScreenshot('tes_intital.png'); //chụp ảnh lần đầu, lưu bộ nhớ tạm
  await page.dragAndDrop('#column-a', '#column-b'); //drag and drop element A sang element B
  await expect(page).toHaveScreenshot('tes_intital.png')

});
test ('datetmepicker', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  await page.locator('#dateOfBirthInput').click(); //click vào input để hiển thị datepicker
  const date = new Date('2020-05-15') ; //ngày tháng năm theo định dạng yyyy-mm-dd
  await page.locator('.react-datepicker__year-select').selectOption({ value: date.getFullYear().toString() }); //chọn năm
  await page.locator('.react-datepicker__month-select').selectOption({ value: date.getMonth().toString() }); //chọn tháng
  await page.locator(`.react-datepicker__day--0${date.getDate()}`).click(); //chọn ngày

});
test('xử lý await', async ({ page }) => {
  await page.goto('https://demoqa.com/dynamic-properties');
  await page.locator('#enableAfter').click(); //click vào button sau khi button được enable
  await expect(page.locator('#colorChange')).toHaveAttribute('class','mt-4 text-danger btn btn-primary',{timeout: 6000}); //kiểm tra button đã được enable hay chưa
  await expect(page.locator('#visibleAfter')).toBeVisible({timeout: 6000}); //kiểm tra button đã được hiển thị hay chưa

});
test('assertions', async ({ page }) => {
  // await page.goto('https://demoqa.com/dynamic-properties');
  //  await expect (page).toHaveURL('https://demoqa.com/dynamic-properties');
  await page.goto('https://demoqa.com/text-box');
  
});
test('sroll', async ({ page }) => {
  await page.goto('https://vinothqaacademy.com/tutorials/');
  //scroll đến cuối trang
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
  

});
test.use({ video: 'on' })
test('scroll cần loading', async ({ page }) => {
  await page.goto('https://infinite-scroll.com/demo/full-page/');
  let previousHeight = 0;
  while (true) {
    // Scroll xuống cuối
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    // Chờ load thêm data
    await page.waitForTimeout(1000);
    // Lấy chiều cao mới
    const currentHeight = await page.evaluate(() => document.body.scrollHeight);
    // Nếu chiều cao không thay đổi → đã hết trang
    if (currentHeight === previousHeight) break;
    previousHeight = currentHeight;
    //cuộn lại lên đầu
    await page.evaluate(() => window.scrollTo(0, 0));
//cuộn tới 1 element cụ thể
    await page.locator("//h2[@id='1b-rgb-schemes-logo-in-computer-arts']").scrollIntoViewIfNeeded();

}

});
//chụp ảnh màn hình
test ('screen shot', async ({page} , testInfor ) => {
  await page.goto("https://infinite-scroll.com/demo/full-page/");
  await page.screenshot({path:'screen1.png'})
  await page.screenshot({path:'fullpage.png', fullPage : true});
  //chụp tiêu đề
  await page.locator('.page-title').screenshot({path : 'Element.png'})
  // chụp ảnh failed
  if ( testInfor.status ==='failed')
  {
    await page.screenshot({path :'test.jpg', fullPage : true , type :'jpeg' , quality : 80})
  }
  //so sánh ảnh ở phân drag and drop



});








