/* =====================================================================
   bai-config.js — CẤU HÌNH DÙNG CHUNG CHO TẤT CẢ CÁC BÀI HỌC (New HSK 4)
   =====================================================================
   File này là NƠI DUY NHẤT cần sửa mỗi khi thêm một bài học mới.
   Tất cả các file bai*.html và index.html đều đọc dữ liệu từ đây
   (window.BAI_CONFIG).

   Cách thêm bài học mới (vd: thêm bài 5):
     1. Tạo file bai5.html mới (copy từ file bài gần nhất, sửa
        CURRENT_BAI = 5 và toàn bộ nội dung LESSON_DATA).
     2. Thêm số 5 vào mảng "available" bên dưới.
     3. Xong — KHÔNG cần đụng vào các bai*.html cũ.

   "total": tổng số bài của cả giáo trình HSK4 = 20 bài
   (quyển Thượng: Bài 1–10, quyển Hạ: Bài 11–20).
   ===================================================================== */
window.BAI_CONFIG = {
  total: 20,
  available: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]
};
