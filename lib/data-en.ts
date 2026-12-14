// English copy for catalogue data. Malay lives in data.ts; English is the default language.
import type { Brand, Family, Product } from "./data";

type PEn = { line: string; about: string; season: string; notes: { top: string[]; heart: string[]; base: string[] } };

export const PRODUCTS_EN: Record<string, PEn> = {
  "chanel-coco-mademoiselle": {
    line: "Bright citrus first, then rose and patchouli as it settles.",
    about: "Coco Mademoiselle opens with sparkling orange, moves into rose and jasmine, and settles on patchouli and vetiver. Works for the office and for evenings out.",
    season: "All year", notes: { top: ["Orange", "Bergamot"], heart: ["Rose", "Jasmine"], base: ["Patchouli", "Vetiver", "White musk"] },
  },
  "chanel-no5": {
    line: "The classic rose and jasmine bouquet, since 1921.",
    about: "A floral bouquet built around May rose and jasmine, lifted by bright citrus. The Eau de Parfum is softer and rounder, with vanilla at its base.",
    season: "Cooler evenings, occasions", notes: { top: ["Aldehydes", "Neroli", "Bergamot"], heart: ["May rose", "Jasmine"], base: ["Vanilla", "Vetiver", "Sandalwood"] },
  },
  "dior-jadore": {
    line: "A luminous bouquet of white flowers.",
    about: "J'adore brings together ylang-ylang, Damask rose and jasmine in one soft floral bouquet. The amphora bottle with its gold neck is instantly recognisable.",
    season: "All year", notes: { top: ["Pear", "Bergamot"], heart: ["Ylang-ylang", "Damask rose", "Jasmine"], base: ["Musk", "Vanilla"] },
  },
  "ysl-black-opium": {
    line: "Black coffee and vanilla, sweet yet daring.",
    about: "Black Opium pairs coffee with white flowers and vanilla. The glittering black bottle is made for nights out.",
    season: "Rainy season, evenings", notes: { top: ["Pear", "Pink pepper", "Orange blossom"], heart: ["Coffee", "Jasmine"], base: ["Vanilla", "Patchouli", "Cedarwood"] },
  },
  "prada-paradoxe": {
    line: "Neroli and amber in a refillable triangle bottle.",
    about: "Paradoxe pairs neroli with warm amber and musk. The bottle takes the shape of the Prada triangle and can be refilled.",
    season: "All year", notes: { top: ["Pear", "Bergamot", "Mandarin"], heart: ["Neroli", "Jasmine"], base: ["Amber", "Musk", "Vanilla"] },
  },
  "narciso-for-her": {
    line: "Soft musk and rose, like your own skin.",
    about: "Musk is the heart of For Her, paired with rose and peach. Soft and close to the skin, easy to wear every day.",
    season: "All year", notes: { top: ["Rose", "Peach"], heart: ["Musk"], base: ["Patchouli", "Amber"] },
  },
  "davidoff-cool-water-woman": {
    line: "Fruit and water flowers, fresh for hot days.",
    about: "The women's Cool Water, with juicy fruit and lotus. Light and clean for warm weather.",
    season: "Hot weather", notes: { top: ["Quince", "Melon", "Pineapple"], heart: ["Lotus", "Jasmine", "Rose"], base: ["Sandalwood", "Vanilla", "Musk"] },
  },
  "dg-light-blue": {
    line: "Lemon and green apple, like a holiday by the sea.",
    about: "Light Blue opens with Sicilian lemon and green apple, then jasmine and bamboo. A safe choice for hot days.",
    season: "Hot weather", notes: { top: ["Sicilian lemon", "Apple", "Cedar"], heart: ["Bamboo", "Jasmine", "White rose"], base: ["Cedarwood", "Musk", "Amber"] },
  },
  "dior-fahrenheit": {
    line: "Violet leaf and leather, unique since 1988.",
    about: "Fahrenheit is known for its violet leaf and warm leather. The bottle fades from red to black.",
    season: "Rainy season", notes: { top: ["Lavender", "Mandarin", "Nutmeg"], heart: ["Violet leaf", "Sandalwood"], base: ["Leather", "Vetiver", "Musk"] },
  },
  "armani-acqua-di-gio": {
    line: "Citrus and sea breeze, fresh from morning to evening.",
    about: "Acqua di Giò pairs citrus with marine notes and woods. One of the best-selling men's fragrances, easy to wear every day.",
    season: "Hot weather", notes: { top: ["Lime", "Lemon", "Bergamot"], heart: ["Marine notes", "Jasmine", "Peach"], base: ["White musk", "Cedarwood", "Patchouli"] },
  },
  "rabanne-1-million": {
    line: "Sweet and spicy, in a gold ingot bottle.",
    about: "1 Million opens fresh with grapefruit and mint, then warms into cinnamon and leather. The bottle is shaped like a gold ingot.",
    season: "Evenings, occasions", notes: { top: ["Grapefruit", "Mint", "Blood mandarin"], heart: ["Rose", "Cinnamon"], base: ["Leather", "Amber", "Patchouli"] },
  },
  "jpg-le-male": {
    line: "Lavender and vanilla, clean like a fresh shower.",
    about: "Le Male pairs lavender and mint with soft vanilla. The torso-shaped bottle comes in an aluminium tin.",
    season: "All year", notes: { top: ["Lavender", "Mint", "Cardamom"], heart: ["Cinnamon", "Orange blossom"], base: ["Vanilla", "Tonka", "Sandalwood"] },
  },
  "hugo-man": {
    line: "Green apple and mint, relaxed for every day.",
    about: "Hugo Man is fresh with green apple and herbs, in a flask-shaped bottle. Easy to wear to work or class.",
    season: "All year", notes: { top: ["Green apple", "Mint", "Lavender"], heart: ["Sage", "Geranium"], base: ["Fir", "Cedarwood", "Patchouli"] },
  },
  "davidoff-cool-water-man": {
    line: "Fresh as sea water, a classic since 1988.",
    about: "Cool Water brings marine notes, lavender and mint. One of the first fresh fragrances to become a worldwide favourite.",
    season: "Hot weather", notes: { top: ["Marine notes", "Lavender", "Mint"], heart: ["Neroli", "Geranium", "Sandalwood"], base: ["Musk", "Cedarwood", "Amber"] },
  },
  "hermes-terre": {
    line: "Orange and vetiver, calm and woody.",
    about: "Terre d'Hermès pairs orange with vetiver and cedarwood. An earthy, grown-up woody scent.",
    season: "All year", notes: { top: ["Orange", "Grapefruit"], heart: ["Pepper", "Geranium"], base: ["Vetiver", "Cedarwood", "Benzoin"] },
  },
  "ck-one": {
    line: "Citrus and light florals, for anyone.",
    about: "CK One is a light unisex fragrance with citrus and soft flowers. An affordable first bottle for a new collection.",
    season: "Hot weather", notes: { top: ["Lemon", "Bergamot", "Pineapple"], heart: ["Jasmine", "Violet", "Rose"], base: ["Musk", "Cedarwood", "Sandalwood"] },
  },
};

