// Catalogue for the Aruma demo shop.
// Prices are real Malaysian retail prices (see `source` on each size). Aruma itself is fictional.
// Notes are a short summary of each fragrance's published notes.

export type Gender = "wanita" | "lelaki" | "unisex";
export type Family = "floral" | "fresh" | "woody" | "amber" | "gourmand";

export type Size = { ml: number; price: number; source: string };

export type Product = {
  slug: string;
  brand: string; // brand slug
  name: string;
  type: "Eau de Parfum" | "Eau de Toilette";
  gender: Gender;
  family: Family;
  year: number;
  sizes: Size[];
  images: number; // public/img/produk/<slug>-<n>.webp
  notes: { top: string[]; heart: string[]; base: string[] };
  line: string; // one-line description, Malay
  about: string;
  longevity: number; // 1–5, rough guide
  sillage: number; // 1–5
  when: ("siang" | "malam")[];
  season: string;
  tag?: "BARU" | "TERLARIS";
  sale?: number; // Aruma's own promo, percent off
  rating: number;
  reviews: number;
  video?: string; // official YouTube video id
};

export type Brand = { slug: string; name: string; country: string; since: number; blurb: string };

export const BRANDS: Brand[] = [
  { slug: "chanel", name: "Chanel", country: "Perancis", since: 1910, blurb: "Rumah fesyen Paris yang melahirkan N°5 pada 1921, antara minyak wangi paling dikenali di dunia." },
  { slug: "dior", name: "Dior", country: "Perancis", since: 1947, blurb: "Wangian Dior bermula serentak dengan koleksi fesyen pertamanya pada 1947." },
  { slug: "ysl", name: "Yves Saint Laurent", country: "Perancis", since: 1961, blurb: "Wangian YSL berani dan malam, dengan botol yang mudah dikenal." },
  { slug: "prada", name: "Prada", country: "Itali", since: 1913, blurb: "Rumah Milan yang menggabungkan bahan klasik dengan teknologi wangian moden." },
  { slug: "armani", name: "Giorgio Armani", country: "Itali", since: 1975, blurb: "Kesegaran Mediterranean dan potongan yang bersih, macam pakaiannya." },
  { slug: "hermes", name: "Hermès", country: "Perancis", since: 1837, blurb: "Wangian yang tenang dan berkayu, dicipta oleh perfumer dalaman Hermès." },
  { slug: "narciso-rodriguez", name: "Narciso Rodriguez", country: "Amerika Syarikat", since: 2003, blurb: "Terkenal dengan musk yang lembut dan melekat pada kulit." },
  { slug: "dolce-gabbana", name: "Dolce & Gabbana", country: "Itali", since: 1985, blurb: "Cerah dan ceria, terinspirasi dari musim panas Sicily." },
  { slug: "rabanne", name: "Rabanne", country: "Sepanyol", since: 1966, blurb: "Botol berbentuk ikon dan bau yang mudah diingat." },
  { slug: "jean-paul-gaultier", name: "Jean Paul Gaultier", country: "Perancis", since: 1976, blurb: "Botol berbentuk badan dalam tin, sejak Le Male pada 1995." },
  { slug: "hugo-boss", name: "Hugo Boss", country: "Jerman", since: 1924, blurb: "Wangian lelaki moden untuk kerja dan hujung minggu." },
  { slug: "davidoff", name: "Davidoff", country: "Switzerland", since: 1906, blurb: "Cool Water sejak 1988, wangian segar yang mudah dipakai harian." },
  { slug: "calvin-klein", name: "Calvin Klein", country: "Amerika Syarikat", since: 1968, blurb: "CK One membuka zaman wangian unisex pada 1994." },
];

const SOGO = "SOGO Malaysia (sogo.com.my), Dis 2026";
const CHANEL = "chanel.com/my, Dis 2026";
const DIOR = "dior.com/en_my, Dis 2026";

