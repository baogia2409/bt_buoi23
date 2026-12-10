// ====== GIAO DIỆN CUSTOMER ======

// Câu 3: tạo giao diện danh sách sản phẩm (mỗi sản phẩm 1 <div>)
function renderProducts(list) {
  const el = document.getElementById("productList");
  if (list.length === 0) {
    el.innerHTML = '<p class="empty">Không có sản phẩm phù hợp.</p>';
    return;
  }
  let html = "";
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    html += `
      <div class="product-card">
        <img src="${imgSrc(p.img)}" alt="${p.name}" onerror="this.onerror=null;this.src=FALLBACK_IMG" />
        <div class="product-card__body">
          <span class="badge badge--${p.type}">${p.type}</span>
          <h3>${p.name}</h3>
          <ul>
            <li>Màn hình: ${p.screen}</li>
            <li>Camera sau: ${p.blackCamera}</li>
            <li>Camera trước: ${p.frontCamera}</li>
          </ul>
          <p class="desc">${p.desc}</p>
          <div class="product-card__footer">
            <strong>${formatPrice(p.price)}</strong>
            <button class="btn btn--primary" onclick="addToCart('${p.id}')">Thêm vào giỏ</button>
          </div>
        </div>
      </div>`;
  }
  el.innerHTML = html;
}

// Câu 8 + 10: in giỏ hàng, mỗi sản phẩm 1 <tr>, tính tổng tiền
function renderCart() {
  let html = "";
  let total = 0;
  let count = 0;
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const subTotal = item.product.price * item.quantity;
    total += subTotal;
    count += item.quantity;
    html += `
      <tr>
        <td><img class="thumb" src="${imgSrc(item.product.img)}" onerror="this.onerror=null;this.src=FALLBACK_IMG" /></td>
        <td>${item.product.name}</td>
        <td>${formatPrice(item.product.price)}</td>
        <td class="qty">
          <button class="btn btn--sm" onclick="changeQuantity('${item.product.id}', -1)">−</button>
          <span>${item.quantity}</span>
          <button class="btn btn--sm" onclick="changeQuantity('${item.product.id}', 1)">+</button>
        </td>
        <td>${formatPrice(subTotal)}</td>
        <td><button class="btn btn--sm btn--danger" onclick="removeFromCart('${item.product.id}')">Xóa</button></td>
      </tr>`;
  }
  if (cart.length === 0) {
    html = '<tr><td colspan="6" class="empty">Giỏ hàng trống</td></tr>';
  }
  document.getElementById("cartBody").innerHTML = html;
  document.getElementById("cartTotal").innerText = formatPrice(total);
  document.getElementById("cartCount").innerText = count;
}
