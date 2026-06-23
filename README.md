# Marchie - Ecommerce Template

Template frontend ecommerce untuk toko **Marchie** (`https://shopee.co.id/marchieid`) yang menjual pakaian wanita. Dibuat dengan Bootstrap terbaru, file CSS/JS terpisah, struktur konsisten, dan siap diintegrasikan dengan Thymeleaf/Spring MVC.

## Brand Asset

- Logo toko: `assets/img/icons/marchie.png`
- Source logo: `D:\Projects\ecommerce-design\images\marchie.png`
- Palette utama mengikuti logo: pink Marchie, black, dan yellow accent.
- Official store reference: <https://shopee.co.id/marchieid>

## Tech Stack

- Bootstrap `5.3.8` via jsDelivr CDN
- Bootstrap Icons `1.13.1`
- Plain HTML, CSS, JavaScript
- Mock data lokal di `assets/data/mock-products.js`
- Struktur disiapkan untuk Thymeleaf fragment dan `th:each`

## Struktur Folder

```text
D:\Projects\ecommerce-template
|-- index.html
|-- pages/
|   |-- products.html
|   |-- product-detail.html
|   |-- cart.html
|   |-- checkout.html
|   |-- login.html
|   `-- dashboard.html
|-- assets/
|   |-- css/
|   |   |-- main.css          # variable, typography, helper, Bootstrap override
|   |   |-- components.css    # komponen reusable dengan prefix c-*
|   |   |-- pages.css         # layout per halaman dengan prefix p-*
|   |   `-- responsive.css    # breakpoint/responsive override
|   |-- js/
|   |   |-- main.js           # util global window.MarchieApp
|   |   |-- home.js           # home renderer + Bootstrap promo carousel
|   |   |-- products.js       # listing + detail produk
|   |   |-- cart.js           # cart + checkout summary
|   |   |-- dashboard.js      # dashboard widgets
|   |   |-- notifications.js  # notification renderer
|   |   `-- chat.js           # floating customer chat widget
|   |-- data/
|   |   `-- mock-products.js  # mock catalog, hero promo, promo, chat, order, cart, notification
|   `-- img/
|       |-- products/
|       |-- banners/
|       `-- icons/
|           `-- marchie.png   # logo toko
`-- README.md
```

## Halaman

- `index.html` - home/landing page, Bootstrap promo carousel, kategori, featured products, promosi, link Shopee Marchie
- `pages/products.html` - katalog produk, filter kategori, search, sorting
- `pages/product-detail.html` - detail produk, varian ukuran/warna, stok, related products
- `pages/cart.html` - cart mockup dan ringkasan order
- `pages/checkout.html` - checkout form, alamat, metode pembayaran
- `pages/login.html` - login user dengan UI SSO Google/Facebook
- `pages/dashboard.html` - dashboard user, pesanan, notifikasi, profil

## Floating Chat Widget

Chat customer support Marchie menggunakan widget floating di pojok kanan bawah.

- Script: `assets/js/chat.js`
- Style: `assets/css/components.css` dengan prefix `c-chat-*`
- Data mock: `MarchieData.chat` di `assets/data/mock-products.js`
- Semua halaman memuat `chat.js`, lalu widget auto-mount ke `<body>` walaupun tidak ada markup manual.
- Backend integration: ganti mock auto-reply di `chat.js` dengan REST/WebSocket handler.

Untuk Thymeleaf, chat dapat dipakai sebagai fragment global atau tetap auto-mount via script di layout utama.

## Promo Carousel

Section atas home menggunakan **Bootstrap Carousel** native:

- Markup ada di `index.html` dengan `data-component="promo-carousel"`
- Data slide ada di `assets/data/mock-products.js` pada `MarchieData.heroPromos`
- Renderer ada di `assets/js/home.js`
- Style ada di `assets/css/pages.css` dengan class `p-promo-carousel` dan `p-promo-slide`

Untuk Thymeleaf, carousel bisa dipindah menjadi fragment misalnya `fragments/promo-carousel.html`, lalu slide dirender dengan `th:each="promo : ${heroPromos}"`.

## Convention CSS

- `c-*` untuk komponen reusable, contoh: `c-product-card`, `c-promo-card`, `c-navbar`
- `p-*` untuk layout/page specific, contoh: `p-hero`, `p-promo-carousel`, `p-filter-card`, `p-dashboard-card`
- Variable brand memakai prefix `--marchie-*`
- Utility brand ada di `main.css`, contoh: `btn-brand`, `bg-surface`, `text-primary-brand`
- Responsive override hanya di `responsive.css`

## Convention JS

- Namespace global: `window.MarchieApp`
- Data mock: `window.MarchieData`
- Renderer reusable:
  - `renderProductCard(product)`
  - `renderProducts(selector, products)`
  - `renderCategories(selector)`
  - `renderPromotions(selector)`
- Page-specific logic dipisahkan:
  - `home.js` untuk home + promo carousel
  - `products.js` untuk listing/detail
  - `cart.js` untuk cart/checkout
  - `dashboard.js` untuk dashboard
  - `notifications.js` untuk dropdown notification
  - `chat.js` untuk floating customer chat widget

## Integrasi Thymeleaf

Rekomendasi pecah fragment:

```text
src/main/resources/templates/
|-- fragments/
|   |-- header.html
|   |-- footer.html
|   |-- promo-carousel.html
|   |-- product-card.html
|   |-- promo-card.html
|   `-- notification-item.html
|-- index.html
|-- products.html
|-- product-detail.html
|-- cart.html
|-- checkout.html
|-- login.html
`-- dashboard.html
```

Contoh mapping promo carousel:

```html
<div id="marchiePromoCarousel" class="carousel slide p-promo-carousel" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item" th:each="promo, iter : ${heroPromos}" th:classappend="${iter.index == 0} ? ' active'">
      <article class="p-promo-slide" th:classappend="${promo.theme}">
        <div class="p-promo-slide__content">
          <span class="section-eyebrow text-white" th:text="${promo.eyebrow}">Promo Marchie</span>
          <h2 class="p-promo-slide__title" th:text="${promo.title}">Promo title</h2>
          <p class="p-promo-slide__description" th:text="${promo.description}">Promo description</p>
        </div>
      </article>
    </div>
  </div>
</div>
```

Contoh mapping produk:

```html
<div class="row g-4">
  <div class="col-sm-6 col-lg-4 col-xl-3" th:each="product : ${products}">
    <!-- pindahkan isi c-product-card ke fragment product-card -->
    <article class="c-product-card" th:attr="data-product-id=${product.id},data-category=${product.category}">
      <a class="c-product-title" th:href="@{/products/{id}(id=${product.id})}" th:text="${product.name}">Product Name</a>
    </article>
  </div>
</div>
```

Contoh SSO button:

```html
<a class="btn btn-light border rounded-pill fw-bold" th:href="@{/oauth2/authorization/google}">
  <i class="bi bi-google me-2 text-danger"></i> Lanjutkan dengan Google
</a>
<a class="btn btn-light border rounded-pill fw-bold" th:href="@{/oauth2/authorization/facebook}">
  <i class="bi bi-facebook me-2 text-primary"></i> Lanjutkan dengan Facebook
</a>
```

## Catatan Admin Seller

Admin seller app ada di `D:\Projects\ecommerce`. Template ini tidak mengubah admin app tersebut. Integrasi nantinya bisa memakai data produk, kategori, varian, diskon, promo, dan notifikasi dari backend/admin app.
