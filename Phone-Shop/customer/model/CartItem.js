// Đối tượng giỏ hàng: không push thẳng Product vì Product không có số lượng
class CartItem {
  constructor(product, quantity) {
    this.product = product; // { id, name, price, img }
    this.quantity = quantity;
  }
}
