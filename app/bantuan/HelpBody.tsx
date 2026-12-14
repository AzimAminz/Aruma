"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n";

const EN = [
  {
    id: "penghantaran", t: "Delivery",
    q: [
      ["How long does delivery take?", "1 to 3 working days in Peninsular Malaysia. 3 to 5 working days to Sabah, Sarawak and Labuan. Orders placed before 2pm ship the same day."],
      ["How much is delivery?", "RM8 for orders under RM150. Free from RM150. Express (Klang Valley, next day) is an extra RM15."],
      ["Can I track my parcel?", "Yes. We send the tracking number by email and WhatsApp as soon as the parcel leaves our warehouse."],
    ],
  },
  {
    id: "pemulangan", t: "Returns",
    q: [
      ["Can I return an item?", "Yes, within 14 days of receiving it, as long as the bottle is unopened and the wrapping is intact."],
      ["My bottle arrived broken.", "Take photos of the parcel and the bottle and send them to us within 48 hours. We'll replace it at no cost."],
      ["When will I get my refund?", "3 to 7 working days after we receive the returned item."],
    ],
  },
  {
    id: "original", t: "Authenticity",
    q: [
      ["How do I know it's authentic?", "All stock is bought directly from each brand's official distributor in Malaysia. Every box carries a batch code you can check."],
      ["Why are prices the same as department stores?", "We follow each brand's recommended retail price. Discounts only run during official promotions."],
    ],
  },
  {
    id: "soalan", t: "Other questions",
    q: [
      ["What's the difference between EDP and EDT?", "Eau de Parfum (EDP) is more concentrated and usually lasts 6 to 8 hours. Eau de Toilette (EDT) is lighter, around 3 to 5 hours."],
      ["Can I get samples?", "Every order comes with 3 free samples, chosen in your bag."],
      ["Do you gift wrap?", "Yes. Tick the gift wrap box in your bag (RM5)."],
    ],
  },
];

const MS = [
  {
    id: "penghantaran", t: "Penghantaran",
    q: [
      ["Berapa lama sampai?", "Semenanjung 1 hingga 3 hari bekerja. Sabah, Sarawak dan Labuan 3 hingga 5 hari bekerja. Pesanan sebelum 2 petang dihantar hari yang sama."],
      ["Berapa caj penghantaran?", "RM8 untuk pesanan bawah RM150. Percuma untuk RM150 ke atas. Ekspres (Lembah Klang, sampai esok) tambahan RM15."],
      ["Boleh jejak parcel?", "Boleh. Nombor tracking dihantar melalui emel dan WhatsApp sebaik parcel keluar dari gudang."],
    ],
  },
  {
    id: "pemulangan", t: "Pemulangan",
    q: [
      ["Boleh pulangkan barang?", "Boleh, dalam 14 hari selepas terima, selagi botol belum dibuka dan plastik masih elok."],
      ["Botol sampai pecah?", "Ambil gambar parcel dan botol, hantar kepada kami dalam 48 jam. Kami ganti baru tanpa caj."],
      ["Bila duit masuk balik?", "3 hingga 7 hari bekerja selepas kami terima barang yang dipulangkan."],
    ],
  },
  {
    id: "original", t: "Original atau tak?",
    q: [
      ["Macam mana nak tahu barang original?", "Semua stok dibeli terus dari pengedar rasmi jenama di Malaysia. Setiap kotak ada kod batch yang boleh disemak."],
      ["Kenapa harga sama macam department store?", "Kami ikut harga runcit yang disyorkan jenama. Diskaun hanya ada masa promosi rasmi."],
    ],
  },
  {
    id: "soalan", t: "Soalan lain",
    q: [
      ["EDP dengan EDT apa beza?", "Eau de Parfum (EDP) lebih pekat, biasanya tahan 6 hingga 8 jam. Eau de Toilette (EDT) lebih ringan, sekitar 3 hingga 5 jam."],
      ["Boleh minta sampel?", "Setiap pesanan boleh pilih 3 sampel percuma dalam bakul."],
      ["Ada balut hadiah?", "Ada. Tanda kotak balut hadiah dalam bakul (RM5)."],
    ],
  },
];

export default function HelpBody() {
  const { t, lang } = useT();
  const SECTIONS = lang === "en" ? EN : MS;
  return (
    <div className="wrap page-pad">
      <header className="pagehead">
        <small className="kicker">{t("help_k")}</small>
        <h1>{t("help_t")}</h1>
        <p>{t("help_p")}</p>
      </header>
      <div className="help">
        <nav className="help-nav" aria-label={t("help_k")}>
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`}>{s.t}</a>)}
          <Link href="/kedai">{t("nav_store")}</Link>
        </nav>
        <div>
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="help-sec">
              <h2>{s.t}</h2>
              {s.q.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
