/* =========================================================
   Home page logic: promo carousel, category grid, featured products, promo cards.
   Keep this file page-specific so index.html stays clean and Thymeleaf friendly.
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const app = window.MarchieApp;
  if (!app) return;

  const carouselInner = document.querySelector("[data-promo-carousel-items]");
  const carouselIndicators = document.querySelector("[data-promo-carousel-indicators]");
  const promos = app.data.heroPromos || [];

  if (carouselInner && promos.length) {
    carouselInner.innerHTML = promos.map((promo, index) => `
      <div class="carousel-item ${index === 0 ? "active" : ""}" data-promo-id="${promo.id}">
        <article class="p-promo-slide ${promo.theme}" data-component="promo-carousel-slide">
          <div class="p-promo-slide__content">
            <span class="section-eyebrow text-white"><i class="bi ${promo.icon}"></i> ${promo.eyebrow}</span>
            <h2 class="p-promo-slide__title">${promo.title}</h2>
            <p class="p-promo-slide__description">${promo.description}</p>
            <div class="d-flex flex-wrap align-items-center gap-2">
              <span class="c-code-pill">${promo.code}</span>
              <a class="btn btn-light rounded-pill fw-bold" href="${promo.ctaUrl}">${promo.ctaLabel}</a>
            </div>
          </div>
          <div class="p-promo-slide__visual" aria-hidden="true">
            <span class="p-promo-slide__discount">${promo.value}</span>
          </div>
        </article>
      </div>`).join("");
  }

  if (carouselIndicators && promos.length) {
    carouselIndicators.innerHTML = promos.map((promo, index) => `
      <button type="button" data-bs-target="#marchiePromoCarousel" data-bs-slide-to="${index}" class="${index === 0 ? "active" : ""}" aria-current="${index === 0 ? "true" : "false"}" aria-label="${promo.title}"></button>`).join("");
  }

  app.renderCategories("[data-category-grid]");
  app.renderProducts("[data-featured-products]", app.data.products.slice(0, 4));
  app.renderPromotions("[data-promo-grid]");
});
