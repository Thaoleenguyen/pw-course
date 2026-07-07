import { test, expect } from '@playwright/test';

const socialNetwork = [
  {
    name: 'fb',
    url: 'https://www.facebook.com/playwrightdemo',
    selector: '#fb' // Thêm selector tương ứng cho từng mạng xã hội
  },
  {
    name: 'ig', // Chỗ này có thể bạn viết nhầm insta thành it, mình giữ nguyên nhé
    url: 'https://www.instagram.com/playwrightdemo',
    selector: '#ig' // Giả định selector cho Instagram là #it hoặc class tương ứng
  },
];

for (const socialNetworkLoop of socialNetwork) {
  // 1. Sửa lỗi gọi sai tên biến trong tiêu đề test
  test(`check footer ${socialNetworkLoop.name}`, async ({ page }) => {
    await page.goto('file:///C:/Users/admin/Downloads/footer-demo.html');
    
    // 2. Sửa lỗi click cố định vào nút "#fb" bằng cách dùng dữ liệu từ vòng lặp
    // Đồng thời tối ưu cách bắt sự kiện mở tab mới của Playwright
    const [newPageX] = await Promise.all([
      page.context().waitForEvent('page'), 
      page.click(socialNetworkLoop.selector) 
    ]);
    
    await newPageX.waitForLoadState(); 
    
    // 3. Import thêm 'expect' ở đầu file để không bị lỗi undefined
    await expect.soft(newPageX.url()).toEqual(socialNetworkLoop.url);  
  });
}