export const PRODUCTS: Product[] = [
  {
    slug: "chanel-coco-mademoiselle", brand: "chanel", name: "Coco Mademoiselle", type: "Eau de Parfum",
    gender: "wanita", family: "amber", year: 2001, images: 2, tag: "TERLARIS",
    sizes: [{ ml: 35, price: 440, source: CHANEL }],
    notes: { top: ["Oren", "Bergamot"], heart: ["Mawar", "Melati"], base: ["Patchouli", "Vetiver", "Musk putih"] },
    line: "Segar sitrus di awal, mawar dan patchouli bila menetap.",
    about: "Coco Mademoiselle dibuka dengan oren yang cerah, kemudian mawar dan melati, dan menetap pada patchouli dan vetiver. Sesuai untuk pejabat dan majlis malam.",
    longevity: 4, sillage: 4, when: ["siang", "malam"], season: "Sepanjang tahun", rating: 4.8, reviews: 214,
  },
  {
    slug: "chanel-no5", brand: "chanel", name: "N°5", type: "Eau de Parfum",
    gender: "wanita", family: "floral", year: 1921, images: 4,
    sizes: [{ ml: 35, price: 450, source: CHANEL }],
    notes: { top: ["Aldehid", "Neroli", "Bergamot"], heart: ["Mawar Mei", "Melati"], base: ["Vanila", "Vetiver", "Cendana"] },
    line: "Bunga mawar dan melati yang klasik, sejak 1921.",
    about: "Gubahan bunga di sekitar mawar Mei dan melati, dibuka dengan nota sitrus yang cerah. Versi Eau de Parfum lebih lembut dan bulat dengan vanila di asasnya.",
    longevity: 5, sillage: 4, when: ["malam"], season: "Musim sejuk, majlis", rating: 4.7, reviews: 168,
  },
  {
    slug: "dior-jadore", brand: "dior", name: "J'adore", type: "Eau de Parfum",
    gender: "wanita", family: "floral", year: 1999, images: 1, tag: "TERLARIS",
    sizes: [{ ml: 30, price: 430, source: DIOR }],
    notes: { top: ["Pir", "Bergamot"], heart: ["Ylang-ylang", "Mawar Damsyik", "Melati"], base: ["Musk", "Vanila"] },
    line: "Sejambak bunga putih yang cerah dan feminin.",
    about: "J'adore menggabungkan ylang-ylang, mawar Damsyik dan melati dalam satu gubahan bunga yang lembut. Botol amphora dengan leher emas mudah dikenal.",
    longevity: 4, sillage: 3, when: ["siang", "malam"], season: "Sepanjang tahun", rating: 4.8, reviews: 301,
  },
  {
    slug: "ysl-black-opium", brand: "ysl", name: "Black Opium", type: "Eau de Parfum",
    gender: "wanita", family: "gourmand", year: 2014, images: 1, sale: 15,
    sizes: [{ ml: 90, price: 745, source: SOGO }],
    notes: { top: ["Pir", "Lada merah jambu", "Bunga oren"], heart: ["Kopi", "Melati"], base: ["Vanila", "Patchouli", "Kayu cedar"] },
    line: "Kopi hitam dan vanila, manis tapi berani.",
    about: "Black Opium memadankan kopi dengan bunga putih dan vanila. Botol hitam berkilat yang memang sesuai untuk keluar malam.",
    longevity: 5, sillage: 5, when: ["malam"], season: "Musim hujan, malam", rating: 4.7, reviews: 256,
  },
  {
    slug: "prada-paradoxe", brand: "prada", name: "Paradoxe", type: "Eau de Parfum",
    gender: "wanita", family: "amber", year: 2022, images: 2, tag: "BARU",
    sizes: [
      { ml: 30, price: 395, source: "SOGO Malaysia (blog pelancaran Prada Paradoxe)" },
      { ml: 50, price: 560, source: "SOGO Malaysia (blog pelancaran Prada Paradoxe)" },
      { ml: 90, price: 790, source: "SOGO Malaysia (blog pelancaran Prada Paradoxe)" },
    ],
    notes: { top: ["Pir", "Bergamot", "Mandarin"], heart: ["Neroli", "Melati"], base: ["Ambar", "Musk", "Vanila"] },
    line: "Neroli dan ambar dalam botol segitiga yang boleh diisi semula.",
    about: "Paradoxe menggabungkan neroli dengan ambar dan musk yang hangat. Botol berbentuk segitiga Prada boleh diisi semula.",
    longevity: 4, sillage: 3, when: ["siang", "malam"], season: "Sepanjang tahun", rating: 4.6, reviews: 92,
  },
  {
    slug: "narciso-for-her", brand: "narciso-rodriguez", name: "For Her", type: "Eau de Parfum",
    gender: "wanita", family: "floral", year: 2006, images: 1,
    sizes: [{ ml: 50, price: 280, source: SOGO }],
    notes: { top: ["Mawar", "Pic"], heart: ["Musk"], base: ["Patchouli", "Ambar"] },
    line: "Musk dan mawar yang lembut, macam bau kulit sendiri.",
    about: "Inti For Her ialah musk, dipadankan dengan mawar dan pic. Lembut dan dekat dengan kulit, sesuai dipakai setiap hari.",
    longevity: 4, sillage: 2, when: ["siang"], season: "Sepanjang tahun", rating: 4.6, reviews: 120,
  },
  {
    slug: "davidoff-cool-water-woman", brand: "davidoff", name: "Cool Water Woman", type: "Eau de Toilette",
    gender: "wanita", family: "fresh", year: 1996, images: 1, sale: 20,
    sizes: [{ ml: 50, price: 157, source: SOGO }],
    notes: { top: ["Quince", "Tembikai", "Nanas"], heart: ["Teratai", "Melati", "Mawar"], base: ["Cendana", "Vanila", "Musk"] },
    line: "Buah dan bunga air, segar untuk cuaca panas.",
    about: "Versi wanita Cool Water dengan buah-buahan dan bunga teratai. Ringan dan bersih untuk hari panas.",
    longevity: 3, sillage: 3, when: ["siang"], season: "Cuaca panas", rating: 4.4, reviews: 88,
  },
  {
    slug: "dg-light-blue", brand: "dolce-gabbana", name: "Light Blue", type: "Eau de Toilette",
    gender: "wanita", family: "fresh", year: 2001, images: 1, tag: "TERLARIS",
    sizes: [{ ml: 100, price: 355, source: SOGO }],
    notes: { top: ["Lemon Sicily", "Epal", "Cedar"], heart: ["Buluh", "Melati", "Mawar putih"], base: ["Kayu cedar", "Musk", "Ambar"] },
    line: "Lemon dan epal hijau, macam cuti di tepi laut.",
    about: "Light Blue dibuka dengan lemon Sicily dan epal hijau, kemudian melati dan buluh. Pilihan selamat untuk hari panas.",
    longevity: 3, sillage: 3, when: ["siang"], season: "Cuaca panas", rating: 4.6, reviews: 240,
  },
  {
    slug: "dior-fahrenheit", brand: "dior", name: "Fahrenheit", type: "Eau de Toilette",
    gender: "lelaki", family: "woody", year: 1988, images: 1,
    sizes: [{ ml: 50, price: 435, source: DIOR }],
    notes: { top: ["Lavender", "Mandarin", "Pala"], heart: ["Daun violet", "Cendana"], base: ["Kulit", "Vetiver", "Musk"] },
    line: "Daun violet dan kulit, unik sejak 1988.",
    about: "Fahrenheit terkenal dengan daun violet dan nota kulit yang hangat. Botol bergradasi merah ke hitam.",
    longevity: 5, sillage: 4, when: ["malam"], season: "Musim hujan", rating: 4.5, reviews: 77,
  },
  {
    slug: "armani-acqua-di-gio", brand: "armani", name: "Acqua di Giò", type: "Eau de Toilette",
    gender: "lelaki", family: "fresh", year: 1996, images: 3, tag: "TERLARIS",
    sizes: [{ ml: 50, price: 330, source: SOGO }],
    notes: { top: ["Limau nipis", "Lemon", "Bergamot"], heart: ["Nota laut", "Melati", "Pic"], base: ["Musk putih", "Kayu cedar", "Patchouli"] },
    line: "Sitrus dan angin laut, segar dari pagi sampai petang.",
    about: "Acqua di Giò memadankan sitrus dengan nota laut dan kayu. Antara wangian lelaki paling laris dan mudah dipakai harian.",
    longevity: 3, sillage: 3, when: ["siang"], season: "Cuaca panas", rating: 4.7, reviews: 389,
  },
  {
    slug: "rabanne-1-million", brand: "rabanne", name: "1 Million", type: "Eau de Toilette",
    gender: "lelaki", family: "amber", year: 2008, images: 4, sale: 15,
    sizes: [{ ml: 50, price: 222, source: SOGO }],
    notes: { top: ["Limau gedang", "Pudina", "Mandarin darah"], heart: ["Mawar", "Kayu manis"], base: ["Kulit", "Ambar", "Patchouli"] },
    line: "Manis dan berempah dalam botol jongkong emas.",
    about: "1 Million dibuka segar dengan limau gedang dan pudina, kemudian kayu manis dan kulit yang hangat. Botol berbentuk jongkong emas.",
    longevity: 4, sillage: 5, when: ["malam"], season: "Malam, majlis", rating: 4.5, reviews: 210,
  },
  {
    slug: "jpg-le-male", brand: "jean-paul-gaultier", name: "Le Male", type: "Eau de Toilette",
    gender: "lelaki", family: "amber", year: 1995, images: 1,
    sizes: [{ ml: 75, price: 222, source: SOGO }],
    notes: { top: ["Lavender", "Pudina", "Buah pelaga"], heart: ["Kayu manis", "Bunga oren"], base: ["Vanila", "Tonka", "Cendana"] },
    line: "Lavender dan vanila, bersih macam baru lepas mandi.",
    about: "Le Male menggabungkan lavender dan pudina dengan vanila yang lembut. Botol berbentuk badan dalam tin aluminium.",
    longevity: 4, sillage: 4, when: ["siang", "malam"], season: "Sepanjang tahun", rating: 4.6, reviews: 175,
  },
  {
    slug: "hugo-man", brand: "hugo-boss", name: "Hugo Man", type: "Eau de Toilette",
    gender: "lelaki", family: "fresh", year: 1995, images: 2,
    sizes: [{ ml: 125, price: 207, source: SOGO }],
    notes: { top: ["Epal hijau", "Pudina", "Lavender"], heart: ["Sage", "Geranium"], base: ["Fir", "Kayu cedar", "Patchouli"] },
    line: "Epal hijau dan pudina, santai untuk hari biasa.",
    about: "Hugo Man segar dengan epal hijau dan herba, dalam botol berbentuk kelalang. Senang dipakai ke kerja atau kelas.",
    longevity: 3, sillage: 3, when: ["siang"], season: "Sepanjang tahun", rating: 4.3, reviews: 64,
  },
  {
    slug: "davidoff-cool-water-man", brand: "davidoff", name: "Cool Water", type: "Eau de Toilette",
    gender: "lelaki", family: "fresh", year: 1988, images: 1,
    sizes: [{ ml: 125, price: 191, source: SOGO }],
    notes: { top: ["Nota laut", "Lavender", "Pudina"], heart: ["Neroli", "Geranium", "Cendana"], base: ["Musk", "Kayu cedar", "Ambar"] },
    line: "Segar macam air laut, klasik sejak 1988.",
    about: "Cool Water membawa nota laut, lavender dan pudina. Antara wangian segar pertama yang popular di dunia.",
    longevity: 3, sillage: 3, when: ["siang"], season: "Cuaca panas", rating: 4.4, reviews: 156,
  },
  {
    slug: "hermes-terre", brand: "hermes", name: "Terre d'Hermès", type: "Eau de Toilette",
    gender: "lelaki", family: "woody", year: 2006, images: 1,
    sizes: [{ ml: 30, price: 280, source: "Strawberrynet Malaysia (harga RRP), Dis 2026" }],
    notes: { top: ["Oren", "Limau gedang"], heart: ["Lada", "Geranium"], base: ["Vetiver", "Kayu cedar", "Benzoin"] },
    line: "Oren dan vetiver, tenang dan berkayu.",
    about: "Terre d'Hermès menggabungkan oren dengan vetiver dan kayu cedar. Bau tanah dan kayu yang matang.",
    longevity: 4, sillage: 3, when: ["siang", "malam"], season: "Sepanjang tahun", rating: 4.8, reviews: 98,
  },
  {
    slug: "ck-one", brand: "calvin-klein", name: "CK One", type: "Eau de Toilette",
    gender: "unisex", family: "fresh", year: 1994, images: 2,
    sizes: [{ ml: 50, price: 146, source: SOGO }],
    notes: { top: ["Lemon", "Bergamot", "Nanas"], heart: ["Melati", "Violet", "Mawar"], base: ["Musk", "Kayu cedar", "Cendana"] },
    line: "Sitrus dan bunga ringan, boleh pakai lelaki atau perempuan.",
    about: "CK One wangian unisex yang ringan, dengan sitrus dan bunga lembut. Pilihan murah untuk mula kumpul minyak wangi.",
    longevity: 2, sillage: 2, when: ["siang"], season: "Cuaca panas", rating: 4.3, reviews: 142,
  },
];

