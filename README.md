# Vân Sơn Atelier — Website Sơn Kiến Trúc & Vật Liệu Bề Mặt Cao Cấp

> **Lưu ý:** Đây là dự án website mẫu (Demo) thuộc bộ sưu tập giao diện ngành vật liệu xây dựng & kiến trúc do **[NK Web (NK làm web)](https://nklamweb.com/)** thiết kế và phát triển. Toàn bộ nội dung, thông số kỹ thuật và thông tin liên hệ trên trang đều mang tính chất minh họa.

🌐 **Live Demo:** [van-son.nklamweb.com](https://van-son.nklamweb.com/)

---

## 📖 Giới thiệu dự án

**Vân Sơn Atelier** là mẫu website giới thiệu thương hiệu và danh mục sản phẩm dành cho các doanh nghiệp phân phối sơn kiến trúc, sơn hiệu ứng nghệ thuật (Limewash, Venetian Stucco) và giải pháp chống thấm cao cấp. 

Giao diện được thiết kế theo phong cách tối giản, sang trọng (Editorial & Architectural), tập trung vào trải nghiệm thị giác tinh tế giúp kiến trúc sư, nhà thầu và gia chủ dễ dàng tra cứu mã màu, thông số kỹ thuật cũng như dự toán vật tư trực tuyến.

## ✨ Các tính năng & Phân khu nổi bật

* **Hero Slider tương tác:** Trình chiếu các giải pháp bề mặt và thư viện sắc độ với hiệu ứng chuyển cảnh mượt mà.
* **Thư viện Bảng màu kiến trúc (Fandeck):** Hiển thị trực quan hơn 1.200+ mã màu kèm thông số chuyên ngành như chỉ số phản xạ ánh sáng (**LRV**) và độ bóng bề mặt (Mờ lì 2%, Mờ mịn 5%, Vữa vôi 0%).
* **Danh mục giải pháp bề mặt (4 dòng chủ lực):**
  1. *Sơn nội thất:* Bề mặt mờ lì nhung, Zero VOC.
  2. *Sơn ngoại thất:* Kháng tia UV, cách nhiệt, chống rêu mốc.
  3. *Sơn hiệu ứng:* Vữa đá vôi Limewash, vân đá cẩm thạch Venetian Stucco.
  4. *Chống thấm:* Tinh thể thẩm thấu sâu và màng đàn hồi PU.
* **Công cụ dự toán lượng sơn (Paint Calculator):** Hỗ trợ người dùng ước tính nhanh số lít sơn lót, sơn phủ và quy cách thùng dựa trên diện tích thi công thực tế.
* **Dự án tiêu biểu (Portfolio):** Trưng bày các công trình biệt thự, penthouse ứng dụng thực tế kèm mã màu sử dụng.
* **Chứng nhận & Tiêu chuẩn xanh:** Khu vực làm nổi bật các chứng chỉ an toàn sức khỏe (GREENGUARD Gold, Zero VOC, kháng khuẩn).
* **Tối ưu chuyển đổi (Lead Generation):** Tích hợp form đăng ký đại lý/nhận mẫu thử và nút kết nối nhanh qua Zalo OA.

## 🛠️ Công nghệ sử dụng

* **Core:** HTML5, CSS3, JavaScript (ES6+)
* **Styling:** Tailwind CSS (Responsive trên mọi kích thước màn hình từ Mobile đến Desktop)
* **Icons & Typography:** Google Material Symbols, kết hợp font chữ Serif và Sans-serif chuẩn phong cách kiến trúc.
* **Hosting / Deployment:** Cloudflare Pages

## 📂 Cấu trúc thư mục cơ bản

```text
├── index.html          # Trang chủ (Landing Page tổng quan)
├── san-pham/           # Danh mục và chi tiết sản phẩm sơn
├── bang-mau/           # Thư viện tra cứu mã màu Fandeck
├── du-an/              # Các công trình tiêu biểu
├── tinh-son/           # Công cụ tính định mức sơn trực tuyến
├── assets/
│   ├── css/            # Stylesheets & custom utilities
│   ├── js/             # Logic slider, bộ lọc màu & công cụ tính toán
│   └── images/         # Hình ảnh tối ưu định dạng WebP
└── README.md
