"use client";
// Two languages: English (default) and Bahasa Melayu.
// The server and the first client render are always English, then the saved
// choice is applied after mount, so hydration never mismatches.
import { create } from "zustand";
import type { Lang } from "./data-en";

type V = string | ((...a: never[]) => string);

const en = {
  // header + nav
  promo: "Free delivery over RM150",
  nav_women: "Women", nav_men: "Men", nav_unisex: "Unisex", nav_brands: "Brands", nav_new: "New", nav_sale: "Sale",
  nav_bestsellers: "Bestsellers", nav_signin: "Sign in", nav_store: "Our store", nav_help: "Help",
  mega_shopby: "Shop by", mega_all: (g: string) => `All ${g}`, mega_new: "New arrivals", mega_family: "Scent family", mega_brands: "Brands", mega_allbrands: "All brands A–Z",
  g_wanita: "women", g_lelaki: "men", g_unisex: "unisex",
  a_home: "Aruma, home", a_search: "Search", a_account: "Account", a_wishlist: "Wishlist", a_bag: (n: number) => `Bag, ${n} items`, a_menu: "Menu", a_close: "Close",
  a_prev: "Previous", a_next: "Next", a_less: "Decrease", a_more: "Increase", a_promo: "Promotion", a_brands: "Brands", a_path: "Breadcrumb",
  // footer
  ft_club: "The Aruma Club", ft_club_p: "New arrivals and sales, straight to your inbox.", ft_thanks: "Thank you. Your first email is on its way.",
  ft_email: "Your email", ft_subscribe: "Subscribe", ft_shop: "Shop", ft_help: "Help", ft_delivery: "Delivery", ft_returns: "Returns",
  ft_authentic: "Authenticity", ft_faq: "FAQ", ft_track: "Track order", ft_store: "Our store", ft_credits: "Photo credits",
  ft_legal: "Demo website. Aruma is not a real shop and is not affiliated with the brands shown.", ft_by: "Designed and built by Azim,",
  // home
  hero_1: "Fragrance", hero_2: "from around", hero_3: "the world.", hero_cta: "Explore the collection", hero_place: "Bangsar, Kuala Lumpur", hero_count: "13 houses · 16 fragrances", hero_scroll: "Scroll",
  best_title: "Bestsellers", tab_all: "All", tab_women: "Women", tab_men: "Men", see_all: "View all",
  fam_title_1: "By", fam_title_2: "scent family", fam_count: (n: number) => `${n} fragrances`,
  camp_chanel_k: "Chanel", camp_chanel_t1: "From Paris,", camp_chanel_t2: "since 1921.", camp_chanel_p: "N°5 and Coco Mademoiselle.", camp_chanel_alt: "A Chanel counter in a department store",
  camp_night_k: "For evenings", camp_night_t1: "Warm and", camp_night_t2: "long-lasting.", camp_night_p: "Coffee, vanilla and woods.", camp_more: "View all",
  new_title: "New arrivals",
  quiz_t1: "Find your", quiz_t2: "scent.", quiz_q: (a: number, b: number) => `Question ${a} / ${b}`, quiz_back: "Back", quiz_res: "Our picks for you", quiz_again: "Start again",
  q1: "Who is it for?", q2: "Which scent do you love?", q3: "When do you usually wear it?", q4: "Budget?",
  q_women: "Women", q_men: "Men", q_any: "Either", q_floral: "Floral", q_fresh: "Fresh, citrus", q_woody: "Woody", q_amber: "Warm, spicy", q_gourmand: "Sweet, vanilla",
  q_day: "Daytime, work", q_night: "Evening, occasions", q_b1: "Under RM300", q_b2: "RM300 – RM500", q_b3: "No limit",
  why_1: "100% authentic", why_2: "3 free samples", why_3: "Delivered in 1–3 days", why_4: "Gift wrapping",
  visit_t1: "Come and", visit_t2: "smell first.", visit_link: "Get directions",
  // product card + shared
  add_bag: "Add to bag", add: "Add", tag_BARU: "NEW", tag_TERLARIS: "BESTSELLER", sizes_n: (n: number) => `${n} sizes`,
  wish_add: "Save to wishlist", wish_remove: "Remove from wishlist", quick_add: (n: string, ml: number) => `Add ${n} ${ml} ml to bag`,
  // cart
  bag: "Bag", bag_empty: "Your bag is empty.", bag_empty_cta: "See the bestsellers", ship_left: (v: string) => `Add ${v} more for free delivery`, ship_free: "This order ships free",
  samples_pick: "Choose 3 free samples", remove: "Remove", gift_wrap: "Gift wrap with a card", subtotal: "Subtotal", voucher: "Voucher",
  bag_note: "Delivery and vouchers are calculated at checkout.", checkout: "Checkout", view_bag: "View bag", items_n: (n: number) => `${n} items`,
  summary: "Summary", voucher_code: "Voucher code", apply: "Apply", voucher_bad: "This code isn't valid. Try WANGI10.", voucher_on: (c: string, p: number) => `Code ${c} applied (${p}%)`,
  discount: "Discount", delivery: "Delivery", free: "Free", gift: "Gift wrap", total: "Total", to_checkout: "Continue to checkout", also_added: "Often added", also_k: "Don't forget",
  // checkout
  secure: "Secure payment", st_addr: "Address", st_ship: "Delivery", st_pay: "Payment", where: "Where should we deliver?",
  f_name: "Full name", f_phone: "Phone", f_email: "Email", f_addr: "Address", f_addr_ph: "House no., street, area", f_post: "Postcode", f_city: "City", f_state: "State", continue: "Continue",
  e_name: "Please enter your full name.", e_phone: "e.g. 012-345 6789", e_email: "Email looks incomplete.", e_addr: "Please enter your address.", e_city: "Please enter a city.", e_post: "5-digit postcode.",
  ship_method: "Delivery method", ship_std: "Standard", ship_days_east: "3–5 working days", ship_days: "1–3 working days", ship_exp: "Express", ship_exp_d: "Next day within the Klang Valley",
  ship_to: "Delivering to", change: "Change", to_pay: "Continue to payment", pay_fpx: "FPX online banking", pay_card: "Credit or debit card", pay_tng: "Touch 'n Go eWallet", bank: "Choose your bank",
  pay_card_note: "This is a demo website, so there is no real card form. Press the button below to continue.", pay_tng_note: "A QR code would appear after pressing the button (demo).",
  demo_pay: "Demo website. No real payment is taken and nothing will be shipped.", processing: "Processing…", pay_n: (v: string) => `Pay ${v}`, your_order: "Your order", samples: "Samples",
  // success
  order_n: (id: string) => `Order ${id}`, thanks: (n: string) => (n ? `Thank you, ${n}.` : "Thank you."), order_got: (s: string, d: string) => `We've received your order${s}. Expected delivery ${d}.`,
  home: "Back to home", see_account: "View account",
  // wishlist / search / account
  wishlist: "Wishlist", saved_n: (n: number) => `${n} saved`, wish_empty: "Nothing here yet. Tap the heart on any product to save it.", see_everything: "Browse all fragrances", idea: "Ideas",
  search: "Search", results_for: (q: string) => `Results for “${q}”`, found_n: (n: number) => `${n} fragrances`, search_ph: "Search brand, name or scent", search_ph_long: "Search brand, name or scent (e.g. vanilla)",
  nothing_for: (q: string) => `Nothing for “${q}”. Try a brand like Dior or Chanel, or a scent like “fresh”.`, see_all_btn: "View all", popular: "Popular searches", all_results: (n: number) => `See all ${n} results`,
  signin: "Sign in", register: "Register", name: "Name", password: "Password", create_acc: "Create account", club_perk: "Aruma Club members get RM15 off their first order and monthly samples.",
  acc_demo: "This is a demo website, so no account is created. Your wishlist and bag stay saved in this browser.", in_browser: "In this browser", recent: "Recently viewed", need_help: "Need help?",
  // listing
  filter: "Filter", f_brand: "Brand", f_for: "For", f_family: "Scent family", f_conc: "Concentration", f_price: "Price", f_when: "When to wear",
  p_all: "Any price", p_1: "Under RM200", p_2: "RM200 – RM400", p_3: "RM400 and up", w_any: "Any time", w_day: "Day", w_night: "Evening",
  s_pop: "Popular", s_new: "Newest", s_lo: "Price: low to high", s_hi: "Price: high to low", s_rate: "Top rated", sort: "Sort",
  show_n: (n: number) => `Show ${n} products`, products_n: (n: number) => `${n} products`, clear_all: "Clear all", no_match: "No matching products.", no_match_p: "Try removing a filter or two.",
  showing: (a: number, b: number) => `Showing ${a} of ${b}`, load_more: "Load more", home_crumb: "Home",
  brands_title: "Brands", brands_lead: (n: number) => `${n} houses, all from official Malaysian distributors.`, since: (y: number) => `since ${y}`,
  // product page
  free_ship: "Free delivery", ship_13: "Delivered in 1–3 days", authentic: "100% authentic", free_samples: "3 free samples", size: "Size", save: (v: string) => `Save ${v}`,
  add_to_bag: (v: string) => `Add to bag · ${v}`, add_short: "Add to bag", buy_now: "Buy now", about_t: "About this fragrance", notes_t: "Notes", ship_t: "Delivery and returns",
  ship_p: "Orders before 2pm ship the same day. Unopened bottles can be returned within 14 days.", read_policy: "Read the full policy",
  top: "Top", heart: "Heart", base: "Base", top_w: "First 15 minutes", heart_w: "1 to 3 hours", base_w: "Until the end of the day", notes_title_1: "The", notes_title_2: "notes",
  longevity: "Longevity", sillage: "Sillage", lon: ["", "Brief", "Moderate", "Long", "Long", "Very long"] as unknown as string, sil: ["", "Skin close", "Soft", "Moderate", "Strong", "Very strong"] as unknown as string,
  day: "Day", night: "Evening", howto_1: "Spray on pulse points.", howto_2: "Never rub.", play: "Play video", enlarge: "Enlarge image", click_enlarge: "Click to enlarge", photo_n: (n: number) => `Photo ${n}`,
  maybe: "You may also like", maybe_k: "Similar scents", recent_k: "History", gallery: "Gallery", photo_credit: "Photos: Wikimedia Commons.", see_credits: "See credits",
  // pages
  store_k: "Our store", store_t: "Come and smell it yourself", store_p: "More than 60 testers from every house we carry. Our team will help you choose by taste and budget.",
  store_hours_1: "Every day", store_hours_1v: "10am – 10pm", store_hours_2: "Public holidays", store_hours_2v: "Open as usual",
  store_park: "Park on Jalan Telawi or at Bangsar Village. Bangsar LRT is a 10-minute taxi ride.", store_maps: "Open Google Maps", store_demo: "This shop is fictional, made for a demo website. The street is real, but there is no Aruma there.", store_map_t: "Map of the Aruma store",
  help_k: "Help centre", help_t: "Questions?", help_p: "If you can't find the answer below, message us on WhatsApp from 9am to 9pm, every day.",
  credits_k: "Credits", credits_t: "Photos and video", credits_p: "Aruma is a fictional shop made for a demo website and is not affiliated with the brands shown. Brand and product names are trademarks of their owners. Photos come from Wikimedia Commons under free licences, and video from Mixkit.", credits_crop: "Some photos have been cropped to fit a 4:5 frame.",
  nf_t: "This scent has faded.", nf_p: "The page you're looking for doesn't exist or has moved.", nf_all: "All fragrances",
};

