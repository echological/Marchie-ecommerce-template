/* Cart and checkout page logic. */
document.addEventListener("DOMContentLoaded", () => {
  const app = window.MarchieApp;
  if (!app) return;

  const subtotal = () => app.getCartItems().reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const shipping = () => subtotal() >= 350000 ? 0 : 25000;
  const discount = () => 75000;
  const total = () => Math.max(0, subtotal() + shipping() - discount());

  const cartList = document.querySelector("[data-cart-list]");
  if (cartList) {
    cartList.innerHTML = app.getCartItems().map((item) => `
      <article class="p-cart-card p-3 mb-3" data-cart-item="${item.product.id}">
        <div class="row g-3 align-items-center">
          <div class="col-4 col-md-2"><div class="c-product-media ${item.product.gradient} rounded-brand-sm" style="min-height: 7rem"></div></div>
          <div class="col-8 col-md-5"><h2 class="h6 fw-bold mb-1">${item.product.name}</h2><p class="small text-muted-soft mb-0">${item.color} / ${item.size}</p></div>
          <div class="col-md-2"><input class="form-control" type="number" min="1" value="${item.qty}" aria-label="Jumlah"></div>
          <div class="col-md-2"><strong>${app.formatCurrency(item.product.price * item.qty)}</strong></div>
          <div class="col-md-1 text-md-end"><button class="btn btn-light rounded-circle" type="button" aria-label="Hapus"><i class="bi bi-x-lg"></i></button></div>
        </div>
      </article>`).join("");
  }

  const summary = document.querySelector("[data-order-summary]");
  if (summary) {
    summary.innerHTML = `
      <div class="d-flex justify-content-between mb-2"><span>Subtotal</span><strong>${app.formatCurrency(subtotal())}</strong></div>
      <div class="d-flex justify-content-between mb-2"><span>Ongkir</span><strong>${shipping() ? app.formatCurrency(shipping()) : "Gratis"}</strong></div>
      <div class="d-flex justify-content-between mb-3 text-success"><span>Voucher BUNDLESET</span><strong>-${app.formatCurrency(discount())}</strong></div>
      <hr class="border-soft">
      <div class="d-flex justify-content-between align-items-center"><span class="fw-bold">Total</span><strong class="h4 price mb-0">${app.formatCurrency(total())}</strong></div>`;
  }
});
