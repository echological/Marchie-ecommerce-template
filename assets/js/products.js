/* Product listing and detail page logic. */
document.addEventListener("DOMContentLoaded", () => {
  const app = window.MarchieApp;
  if (!app) return;

  const params = new URLSearchParams(window.location.search);
  const category = params.get("category") || "all";
  const query = params.get("q") || "";

  app.renderCategories("[data-category-grid]");

  const listingTarget = document.querySelector("[data-product-grid]");
  if (listingTarget) {
    const categorySelect = document.querySelector("[data-filter-category]");
    const searchInput = document.querySelector("[data-filter-search]");
    const sortSelect = document.querySelector("[data-filter-sort]");
    const resultCount = document.querySelector("[data-result-count]");

    if (categorySelect) categorySelect.value = category;
    if (searchInput) searchInput.value = query;

    const renderListing = () => {
      let products = [...(app.data.products || [])];
      const selectedCategory = categorySelect?.value || "all";
      const search = (searchInput?.value || "").toLowerCase().trim();
      const sort = sortSelect?.value || "featured";

      if (selectedCategory !== "all") products = products.filter((product) => product.category === selectedCategory);
      if (search) products = products.filter((product) => `${product.name} ${product.color} ${product.badge}`.toLowerCase().includes(search));
      if (sort === "price-low") products.sort((a, b) => a.price - b.price);
      if (sort === "price-high") products.sort((a, b) => b.price - a.price);
      if (sort === "discount") products.sort((a, b) => b.discount - a.discount);
      if (sort === "rating") products.sort((a, b) => b.rating - a.rating);

      app.renderProducts("[data-product-grid]", products);
      if (resultCount) resultCount.textContent = `${products.length} produk ditemukan`;
    };

    [categorySelect, searchInput, sortSelect].forEach((el) => el?.addEventListener("input", renderListing));
    renderListing();
  }

  const detailRoot = document.querySelector("[data-product-detail]");
  if (detailRoot) {
    const product = app.getProduct(params.get("id"));
    if (!product) return;
    document.title = `${product.name} - Marchie`;
    detailRoot.innerHTML = `
      <div class="col-lg-6">
        <div class="p-detail-media ${product.gradient}"></div>
      </div>
      <div class="col-lg-6">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb small"><li class="breadcrumb-item"><a href="../index.html">Home</a></li><li class="breadcrumb-item"><a href="products.html?category=${product.category}">${app.getCategory(product.category)?.name}</a></li><li class="breadcrumb-item active" aria-current="page">${product.name}</li></ol>
        </nav>
        <span class="badge badge-soft mb-3">${product.badge}</span>
        <h1 class="display-6 fw-black section-title">${product.name}</h1>
        <p class="lead text-muted-soft">${product.description}</p>
        <div class="d-flex align-items-center gap-2 mb-4"><span>${app.renderStars(product.rating)}</span><strong>${product.rating}</strong><span class="text-muted-soft">(${product.reviews} ulasan)</span></div>
        <div class="mb-4"><span class="h3 price">${app.formatCurrency(product.price)}</span>${product.compareAt ? `<span class="price-compare ms-2">${app.formatCurrency(product.compareAt)}</span>` : ""}${product.discount ? `<span class="badge text-bg-danger ms-2">-${product.discount}%</span>` : ""}</div>
        <div class="mb-4"><h2 class="h6 fw-bold">Warna: ${product.color}</h2>${app.renderSwatches(product.swatches)}</div>
        <div class="mb-4"><h2 class="h6 fw-bold">Ukuran</h2><div class="d-flex flex-wrap gap-2">${product.sizes.map((size, index) => `<label class="p-size-option"><input type="radio" name="size" ${index === 0 ? "checked" : ""}><span>${size}</span></label>`).join("")}</div></div>
        <div class="alert thymeleaf-note rounded-brand-sm"><strong>Stok:</strong> ${product.stock} item. Struktur ini siap diganti dengan <code>th:each</code> dan <code>th:text</code>.</div>
        <div class="d-flex flex-wrap gap-2"><button class="btn btn-brand btn-lg js-add-to-cart" data-product-id="${product.id}" type="button"><i class="bi bi-bag-plus me-2"></i>Tambah ke Cart</button><button class="btn btn-outline-brand btn-lg js-wishlist-toggle" type="button"><i class="bi bi-heart me-2"></i>Wishlist</button></div>
      </div>`;

    const related = (app.data.products || []).filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
    app.renderProducts("[data-related-products]", related.length ? related : (app.data.products || []).slice(0, 4));
  }
});