type Dict = { [K in keyof typeof en]: (typeof en)[K] extends (...a: infer A) => string ? (...a: A) => string : string };

const ms: Dict = {
  promo: "Penghantaran percuma atas RM150",
  nav_women: "Wanita", nav_men: "Lelaki", nav_unisex: "Unisex", nav_brands: "Jenama", nav_new: "Baru", nav_sale: "Sale",
  nav_bestsellers: "Terlaris", nav_signin: "Log masuk", nav_store: "Kedai kami", nav_help: "Bantuan",
  mega_shopby: "Beli ikut", mega_all: (g) => `Semua ${g}`, mega_new: "Baru sampai", mega_family: "Jenis bau", mega_brands: "Jenama", mega_allbrands: "Semua jenama A–Z",
  g_wanita: "wanita", g_lelaki: "lelaki", g_unisex: "unisex",
  a_home: "Aruma, laman utama", a_search: "Cari", a_account: "Akaun", a_wishlist: "Wishlist", a_bag: (n) => `Bakul, ${n} item`, a_menu: "Menu", a_close: "Tutup",
  a_prev: "Sebelum", a_next: "Seterusnya", a_less: "Kurang", a_more: "Tambah", a_promo: "Promosi", a_brands: "Jenama", a_path: "Laluan",
  ft_club: "Kelab Aruma", ft_club_p: "Stok baru dan jualan, terus ke emel.", ft_thanks: "Terima kasih. Emel pertama sampai sekejap lagi.",
  ft_email: "Emel awak", ft_subscribe: "Langgan", ft_shop: "Beli", ft_help: "Bantuan", ft_delivery: "Penghantaran", ft_returns: "Pemulangan",
  ft_authentic: "Jaminan original", ft_faq: "Soalan lazim", ft_track: "Jejak pesanan", ft_store: "Kedai kami", ft_credits: "Kredit gambar",
  ft_legal: "Website demo. Aruma bukan kedai sebenar dan tiada kaitan dengan jenama yang dipaparkan.", ft_by: "Direka dan dibina oleh Azim,",
  hero_1: "Koleksi", hero_2: "wangian", hero_3: "dunia.", hero_cta: "Lihat koleksi", hero_place: "Bangsar, Kuala Lumpur", hero_count: "13 jenama · 16 wangian", hero_scroll: "Tatal",
  best_title: "Terlaris", tab_all: "Semua", tab_women: "Wanita", tab_men: "Lelaki", see_all: "Lihat semua",
  fam_title_1: "Ikut", fam_title_2: "jenis bau", fam_count: (n) => `${n} wangian`,
  camp_chanel_k: "Chanel", camp_chanel_t1: "Dari Paris,", camp_chanel_t2: "sejak 1921.", camp_chanel_p: "N°5 dan Coco Mademoiselle.", camp_chanel_alt: "Kaunter Chanel di sebuah gedung beli-belah",
  camp_night_k: "Untuk malam", camp_night_t1: "Hangat dan", camp_night_t2: "tahan lama.", camp_night_p: "Kopi, vanila dan kayu.", camp_more: "Tengok semua",
  new_title: "Baru sampai",
  quiz_t1: "Cari bau", quiz_t2: "awak.", quiz_q: (a, b) => `Soalan ${a} / ${b}`, quiz_back: "Kembali", quiz_res: "Ini yang kami cadangkan", quiz_again: "Cuba lagi",
  q1: "Untuk siapa?", q2: "Bau mana yang awak suka?", q3: "Bila selalu pakai?", q4: "Bajet?",
  q_women: "Wanita", q_men: "Lelaki", q_any: "Tak kisah", q_floral: "Bunga", q_fresh: "Segar, sitrus", q_woody: "Kayu", q_amber: "Hangat, rempah", q_gourmand: "Manis, vanila",
  q_day: "Siang, kerja", q_night: "Malam, majlis", q_b1: "Bawah RM300", q_b2: "RM300 – RM500", q_b3: "Tak kisah",
  why_1: "100% original", why_2: "3 sampel percuma", why_3: "Hantar 1–3 hari", why_4: "Bungkus hadiah",
  visit_t1: "Datang", visit_t2: "hidu dulu.", visit_link: "Arah ke kedai",
  add_bag: "Tambah ke bakul", add: "Tambah", tag_BARU: "BARU", tag_TERLARIS: "TERLARIS", sizes_n: (n) => `${n} saiz`,
  wish_add: "Simpan ke wishlist", wish_remove: "Buang dari wishlist", quick_add: (n, ml) => `Tambah ${n} ${ml} ml ke bakul`,
  bag: "Bakul", bag_empty: "Bakul awak masih kosong.", bag_empty_cta: "Tengok yang terlaris", ship_left: (v) => `Tambah ${v} lagi untuk penghantaran percuma`, ship_free: "Pesanan ini dapat penghantaran percuma",
  samples_pick: "Pilih 3 sampel percuma", remove: "Buang", gift_wrap: "Bungkus hadiah dengan kad ucapan", subtotal: "Jumlah kecil", voucher: "Baucar",
  bag_note: "Kos penghantaran dan baucar dikira di checkout.", checkout: "Checkout", view_bag: "Lihat bakul", items_n: (n) => `${n} barang`,
  summary: "Ringkasan", voucher_code: "Kod baucar", apply: "Guna", voucher_bad: "Kod ni tak sah. Cuba WANGI10.", voucher_on: (c, p) => `Kod ${c} dipakai (${p}%)`,
  discount: "Diskaun", delivery: "Penghantaran", free: "Percuma", gift: "Balut hadiah", total: "Jumlah", to_checkout: "Teruskan ke checkout", also_added: "Ramai tambah yang ni", also_k: "Jangan lupa",
  secure: "Pembayaran selamat", st_addr: "Alamat", st_ship: "Penghantaran", st_pay: "Bayaran", where: "Hantar ke mana?",
  f_name: "Nama penuh", f_phone: "No. telefon", f_email: "Emel", f_addr: "Alamat", f_addr_ph: "No. rumah, jalan, taman", f_post: "Poskod", f_city: "Bandar", f_state: "Negeri", continue: "Teruskan",
  e_name: "Tulis nama penuh.", e_phone: "Contoh: 012-345 6789", e_email: "Emel tak lengkap.", e_addr: "Tulis alamat rumah.", e_city: "Tulis bandar.", e_post: "Poskod 5 digit.",
  ship_method: "Cara penghantaran", ship_std: "Biasa", ship_days_east: "3–5 hari bekerja", ship_days: "1–3 hari bekerja", ship_exp: "Ekspres", ship_exp_d: "Sampai esok untuk Lembah Klang",
  ship_to: "Hantar kepada", change: "Tukar", to_pay: "Teruskan ke bayaran", pay_fpx: "FPX perbankan online", pay_card: "Kad kredit atau debit", pay_tng: "Touch 'n Go eWallet", bank: "Pilih bank",
  pay_card_note: "Ini website demo, jadi tiada borang kad sebenar. Tekan butang bawah untuk teruskan.", pay_tng_note: "Kod QR akan keluar selepas tekan butang bawah (demo).",
  demo_pay: "Website demo. Tiada bayaran sebenar akan dibuat dan tiada barang akan dihantar.", processing: "Sedang proses…", pay_n: (v) => `Bayar ${v}`, your_order: "Pesanan awak", samples: "Sampel",
  order_n: (id) => `Pesanan ${id}`, thanks: (n) => (n ? `Terima kasih, ${n}.` : "Terima kasih."), order_got: (s, d) => `Kami dah terima pesanan awak${s}. Jangkaan sampai ${d}.`,
  home: "Balik ke laman utama", see_account: "Tengok akaun",
  wishlist: "Wishlist", saved_n: (n) => `${n} wangian disimpan`, wish_empty: "Belum ada apa-apa. Tekan ikon hati pada mana-mana produk untuk simpan.", see_everything: "Tengok semua wangian", idea: "Idea",
  search: "Carian", results_for: (q) => `Hasil untuk “${q}”`, found_n: (n) => `${n} wangian`, search_ph: "Cari jenama, nama atau bau", search_ph_long: "Cari jenama, nama atau bau (contoh: vanila)",
  nothing_for: (q) => `Tak jumpa apa-apa untuk “${q}”. Cuba nama jenama seperti Dior atau Chanel, atau bau seperti “segar”.`, see_all_btn: "Tengok semua", popular: "Carian popular", all_results: (n) => `Lihat semua ${n} hasil`,
  signin: "Log masuk", register: "Daftar", name: "Nama", password: "Kata laluan", create_acc: "Buat akaun", club_perk: "Ahli Kelab Aruma dapat RM15 untuk pembelian pertama dan sampel bulanan.",
  acc_demo: "Website demo, jadi akaun tak dibuat betul-betul. Wishlist dan bakul awak tetap disimpan dalam browser ni.", in_browser: "Dalam browser ni", recent: "Baru dilihat", need_help: "Perlukan bantuan?",
  filter: "Tapis", f_brand: "Jenama", f_for: "Untuk", f_family: "Jenis bau", f_conc: "Kepekatan", f_price: "Harga", f_when: "Bila pakai",
  p_all: "Semua harga", p_1: "Bawah RM200", p_2: "RM200 – RM400", p_3: "RM400 ke atas", w_any: "Bila-bila", w_day: "Siang", w_night: "Malam",
  s_pop: "Popular", s_new: "Terbaru", s_lo: "Harga: rendah ke tinggi", s_hi: "Harga: tinggi ke rendah", s_rate: "Penilaian tertinggi", sort: "Susun",
  show_n: (n) => `Tunjuk ${n} produk`, products_n: (n) => `${n} produk`, clear_all: "Padam semua", no_match: "Tiada produk yang padan.", no_match_p: "Cuba buang satu atau dua tapisan.",
  showing: (a, b) => `Menunjukkan ${a} daripada ${b}`, load_more: "Muat lagi", home_crumb: "Utama",
  brands_title: "Jenama", brands_lead: (n) => `${n} jenama, semua dari pengedar sah di Malaysia.`, since: (y) => `sejak ${y}`,
  free_ship: "Penghantaran percuma", ship_13: "Hantar 1–3 hari", authentic: "100% original", free_samples: "3 sampel percuma", size: "Saiz", save: (v) => `Jimat ${v}`,
  add_to_bag: (v) => `Masuk bakul · ${v}`, add_short: "Masuk bakul", buy_now: "Beli sekarang", about_t: "Tentang wangian ni", notes_t: "Nota wangian", ship_t: "Penghantaran dan pemulangan",
  ship_p: "Pesanan sebelum 2 petang dihantar hari yang sama. Botol yang belum dibuka boleh dipulangkan dalam 14 hari.", read_policy: "Baca polisi penuh",
  top: "Atas", heart: "Tengah", base: "Dasar", top_w: "15 minit pertama", heart_w: "1 hingga 3 jam", base_w: "Sampai habis hari", notes_title_1: "Nota", notes_title_2: "wangian",
  longevity: "Tahan lama", sillage: "Sebaran", lon: ["", "Sekejap", "Sederhana", "Lama", "Lama", "Sangat lama"] as unknown as string, sil: ["", "Dekat kulit", "Lembut", "Sederhana", "Kuat", "Sangat kuat"] as unknown as string,
  day: "Siang", night: "Malam", howto_1: "Sembur di nadi.", howto_2: "Jangan gosok.", play: "Main video", enlarge: "Besarkan gambar", click_enlarge: "Klik untuk besarkan", photo_n: (n) => `Gambar ${n}`,
  maybe: "Mungkin awak suka", maybe_k: "Bau yang dekat", recent_k: "Sejarah", gallery: "Galeri", photo_credit: "Gambar: Wikimedia Commons.", see_credits: "Lihat kredit",
  store_k: "Kedai fizikal", store_t: "Datang hidu sendiri", store_p: "Lebih 60 tester dari semua jenama yang kami jual. Staf kami boleh tolong pilih ikut citarasa dan bajet.",
  store_hours_1: "Setiap hari", store_hours_1v: "10 pagi – 10 malam", store_hours_2: "Cuti umum", store_hours_2v: "Buka seperti biasa",
  store_park: "Parkir di Jalan Telawi atau Bangsar Village. Stesen LRT Bangsar 10 minit naik teksi.", store_maps: "Buka Google Maps", store_demo: "Kedai ni rekaan untuk website demo. Alamat jalan sebenar, tapi tiada kedai Aruma di situ.", store_map_t: "Peta lokasi kedai Aruma",
  help_k: "Pusat bantuan", help_t: "Ada soalan?", help_p: "Kalau tak jumpa jawapan di bawah, mesej kami di WhatsApp 9 pagi hingga 9 malam setiap hari.",
  credits_k: "Kredit", credits_t: "Gambar dan video", credits_p: "Aruma ialah kedai rekaan untuk website demo, dan tiada kaitan dengan jenama yang dipaparkan. Nama jenama dan produk adalah tanda dagangan pemilik masing-masing. Gambar diambil dari Wikimedia Commons di bawah lesen bebas, dan video dari Mixkit.", credits_crop: "Sesetengah gambar telah dipotong untuk muat dalam bingkai 4:5.",
  nf_t: "Bau ni dah hilang.", nf_p: "Page yang awak cari tak wujud atau dah dipindahkan.", nf_all: "Semua wangian",
};

const DICT: Record<Lang, Dict> = { en: en as unknown as Dict, ms };
export type Key = keyof Dict;

export const useLang = create<{ lang: Lang; setLang: (l: Lang) => void }>()((set) => ({
  lang: "en",
  setLang: (lang) => {
    set({ lang });
    try { localStorage.setItem("aruma-lang", lang); } catch {}
    document.documentElement.lang = lang;
  },
}));

export function useT() {
  const lang = useLang((s) => s.lang);
  const d = DICT[lang];
  function t<K extends Key>(k: K, ...a: Dict[K] extends (...x: infer A) => string ? A : []): string {
    const v = d[k] as V;
    return typeof v === "function" ? (v as (...x: unknown[]) => string)(...a) : v;
  }
  const arr = (k: "lon" | "sil") => d[k] as unknown as string[];
  return { t, lang, arr };
}

// For server components: <T k="key" />
export function T({ k }: { k: Key }) {
  const { t } = useT();
  return <>{(t as (k: Key) => string)(k)}</>;
}

