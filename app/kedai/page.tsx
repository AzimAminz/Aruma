import type { Metadata } from "next";
import Link from "next/link";
import { IPin } from "@/components/Icons";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "Our store, Bangsar" };

const HOURS = [["store_hours_1", "store_hours_1v"], ["store_hours_2", "store_hours_2v"]] as const;

export default function Kedai() {
  return (
    <div className="wrap page-pad">
      <header className="pagehead">
        <small className="kicker"><T k="store_k" /></small>
        <h1><T k="store_t" /></h1>
        <p><T k="store_p" /></p>
      </header>
      <div className="store">
        <div className="store-map">
          <iframe
            title="Aruma store map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=101.6655%2C3.1285%2C101.6765%2C3.1355&layer=mapnik&marker=3.1320%2C101.6710"
            loading="lazy"
          />
        </div>
        <div className="store-info">
          <h2>Aruma Bangsar</h2>
          <p><IPin /> Jalan Telawi 3, Bangsar Baru, 59100 Kuala Lumpur</p>
          <dl className="hours">{HOURS.map(([d, h]) => <div key={d}><dt><T k={d} /></dt><dd><T k={h} /></dd></div>)}</dl>
          <p className="muted"><T k="store_park" /></p>
          <div className="ok-cta">
            <a className="btn btn-dark" href="https://www.google.com/maps/search/?api=1&query=Jalan+Telawi+3+Bangsar+Baru" target="_blank" rel="noreferrer"><T k="store_maps" /></a>
            <a className="btn btn-line" href="https://waze.com/ul?q=Jalan%20Telawi%203%20Bangsar&navigate=yes" target="_blank" rel="noreferrer">Waze</a>
          </div>
          <p className="demo-box"><T k="store_demo" /></p>
          <Link href="/bantuan" className="link-under"><T k="ft_faq" /></Link>
        </div>
      </div>
    </div>
  );
}