export const FAMILIES: { slug: Family; name: string; desc: string; color: string; examples: string }[] = [
  { slug: "floral", name: "Floral", desc: "Mawar, melati, ylang-ylang. Lembut dan feminin.", color: "#ead8d2", examples: "Mawar · Melati" },
  { slug: "fresh", name: "Fresh", desc: "Sitrus, nota laut, herba. Ringan untuk cuaca panas.", color: "#dfe6df", examples: "Lemon · Laut" },
  { slug: "woody", name: "Woody", desc: "Vetiver, cedar, cendana. Tenang dan matang.", color: "#e2d6c4", examples: "Vetiver · Cedar" },
  { slug: "amber", name: "Amber", desc: "Ambar, rempah, patchouli. Hangat dan melekat.", color: "#ecd6b8", examples: "Ambar · Rempah" },
  { slug: "gourmand", name: "Gourmand", desc: "Vanila, kopi, tonka. Manis macam pencuci mulut.", color: "#e6d2c6", examples: "Vanila · Kopi" },
];

export const brandOf = (p: Product) => BRANDS.find((b) => b.slug === p.brand)!;
export const productBySlug = (s: string) => PRODUCTS.find((p) => p.slug === s);
export const priceOf = (s: Size, p: Product) => (p.sale ? Math.round(s.price * (100 - p.sale)) / 100 : s.price);
export const img = (p: Product, n = 1, small = false) => `/img/produk/${p.slug}-${n}${small ? "-600" : ""}.webp`;
export const rm = (v: number) => "RM" + (Number.isInteger(v) ? v.toLocaleString("en-MY") : v.toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 }));

export const CATEGORIES: Record<string, { title: string; lead: string; filter: (p: Product) => boolean }> = {
  semua: { title: "Semua minyak wangi", lead: "Koleksi penuh, 100% original dari pengedar sah.", filter: () => true },
  wanita: { title: "Untuk wanita", lead: "Bunga, sitrus dan vanila yang paling dicari.", filter: (p) => p.gender === "wanita" },
  lelaki: { title: "Untuk lelaki", lead: "Dari segar harian sampai hangat untuk malam.", filter: (p) => p.gender === "lelaki" },
  unisex: { title: "Unisex", lead: "Wangian yang sesuai untuk sesiapa sahaja.", filter: (p) => p.gender === "unisex" },
  terlaris: { title: "Terlaris", lead: "Yang paling banyak dibeli pelanggan Aruma.", filter: (p) => p.tag === "TERLARIS" || p.reviews > 200 },
  sale: { title: "Jualan hujung tahun", lead: "Potongan harga terhad sehingga 31 Disember.", filter: (p) => !!p.sale },
  baru: { title: "Baru sampai", lead: "Wangian terbaru di rak Aruma.", filter: (p) => p.tag === "BARU" || p.year >= 2014 },
};
