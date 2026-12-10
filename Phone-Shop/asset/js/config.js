
const API_URL = "https://6b1a469e9db001fe3a8937b3.mockapi.io/Products";

// Chưa cấu hình API => customer tự đọc data-backup.json để chạy thử
const IS_API_CONFIGURED = !API_URL.includes("YOUR_MOCKAPI_ID");

// Ảnh thay thế khi link ảnh bị lỗi
const FALLBACK_IMG =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='100%' height='100%' fill='%23eef0f4'/><text x='50%' y='50%' text-anchor='middle' fill='%239aa3b2' font-size='20' font-family='Arial'>No image</text></svg>";

function formatPrice(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

// Ảnh: nhận link http(s), data URI hoặc đường dẫn nội bộ (vd "asset/img/iphone-15.jpg")
// Trang admin nằm sâu 2 cấp nên phải lùi ra "../../"
function imgSrc(path) {
  if (/^(https?:|data:)/.test(path)) return path;
  const base = location.pathname.includes("/admin/") ? "../../" : "";
  return base + path;
}
