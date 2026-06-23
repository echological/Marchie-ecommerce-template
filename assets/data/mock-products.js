/*
 * Marchie mock catalog data.
 * Thymeleaf note: replace window.MarchieData with server-side model JSON or an API response.
 */
window.MarchieData = {
  currency: "IDR",
  categories: [
    { id: "dress", name: "Dress", description: "Midi, maxi, daily dress", icon: "bi-stars" },
    { id: "tops", name: "Tops", description: "Blouse, kemeja, knit top", icon: "bi-flower1" },
    { id: "bottoms", name: "Bottoms", description: "Skirt, pants, culotte", icon: "bi-layers" },
    { id: "outer", name: "Outerwear", description: "Blazer, cardigan, jacket", icon: "bi-wind" },
    { id: "modest", name: "Modest Wear", description: "Tunik, set, hijab-friendly", icon: "bi-gem" },
    { id: "accessories", name: "Accessories", description: "Bag, scarf, belt", icon: "bi-bag-heart" }
  ],
  products: [
    { id: "DRS-001", name: "Ayla Satin Midi Dress", category: "dress", price: 429000, compareAt: 529000, discount: 19, rating: 4.9, reviews: 128, badge: "Best Seller", color: "Blush Pink", swatches: ["#f5c8c6", "#1f2937", "#efe7db"], sizes: ["S", "M", "L", "XL"], stock: 18, gradient: "product-gradient-rose", description: "Dress satin lembut dengan potongan midi untuk dinner, event, dan capsule wardrobe." },
    { id: "TOP-014", name: "Naya Pleated Blouse", category: "tops", price: 249000, compareAt: 299000, discount: 17, rating: 4.8, reviews: 86, badge: "New", color: "Ivory", swatches: ["#f8f4eb", "#c9a66b", "#824d43"], sizes: ["XS", "S", "M", "L"], stock: 42, gradient: "product-gradient-cream", description: "Blouse pleats ringan dengan finishing clean untuk office look dan daily chic." },
    { id: "BOT-021", name: "Serra Tailored Culotte", category: "bottoms", price: 319000, compareAt: 0, discount: 0, rating: 4.7, reviews: 64, badge: "Limited", color: "Mocha", swatches: ["#8b6f5a", "#111827", "#e8ddd0"], sizes: ["S", "M", "L"], stock: 11, gradient: "product-gradient-mocha", description: "Culotte tailored high-waist dengan siluet loose yang mudah dipadukan." },
    { id: "OUT-007", name: "Lumi Linen Blazer", category: "outer", price: 459000, compareAt: 559000, discount: 18, rating: 4.9, reviews: 97, badge: "Office Edit", color: "Sand Beige", swatches: ["#d8c3a5", "#f5f0e6", "#3d3d3d"], sizes: ["S", "M", "L", "XL"], stock: 25, gradient: "product-gradient-sand", description: "Blazer linen breathable untuk office, meeting, dan smart casual outfit." },
    { id: "SET-010", name: "Mira Soft Knit Set", category: "modest", price: 389000, compareAt: 449000, discount: 13, rating: 4.8, reviews: 152, badge: "Bundle", color: "Sage", swatches: ["#a8b7a0", "#d8c3a5", "#232323"], sizes: ["M", "L", "XL"], stock: 33, gradient: "product-gradient-sage", description: "Set knit modest dengan material halus, nyaman untuk travel dan weekend." },
    { id: "ACC-004", name: "Elara Mini Shoulder Bag", category: "accessories", price: 279000, compareAt: 349000, discount: 20, rating: 4.6, reviews: 51, badge: "Promo", color: "Caramel", swatches: ["#b8794b", "#111827", "#f0e4d0"], sizes: ["One Size"], stock: 20, gradient: "product-gradient-caramel", description: "Shoulder bag ringkas dengan tekstur premium untuk melengkapi look feminin." },
    { id: "DRS-032", name: "Clara Wrap Dress", category: "dress", price: 359000, compareAt: 419000, discount: 14, rating: 4.7, reviews: 73, badge: "Restock", color: "Navy", swatches: ["#16213e", "#a05252", "#f6eadf"], sizes: ["S", "M", "L"], stock: 16, gradient: "product-gradient-navy", description: "Wrap dress flattering dengan adjustable waist tie dan bahan jatuh." },
    { id: "TOP-025", name: "Rhea Puff Sleeve Top", category: "tops", price: 219000, compareAt: 0, discount: 0, rating: 4.5, reviews: 38, badge: "Daily Wear", color: "Lilac", swatches: ["#c7b8ea", "#f5c8c6", "#ffffff"], sizes: ["XS", "S", "M", "L", "XL"], stock: 54, gradient: "product-gradient-lilac", description: "Top puff sleeve manis dengan cutting modern untuk daily feminine look." }
  ],
  heroPromos: [
    { id: "hero-dress", code: "MARCHIE20", value: "20%", eyebrow: "Dress campaign", title: "Dress manis untuk daily to special day", description: "Koleksi dress Marchie dengan potongan feminin, warna soft, dan diskon pembukaan.", icon: "bi-stars", ctaLabel: "Belanja dress", ctaUrl: "pages/products.html?category=dress", theme: "p-promo-slide--pink" },
    { id: "hero-shipping", code: "FREESHIP", value: "Free", eyebrow: "Gratis ongkir", title: "Checkout lebih hemat mulai Rp350.000", description: "Dorong pembelian bundle dan repeat order dengan promo ongkir untuk semua kategori.", icon: "bi-truck", ctaLabel: "Lihat produk", ctaUrl: "pages/products.html", theme: "p-promo-slide--black" },
    { id: "hero-bundle", code: "BUNDLESET", value: "75K", eyebrow: "Bundle deal", title: "Mix blouse, skirt, outerwear favorit", description: "Campaign bundle untuk look lengkap Marchie: feminine, clean, dan mudah dipadukan.", icon: "bi-bag-heart", ctaLabel: "Ambil voucher", ctaUrl: "#promo", theme: "p-promo-slide--yellow" }
  ],
  promotions: [
    { code: "MARCHIE20", title: "Diskon 20% koleksi dress", description: "Berlaku untuk dress pilihan sampai akhir minggu.", type: "percentage", value: "20%", expiresAt: "2026-06-30T23:59:59+07:00" },
    { code: "FREESHIP", title: "Gratis ongkir", description: "Minimum belanja Rp350.000 untuk semua kategori.", type: "shipping", value: "0", expiresAt: "2026-07-05T23:59:59+07:00" },
    { code: "BUNDLESET", title: "Bundle modest set", description: "Hemat hingga Rp75.000 untuk pembelian set pilihan.", type: "fixed", value: "75000", expiresAt: "2026-07-12T23:59:59+07:00" }
  ],
  notifications: [
    { id: 1, title: "Voucher MARCHIE20 aktif", body: "Gunakan sebelum 30 Juni untuk koleksi dress.", time: "5 menit lalu", unread: true, icon: "bi-ticket-perforated" },
    { id: 2, title: "Pesanan #MCH-2048 dikirim", body: "Paket kamu sedang menuju alamat tujuan.", time: "2 jam lalu", unread: true, icon: "bi-truck" },
    { id: 3, title: "Wishlist restock", body: "Rhea Puff Sleeve Top ukuran M tersedia lagi.", time: "Kemarin", unread: false, icon: "bi-heart" }
  ],
  chat: {
    title: "Marchie Assistant",
    status: "Online - biasanya balas cepat",
    logo: "assets/img/icons/marchie.png",
    autoReply: "Terima kasih sudah menghubungi Marchie. Admin kami akan bantu cek detailnya ya.",
    quickReplies: ["Cek ukuran", "Tanya stok", "Info promo", "Status pesanan"],
    messages: [
      { from: "agent", text: "Hi, selamat datang di Marchie. Ada yang bisa kami bantu?", time: "Baru saja" },
      { from: "agent", text: "Kamu bisa tanya ukuran, stok, promo, atau status pesanan di sini.", time: "Baru saja" }
    ]
  },
  orders: [
    { id: "MCH-2048", date: "22 Jun 2026", total: 708000, status: "Dikirim", items: "Ayla Satin Midi Dress, Elara Mini Shoulder Bag" },
    { id: "MCH-1982", date: "10 Jun 2026", total: 389000, status: "Selesai", items: "Mira Soft Knit Set" },
    { id: "MCH-1901", date: "28 Mei 2026", total: 249000, status: "Selesai", items: "Naya Pleated Blouse" }
  ],
  cart: [
    { productId: "DRS-001", size: "M", color: "Blush Pink", qty: 1 },
    { productId: "ACC-004", size: "One Size", color: "Caramel", qty: 1 }
  ]
};
