import Link from "next/link";
import { T } from "@/lib/i18n";

export default function NotFound() {
  return (
    <div className="wrap page-pad">
      <div className="ok">
        <small className="kicker">404</small>
        <h1><T k="nf_t" /></h1>
        <p><T k="nf_p" /></p>
        <div className="ok-cta">
          <Link href="/" className="btn btn-dark"><T k="home_crumb" /></Link>
          <Link href="/koleksi/semua" className="btn btn-line"><T k="nf_all" /></Link>
        </div>
      </div>
    </div>
  );
}
