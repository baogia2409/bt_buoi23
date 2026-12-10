// ====== KIỂM TRA VALIDATION ======
function showError(field, message) {
  const el = document.getElementById("err-" + field);
  el.innerText = message;
  el.style.display = message ? "block" : "none";
  return message === "";
}

function isValidUrl(str) {
  if (/^asset\/img\/[\w\-. ]+\.(png|jpe?g|webp|svg|gif)$/i.test(str)) return true; // ảnh nội bộ
  try {
    const u = new URL(str);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch (e) {
    return false;
  }
}

// trả về true nếu tất cả hợp lệ
function validateForm(data) {
  let ok = true;

  ok &= showError("name",
    data.name.length === 0 ? "Tên không được để trống"
    : data.name.length < 2 || data.name.length > 50 ? "Tên dài từ 2 đến 50 ký tự" : "");

  ok &= showError("price",
    data.priceRaw === "" ? "Giá không được để trống"
    : isNaN(data.priceRaw) || Number(data.priceRaw) <= 0 ? "Giá phải là số lớn hơn 0" : "");

  ok &= showError("screen", data.screen.length === 0 ? "Màn hình không được để trống" : "");
  ok &= showError("blackCamera", data.blackCamera.length === 0 ? "Camera sau không được để trống" : "");
  ok &= showError("frontCamera", data.frontCamera.length === 0 ? "Camera trước không được để trống" : "");

  ok &= showError("img",
    data.img.length === 0 ? "Link hình ảnh không được để trống"
    : !isValidUrl(data.img) ? "Ảnh không hợp lệ (link http/https hoặc asset/img/ten-anh.jpg)" : "");

  ok &= showError("type", data.type === "" ? "Vui lòng chọn loại sản phẩm" : "");
  ok &= showError("desc",
    data.desc.length === 0 ? "Mô tả không được để trống"
    : data.desc.length > 200 ? "Mô tả tối đa 200 ký tự" : "");

  return Boolean(ok);
}

function clearErrors() {
  ["name", "price", "screen", "blackCamera", "frontCamera", "img", "type", "desc"].forEach((f) => showError(f, ""));
}
