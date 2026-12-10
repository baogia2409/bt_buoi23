// Gọi API lấy danh sách sản phẩm (Axios)
function getProductsApi() {
  if (!IS_API_CONFIGURED) {
    // chạy thử khi chưa tạo MockAPI (cần mở bằng Live Server)
    return axios.get("data-backup.json");
  }
  return axios.get(API_URL);
}