export const BRANDS_EN: Record<string, { country: string; blurb: string }> = {
  chanel: { country: "France", blurb: "The Paris house behind N°5, launched in 1921 and still one of the most recognised perfumes in the world." },
  dior: { country: "France", blurb: "Dior fragrance began alongside the house's very first fashion collection in 1947." },
  ysl: { country: "France", blurb: "Bold, after-dark fragrances in bottles you know at a glance." },
  prada: { country: "Italy", blurb: "The Milan house pairing classic materials with modern perfumery." },
  armani: { country: "Italy", blurb: "Mediterranean freshness and clean lines, like the clothes." },
  hermes: { country: "France", blurb: "Quiet, woody fragrances created by Hermès' own in-house perfumers." },
  "narciso-rodriguez": { country: "United States", blurb: "Known for soft musks that melt into the skin." },
  "dolce-gabbana": { country: "Italy", blurb: "Bright and joyful, inspired by Sicilian summers." },
  rabanne: { country: "Spain", blurb: "Iconic bottles and scents that stay in the memory." },
  "jean-paul-gaultier": { country: "France", blurb: "Torso bottles in tins, ever since Le Male in 1995." },
  "hugo-boss": { country: "Germany", blurb: "Modern men's fragrances for work and weekends." },
  davidoff: { country: "Switzerland", blurb: "Cool Water since 1988, the easy fresh scent for every day." },
  "calvin-klein": { country: "United States", blurb: "CK One opened the era of unisex fragrance in 1994." },
};

export const FAMILIES_EN: Record<Family, string> = {
  floral: "Rose, jasmine, ylang-ylang. Soft and feminine.",
  fresh: "Citrus, marine, herbs. Light for hot weather.",
  woody: "Vetiver, cedar, sandalwood. Calm and grown-up.",
  amber: "Amber, spice, patchouli. Warm and lasting.",
  gourmand: "Vanilla, coffee, tonka. Sweet like dessert.",
};

export const CATEGORIES_EN: Record<string, { title: string; lead: string; short: string }> = {
  semua: { title: "All fragrances", lead: "The full collection, 100% authentic from official distributors.", short: "All" },
  wanita: { title: "For her", lead: "The florals, citrus and vanillas people ask for most.", short: "Her" },
  lelaki: { title: "For him", lead: "From fresh everyday scents to warm evening ones.", short: "Him" },
  unisex: { title: "Unisex", lead: "Fragrances for anyone.", short: "Unisex" },
  terlaris: { title: "Bestsellers", lead: "What Aruma customers buy most.", short: "Bestsellers" },
  sale: { title: "Year-end sale", lead: "Limited markdowns until 31 December.", short: "Sale" },
  baru: { title: "New arrivals", lead: "The newest bottles on our shelves.", short: "New" },
};
export const CATEGORIES_MS_SHORT: Record<string, string> = { semua: "Semua", wanita: "Wanita", lelaki: "Lelaki", unisex: "Unisex", terlaris: "Terlaris", sale: "Sale", baru: "Baru" };

export type Lang = "en" | "ms";
// Localised views of catalogue records.
export const pLine = (p: Product, l: Lang) => (l === "en" ? PRODUCTS_EN[p.slug]?.line ?? p.line : p.line);
export const pAbout = (p: Product, l: Lang) => (l === "en" ? PRODUCTS_EN[p.slug]?.about ?? p.about : p.about);
export const pSeason = (p: Product, l: Lang) => (l === "en" ? PRODUCTS_EN[p.slug]?.season ?? p.season : p.season);
export const pNotes = (p: Product, l: Lang) => (l === "en" ? PRODUCTS_EN[p.slug]?.notes ?? p.notes : p.notes);
export const bCountry = (b: Brand, l: Lang) => (l === "en" ? BRANDS_EN[b.slug]?.country ?? b.country : b.country);
export const bBlurb = (b: Brand, l: Lang) => (l === "en" ? BRANDS_EN[b.slug]?.blurb ?? b.blurb : b.blurb);
