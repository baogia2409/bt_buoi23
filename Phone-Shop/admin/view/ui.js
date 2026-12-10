// Hiện danh sách sản phẩm dạng bảng
function renderTable(list) {
  let html = "";
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    html += `
      <tr>
        <td>${p.id}</td>
        <td><img class="thumb" src="${imgSrc(p.img)}" onerror="this.onerror=null;this.src=FALLBACK_IMG" /></td>
        <td>${p.name}</td>
        <td>${formatPrice(p.price)}</td>
        <td><span class="badge badge--${p.type}">${p.type}</span></td>
        <td>${p.screen}</td>
        <td>${p.blackCamera} / ${p.frontCamera}</td>
        <td class="desc-cell">${p.desc}</td>
        <td class="actions">
          <button class="btn btn--sm btn--primary" onclick="openEditModal('${p.id}')">Sửa</button>
          <button class="btn btn--sm btn--danger" onclick="deleteProduct('${p.id}')">Xóa</button>
        </td>
      </tr>`;
  }
  if (list.length === 0) html = '<tr><td colspan="9" class="empty">Không có sản phẩm</td></tr>';
  document.getElementById("tableBody").innerHTML = html;
}
