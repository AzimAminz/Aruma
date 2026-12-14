# Plan: Website kedai minyak wangi (showcase e-commerce penuh)

Kedai rekaan **Aruma** yang jual minyak wangi pelbagai jenama, macam SASA. Pelawat boleh rasa pengalaman kedai online sebenar dari mula sampai habis: cari, tapis, tengok produk, masuk bakul, checkout. Bayaran tak berlaku (demo).

Keputusan (14 Dis 2026):
- Nama kedai: **Aruma**
- Gaya: **Editorial lembut**. Krim/beige, fon serif besar, gambar besar, ruang lapang macam majalah fesyen.
- Gambar: **jenama sebenar + Wikimedia Commons** (lihat bahagian 5)

Rujukan:
- **Poplook** (poplook.com/my): bar promo dan countdown sale, tag atas kad (PREMIUM, EXTRA 20% OFF), harga potong, saiz bawah gambar, poin "Free shipping / 14-day returns / Secure checkout" di page produk, "Complete the look", "You may also like", footer penuh (FPX, e-wallet, rewards, PDPA).
- **Pestle & Mortar** (pestlemortarclothing.com): blok kempen besar (banner + 4 produk + "View All"), mega menu dengan gambar, gambar produk 4–6 keping dengan skrin penuh, accordion Details / Care / Returns, cart drawer, newsletter "Inner-Circle", kenyataan jenama sebelum footer.

## 1. Stack

- **Next.js** (App Router, TypeScript), dieksport sebagai static site (`output: 'export'`) supaya boleh hos percuma di Vercel atau Netlify.
- **GSAP** + ScrollTrigger + `@gsap/react` (`useGSAP`) untuk animasi.
- **Lenis** (`lenis/react`) untuk smooth scroll, disegerakkan dengan ScrollTrigger.
- **Zustand** + localStorage untuk bakul, wishlist dan "baru dilihat".
- Data produk dalam fail JSON (tiada backend). Semua page produk dijana awal dengan `generateStaticParams`.
- CSS Modules atau Tailwind (tak payah library UI, supaya rupa tak nampak template).
- Lokasi: `03_Content/2026-12/landing-page/minyak-wangi/`

## 2. Page dan susunan

### Header (semua page)
- Bar promo bergerak: "Penghantaran percuma RM150 ke atas", "3 sampel percuma setiap pesanan", "Tukar dalam 14 hari kalau belum buka".
- Logo, mega menu: Wanita, Lelaki, Unisex, Jenama A–Z (grid logo), Set Hadiah, Sale. Setiap menu ada gambar kempen di sebelah.
- Carian: overlay penuh skrin, cadangan semasa menaip (jenama, produk, bau), "carian popular".
- Ikon akaun, wishlist (dengan bilangan), bakul (dengan bilangan, buka drawer).

### 1) Utama `/`
1. Hero video penuh skrin (kempen jenama), tajuk naik baris demi baris, dua butang.
2. Barisan logo jenama bergerak (marquee).
3. Beli ikut keluarga bau: Floral, Woody, Fresh, Amber, Gourmand. Skrol mendatar yang dipin.
4. Terlaris minggu ini: rail produk dengan tab Wanita / Lelaki / Unisex.
5. Blok kempen jenama gaya Pestle & Mortar (2–3 blok): banner atau video, cerita pendek, 4 produk, "Tengok semua".
6. Set hadiah musim cuti, dengan kiraan masa promo gaya Poplook.
7. Kuiz "Cari bau awak" (4 soalan, keluar 3 cadangan).
8. Ulasan pelanggan dan penilaian purata.
9. Kenapa beli dengan kami: 100% original, sampel percuma, penghantaran 1–3 hari, bayar FPX / kad / e-wallet.
10. Kedai fizikal (gambar dan pautan ke page kedai).
11. Newsletter, kenyataan jenama, footer.

### 2) Senarai produk `/koleksi/[kategori]` dan `/jenama/[jenama]`
- Breadcrumb, tajuk, bilangan produk ("48 produk").
- Penapis (sidebar di desktop, panel bawah di telefon): jenama, jantina, keluarga bau, kepekatan (EDT / EDP / Parfum), saiz (ml), julat harga, ada stok.
- Susun: Popular, Terbaru, Harga rendah ke tinggi, Harga tinggi ke rendah.
- Chip penapis aktif dengan butang buang.
- Kad produk:
  - Gambar kedua bila hover.
  - Tag (BARU, TERLARIS, -20%).
  - Ikon wishlist dan jenama di atas nama.
  - Harga asal dipotong dan harga sale.
  - Bintang dan bilangan ulasan.
  - Butang "Tambah cepat" dengan pilihan ml.
- "Muat lagi" di bawah.
- Page jenama ada banner, cerita jenama, kemudian senarai produk.

### 3) Produk `/produk/[slug]`
- Kiri: galeri 4–6 gambar, ditambah satu slot video (iklan jenama). Desktop grid dengan zoom, telefon swipe dengan titik. Tekan untuk skrin penuh.
- Kanan (melekat masa skrol):
  - Jenama, nama, kepekatan, bintang.
  - Pilih saiz (30 / 50 / 100 ml) dan harga berubah ikut saiz.
  - Kuantiti.
  - Butang "Tambah ke bakul" dan "Beli sekarang", dan ikon wishlist.
  - Poin: original, sampel percuma, penghantaran percuma RM150+.
  - Anggaran tiba ("Sampai 16–18 Dis").
