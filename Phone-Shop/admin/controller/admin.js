// ====== CONTROLLER ADMIN ======
let products = [];
let editingId = null; // null = đang thêm mới, có giá trị = đang cập nhật

// bỏ dấu tiếng Việt để tìm kiếm dễ hơn
function normalize(str) {
  return String(str).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase().trim();
}

// Câu 1: hiện danh sách
function fetchProducts() {
  productService
    .getAll()
    .then((res) => {
      products = res.data;
      applyView();
    })
    .catch((err) => {
      console.log(err);
      alert("Không tải được dữ liệu từ API!");
    });
}

// Câu 3 + 4: tìm theo tên + sắp xếp theo giá (kết hợp được cả hai)
function applyView() {
  const keyword = normalize(document.getElementById("searchInput").value);
  const sort = document.getElementById("sortPrice").value;

  let result = products.filter((p) => normalize(p.name).includes(keyword));
  if (sort === "desc") result.sort((a, b) => b.price - a.price); // lớn -> bé
  if (sort === "asc") result.sort((a, b) => a.price - b.price);  // bé -> lớn
  renderTable(result);
}

function getFormData() {
  return {
    name: document.getElementById("pName").value.trim(),
    priceRaw: document.getElementById("pPrice").value.trim(),
    screen: document.getElementById("pScreen").value.trim(),
    blackCamera: document.getElementById("pBlackCamera").value.trim(),
    frontCamera: document.getElementById("pFrontCamera").value.trim(),
    img: document.getElementById("pImg").value.trim(),
    type: document.getElementById("pType").value,
    desc: document.getElementById("pDesc").value.trim(),
  };
}

function fillForm(p) {
  document.getElementById("pName").value = p ? p.name : "";
  document.getElementById("pPrice").value = p ? p.price : "";
  document.getElementById("pScreen").value = p ? p.screen : "";
  document.getElementById("pBlackCamera").value = p ? p.blackCamera : "";
  document.getElementById("pFrontCamera").value = p ? p.frontCamera : "";
  document.getElementById("pImg").value = p ? p.img : "";
  document.getElementById("pType").value = p ? p.type : "";
  document.getElementById("pDesc").value = p ? p.desc : "";
}

function openModal() { document.getElementById("modal").classList.add("open"); }
function closeModal() { document.getElementById("modal").classList.remove("open"); }

// Câu 1: thêm
function openAddModal() {
  editingId = null;
  document.getElementById("modalTitle").innerText = "Thêm sản phẩm";
  clearErrors();
  fillForm(null);
  openModal();
}

// Câu 1: cập nhật (lấy sản phẩm theo id rồi đổ lên form)
function openEditModal(id) {
  productService
    .getById(id)
    .then((res) => {
      editingId = id;
      document.getElementById("modalTitle").innerText = "Cập nhật sản phẩm";
      clearErrors();
      fillForm(res.data);
      openModal();
    })
    .catch((err) => console.log(err));
}

// Lưu: thêm mới hoặc cập nhật tùy editingId
function saveProduct() {
  const data = getFormData();
  if (!validateForm(data)) return;

  const product = new Product(
    data.name, Number(data.priceRaw), data.screen, data.blackCamera,
    data.frontCamera, data.img, data.desc, data.type
  );

  const request = editingId === null
    ? productService.add(product)
    : productService.update(editingId, product);

  request
    .then(() => {
      closeModal();
      fetchProducts();
    })
    .catch((err) => {
      console.log(err);
      alert("Lưu thất bại!");
    });
}

// Câu 1: xóa
function deleteProduct(id) {
  if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
  productService
    .remove(id)
    .then(() => fetchProducts())
    .catch((err) => {
      console.log(err);
      alert("Xóa thất bại!");
    });
}

// khởi chạy
if (!IS_API_CONFIGURED) {
  document.getElementById("apiWarning").style.display = "block";
} else {
  fetchProducts();
}
