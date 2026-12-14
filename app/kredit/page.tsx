import type { Metadata } from "next";
import credits from "@/lib/credits.json";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "Photo and video credits" };

type C = { file: string; title: string; artist: string; license: string; page: string };

export default function Kredit() {
  const list = credits as C[];
  return (
    <div className="wrap page-pad">
      <header className="pagehead">
        <small className="kicker"><T k="credits_k" /></small>
        <h1><T k="credits_t" /></h1>
        <p><T k="credits_p" /></p>
      </header>
      <div className="credits">
        {list.map((c) => (
          <div key={c.file} className="credit">
            <img src={c.file} alt="" loading="lazy" />
            <div>
              <a href={c.page} target="_blank" rel="noreferrer">{c.title}</a>
              <small>{c.artist}</small>
              <small>{c.license}</small>
            </div>
          </div>
        ))}
      </div>
      <p className="muted small"><T k="credits_crop" /></p>
    </div>
  );
}