- Piramid bau: Atas / Tengah / Asas dengan ikon bahan, naik satu lapis demi satu lapis masa skrol.
- Meter tahan lama dan sebaran (sillage). Sesuai untuk musim dan masa (siang / malam).
- Accordion:
  - Penerangan
  - Cara guna
  - Bahan
  - Penghantaran dan pemulangan (yang dah dibuka tak boleh pulang)
  - Jaminan original
- Ulasan: purata, pecahan 5 hingga 1 bintang, senarai ulasan dengan tapis.
- Lapiskan dengan (losyen dan shower gel siri yang sama), Mungkin awak suka, Baru dilihat.
- Telefon: bar tempah melekat di bawah.

### 4) Bakul
- Drawer dari kanan selepas tambah:
  - Bar kemajuan penghantaran percuma ("RM32 lagi untuk penghantaran percuma").
  - Pilih 3 sampel percuma.
  - Bungkus hadiah (+RM5) dan kod baucar (kod demo: `WANGI10`).
- Page `/bakul` penuh untuk ubah kuantiti dan buang item.

### 5) Checkout `/checkout` (demo)
- Tiga langkah: Alamat, Penghantaran (Standard / Ekspres), Bayaran (FPX, kad, e-wallet, semuanya mock).
- Ringkasan pesanan melekat di sebelah.
- Page berjaya dengan nombor pesanan rekaan dan animasi kotak dibungkus.
- Notis kecil sepanjang page: "Ini website demo. Tiada bayaran sebenar."

### 6) Page lain
- Wishlist
- Hasil carian
- Log masuk / daftar (mock)
- Akaun dengan pesanan demo
- Kedai fizikal dengan peta
- FAQ
- Penghantaran, Pemulangan, Jaminan Original
- 404

### Footer
- Pautan beli, bantuan dan syarikat.
- Media sosial dan logo bayaran (FPX, Visa, Mastercard, e-wallet).
- Kredit: "Direka dan dibina oleh Azim, azimaminz.com".

## 3. Animasi (GSAP + Lenis)

| Tempat | Animasi |
|---|---|
| Masuk website | Loader: botol diisi ikut peratus, kemudian tirai naik |
| Hero | Video terbuka dari bentuk botol (clip-path), tajuk naik huruf demi huruf, video bergerak perlahan masa skrol (parallax) |
| Logo jenama | Marquee laju bila skrol laju (ikut halaju Lenis) |
| Keluarga bau | Section dipin, kad bergerak mendatar, warna latar berubah ikut bau |
| Kad produk | Gambar kedua masuk bila hover, kad condong sedikit ikut cursor |
| Tambah ke bakul | Gambar botol "terbang" ke ikon bakul (FLIP), bilangan bakul melantun |
| Drawer bakul | Masuk dari kanan, item masuk satu-satu |
| Page produk | Piramid bau naik lapis demi lapis, meter terisi, bahan terapung perlahan |
| Tukar page | Tirai warna dengan logo (template.tsx) |
| Semua section | Tajuk dan kad naik masa skrol (ScrollTrigger.batch) |

Semua animasi ikut `prefers-reduced-motion`. Video tak autoplay kalau data saver dihidupkan.

## 4. Data

- 8–10 jenama, 30–40 produk, setiap satu ada 2–3 saiz.
- Harga mesti ikut harga sebenar di Malaysia (rujuk laman rasmi jenama atau kedai sah di Malaysia), dan dicatat sumbernya.
- Nota bau (atas / tengah / asas) ikut maklumat rasmi jenama.
- Ulasan ditulis sebagai contoh demo, tidak diletak nama orang sebenar.

## 5. Gambar dan video (dipilih: jenama sebenar + Commons)

- Produk guna nama jenama sebenar dan harga sebenar di Malaysia (dengan sumber).
- Gambar botol hanya dari Wikimedia Commons yang lesennya bebas (CC0, CC BY, CC BY-SA). Kredit penuh dicatat dalam `credits.json` dan dipaparkan di page Kredit. Tiada gambar diambil terus dari laman rasmi jenama.
- Senarai produk dipilih ikut gambar yang ada di Commons. Kalau produk tiada gambar elok, ia tak dimasukkan.
- Gambar suasana (bunga, bahan, latar kempen) guna CC0.
- Iklan rasmi jenama dimasukkan melalui embed YouTube rasmi di page produk dan blok kempen. Video dimuat bila ditekan (gambar muka dulu) supaya page laju.
- Hero autoplay guna video stok bebas (semburan minyak wangi, bunga, cahaya) yang dihos sendiri.
- Footer ada notis: "Website demo. Aruma bukan kedai sebenar dan tiada kaitan dengan jenama yang dipaparkan."

## 6. Fasa kerja

1. Setup Next.js, Lenis, GSAP, struktur folder, token warna dan fon.
2. Data: senarai jenama dan produk, harga, nota bau, gambar dan video (ikut keputusan bahagian 5).
3. Header, mega menu, carian, footer, tirai tukar page.
4. Page utama.
5. Senarai produk dan page jenama (penapis, susun, kad).
6. Page produk.
7. Bakul (drawer dan page), wishlist, checkout demo, page berjaya.
8. Page lain (FAQ, kedai, akaun, 404).
9. Animasi penuh dan pengecekan prestasi (Lighthouse, telefon).
10. Screenshot desktop dan telefon, betulkan isu, rakam video desktop + iPhone untuk Threads.
