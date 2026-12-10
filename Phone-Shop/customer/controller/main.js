// ====== CONTROLLER CUSTOMER ======
let products = []; // danh sách sản phẩm lấy từ API
let cart = [];     // Câu 5: mảng giỏ hàng (biến global), chứa các CartItem
const CART_KEY = "PHONE_SHOP_CART";

// Câu 11: lưu / đọc giỏ hàng từ localStorage
function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function loadCart() {
  const data = localStorage.getItem(CART_KEY);
  if (!data) return;
  try {
    cart = JSON.parse(data).map((d) => new CartItem(d.product, d.quantity));
  } catch (e) {
    cart = [];
  }
}

// Câu 3: lấy danh sách sản phẩm từ API rồi hiển thị
function fetchProducts() {
  getProductsApi()
    .then((res) => {
      products = res.data.map(
        (p) => new Product(p.id, p.name, Number(p.price), p.screen, p.blackCamera, p.frontCamera, p.img, p.desc, p.type)
      );
      renderProducts(products);
    })
    .catch((err) => {
      console.log(err);
      document.getElementById("productList").innerHTML =
        '<p class="empty">Không tải được dữ liệu. Kiểm tra lại API_URL trong asset/js/config.js</p>';
    });
}

// Câu 4: lọc theo loại (gắn vào onchange của select)
function filterProducts() {
  const type = document.getElementById("selType").value;
  if (type === "all") {
    renderProducts(products);
    return;
  }
  const result = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].type.toLowerCase() === type) result.push(products[i]);
  }
  renderProducts(result);
}

function findCartIndex(id) {
  for (let i = 0; i < cart.length; i++) {
    if (String(cart[i].product.id) === String(id)) return i;
  }
  return -1;
}

// Câu 5, 6, 7: thêm vào giỏ (chưa có -> push quantity 1, có rồi -> quantity + 1)
function addToCart(id) {
  let product = null;
  for (let i = 0; i < products.length; i++) {
    if (String(products[i].id) === String(id)) product = products[i];
  }
  if (!product) return;

  const index = findCartIndex(id);
  if (index === -1) {
    const item = new CartItem(
      { id: product.id, name: product.name, price: product.price, img: product.img },
      1
    );
    cart.push(item);
  } else {
    cart[index].quantity++;
  }
  saveCart();
  renderCart();
}

// Câu 9: tăng / giảm số lượng (tối thiểu 1, muốn bỏ thì bấm Xóa)
function changeQuantity(id, step) {
  const index = findCartIndex(id);
  if (index === -1) return;
  const newQty = cart[index].quantity + step;
  if (newQty < 1) return;
  cart[index].quantity = newQty;
  saveCart();
  renderCart();
}

// Câu 13: xóa sản phẩm khỏi giỏ
function removeFromCart(id) {
  const index = findCartIndex(id);
  if (index === -1) return;
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

// Câu 12: thanh toán -> clear giỏ hàng
function checkout() {
  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }
  alert("Thanh toán thành công! Cảm ơn bạn đã mua hàng.");
  cart = [];
  saveCart();
  renderCart();
}

function toggleCart() {
  document.getElementById("cartDrawer").classList.toggle("open");
}

// khởi chạy
loadCart();
renderCart();
fetchProducts();
