/* =========================================================
   Main app utilities shared by all pages. Namespace: window.MarchieApp
   ========================================================= */
(function () {
  const data = window.MarchieData || {};
  const inPages = location.pathname.replace(/\\/g, "/").includes("/pages/");
  const app = {
    data,
    pagePrefix() { return inPages ? "" : "pages/"; },
    assetPrefix() { return inPages ? "../" : ""; },
    formatCurrency(value) { return new Intl.NumberFormat("id-ID", { style: "currency", currency: data.currency || "IDR", maximumFractionDigits: 0 }).format(value || 0); },
    getProduct(id) { return (data.products || []).find((item) => item.id === id) || (data.products || [])[0]; },
    getCategory(id) { return (data.categories || []).find((item) => item.id === id); },
    getCartItems() { return (data.cart || []).map((item) => ({ ...item, product: app.getProduct(item.productId) })).filter((item) => item.product); },
    getCartCount() { return app.getCartItems().reduce((total, item) => total + item.qty, 0); },
    productUrl(product) { return `${app.pagePrefix()}product-detail.html?id=${encodeURIComponent(product.id)}`; },
    productsUrl(categoryId) { return `${app.pagePrefix()}products.html${categoryId ? `?category=${categoryId}` : ""}`; },
    renderStars(rating) { const full = Math.round(rating || 0); return Array.from({ length: 5 }, (_, i) => `<i class="bi ${i < full ? "bi-star-fill" : "bi-star"} text-warning"></i>`).join(""); },
    renderSwatches(swatches = []) { return `<div class="c-swatches" aria-label="Pilihan warna">${swatches.map((color) => `<span class="c-swatch" style="background:${color}"></span>`).join("")}</div>`; },
    renderProductCard(product) {
      const compare = product.compareAt ? `<span class="price-compare small ms-2">${app.formatCurrency(product.compareAt)}</span>` : "";
      const discount = product.discount ? `<span class="badge text-bg-danger ms-2">-${product.discount}%</span>` : "";
      return `<article class="c-product-card" data-component="product-card" data-product-id="${product.id}" data-category="${product.category}">
        <div class="c-product-media ${product.gradient}">
          <span class="c-product-badge badge badge-soft">${product.badge}</span>
          <button class="c-product-action c-icon-btn js-wishlist-toggle" type="button" aria-label="Tambah wishlist"><i class="bi bi-heart"></i></button>
        </div>
        <div class="c-product-body">
          <div class="d-flex align-items-center justify-content-between gap-2 mb-2"><span class="small text-muted-soft text-uppercase fw-bold">${app.getCategory(product.category)?.name || product.category}</span><span class="small"><i class="bi bi-star-fill text-warning"></i> ${product.rating}</span></div>
          <a class="c-product-title d-block mb-2" href="${app.productUrl(product)}">${product.name}</a>
          <div class="d-flex align-items-center justify-content-between gap-2 mb-3">${app.renderSwatches(product.swatches)}<span class="small text-muted-soft">${product.color}</span></div>
          <div class="d-flex align-items-end justify-content-between gap-2"><div><span class="price">${app.formatCurrency(product.price)}</span>${compare}${discount}</div><button class="btn btn-sm btn-brand js-add-to-cart" type="button" data-product-id="${product.id}"><i class="bi bi-bag-plus"></i></button></div>
        </div>
      </article>`;
    },
    renderCategories(selector) {
      const target = document.querySelector(selector); if (!target) return;
      target.innerHTML = (data.categories || []).map((category) => `<div class="col-6 col-lg-4 col-xl-2"><a class="c-category-card d-block" href="${app.productsUrl(category.id)}" data-component="category-card"><span class="c-category-card__icon"><i class="bi ${category.icon}"></i></span><h3 class="h6 fw-bold mb-1">${category.name}</h3><p class="small text-muted-soft mb-0">${category.description}</p></a></div>`).join("");
    },
    renderProducts(selector, products = data.products || []) {
      const target = document.querySelector(selector); if (!target) return;
      target.innerHTML = products.map((product) => `<div class="col-sm-6 col-lg-4 col-xl-3">${app.renderProductCard(product)}</div>`).join("");
    },
    renderPromotions(selector) {
      const target = document.querySelector(selector); if (!target) return;
      target.innerHTML = (data.promotions || []).map((promo) => `<div class="col-md-4"><article class="c-promo-card"><span class="c-code-pill mb-3"><i class="bi bi-ticket-perforated"></i>${promo.code}</span><h3 class="h5 fw-bold">${promo.title}</h3><p class="text-muted-soft mb-4">${promo.description}</p><button class="btn btn-sm btn-outline-brand js-copy-code" data-code="${promo.code}" type="button">Salin kode</button></article></div>`).join("");
    },
    updateBadges() {
      document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = app.getCartCount(); });
      const unread = (data.notifications || []).filter((n) => n.unread).length;
      document.querySelectorAll("[data-notification-count]").forEach((el) => { el.textContent = unread; });
    },
    initActions() {
      document.addEventListener("click", (event) => {
        const add = event.target.closest(".js-add-to-cart");
        if (add) { add.innerHTML = '<i class="bi bi-check2"></i>'; add.classList.add("btn-success"); setTimeout(() => { add.innerHTML = '<i class="bi bi-bag-plus"></i>'; add.classList.remove("btn-success"); }, 1200); }
        const wish = event.target.closest(".js-wishlist-toggle");
        if (wish) { wish.classList.toggle("text-danger"); wish.querySelector("i")?.classList.toggle("bi-heart-fill"); }
        const copy = event.target.closest(".js-copy-code");
        if (copy) { navigator.clipboard?.writeText(copy.dataset.code || ""); copy.textContent = "Tersalin"; setTimeout(() => { copy.textContent = "Salin kode"; }, 1200); }
      });
    },
    init() { app.updateBadges(); app.initActions(); }
  };
  window.MarchieApp = app;
  document.addEventListener("DOMContentLoaded", app.init);
})();
