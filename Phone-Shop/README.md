# 📱 Phone Shop – Bài tập lớn JS

Website bán điện thoại (HTML + JavaScript thuần + Axios), gồm **Customer** và **Admin**.

## Cấu trúc thư mục
```
Phone-Shop/
├── admin/            # Trang quản trị
│   ├── controller/   # admin.js, validation.js
│   ├── model/        # Product.js
│   ├── services/     # productService.js (Axios CRUD)
│   └── view/         # admin.html, ui.js
├── customer/         # Trang khách hàng
│   ├── controller/   # main.js
│   ├── model/        # Product.js, CartItem.js
│   ├── services/     # productService.js
│   └── view/         # ui.js (renderProducts, renderCart)
├── asset/
│   ├── css/          # style.css (biên dịch từ sass)
│   ├── img/
│   ├── js/           # config.js (API_URL dùng chung)
│   └── sass/         # theo chuẩn 7-1
├── data-backup.json  # dữ liệu mẫu để import vào MockAPI
├── index.html        # trang chủ customer (menu "Admin" để sang trang quản trị)
└── README.md
```

## Cách chạy
1. Vào https://mockapi.io → tạo project → tạo resource **Products** với các field:
   `name, price, screen, blackCamera, frontCamera, img, desc, type`.
2. Nhập dữ liệu từ `data-backup.json` (hoặc dùng link data của thầy/cô).
3. Mở `asset/js/config.js`, thay `API_URL` bằng link MockAPI của bạn.
4. Mở thư mục bằng **VS Code + Live Server** → chạy `index.html`.
   (Chưa cấu hình API vẫn xem được customer nhờ `data-backup.json`; admin cần API thật.)

## Đối chiếu yêu cầu
| Yêu cầu | Vị trí |
|---|---|
| P1.1 Tạo API MockAPI | `asset/js/config.js`, `data-backup.json` |
| P1.2 Lớp Products | `customer/model/Product.js` |
| P1.3 Hiển thị danh sách (mỗi SP 1 `<div>`) | `customer/view/ui.js → renderProducts` |
| P1.4 Lọc theo type (onchange) | `customer/controller/main.js → filterProducts` |
| P1.5–7 Giỏ hàng, CartItem, tăng quantity | `addToCart`, `customer/model/CartItem.js` |
| P1.8, 10 renderCart + tổng tiền | `customer/view/ui.js → renderCart` |
| P1.9 Nút tăng/giảm | `changeQuantity` |
| P1.11 localStorage | `saveCart / loadCart` |
| P1.12 Thanh toán | `checkout` |
| P1.13 Xóa khỏi giỏ | `removeFromCart` |
| P2.1 CRUD bằng Axios | `admin/services`, `admin/controller/admin.js` |
| P2.2 Validation | `admin/controller/validation.js` |
| P2.3 Tìm theo tên | `applyView` (có hỗ trợ không dấu) |
| P2.4 Sắp xếp theo giá | `applyView` |
