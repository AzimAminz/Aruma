"use client";
import Link from "next/link";
import { useState } from "react";
import { PRODUCTS, rm } from "@/lib/data";
import { VOUCHERS, totals, useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { LineItem, SamplePicker, ShipBar } from "@/components/CartDrawer";
import Rail from "@/components/Rail";
import { ILock } from "@/components/Icons";
import { useT } from "@/lib/i18n";

export default function Bakul() {
  const mounted = useMounted();
  const { t: tr } = useT();
  const { lines, gift, setGift, voucher, setVoucher } = useShop();
  const t = totals(mounted ? lines : [], gift, voucher);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");

  const apply = () => {
    const c = code.trim().toUpperCase();
    if (VOUCHERS[c]) { setVoucher(c); setErr(""); setCode(""); }
    else setErr(tr("voucher_bad"));
  };

  return (
    <div className="wrap page-pad">
      <header className="pagehead small">
        <h1>{tr("bag")}</h1>
        {mounted && t.count > 0 && <p>{tr("items_n", t.count)}</p>}
      </header>

      {!mounted ? <div className="empty" /> : t.items.length === 0 ? (
        <div className="empty">
          <p>{tr("bag_empty")}</p>
          <Link href="/koleksi/terlaris" className="btn btn-dark">{tr("bag_empty_cta")}</Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div>
            <ShipBar sub={t.sub - t.off} />
            <div className="cart-lines">{t.items.map((it) => <LineItem key={it.slug + it.ml} it={it} />)}</div>
            <SamplePicker />
            <label className="check">
              <input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} />
              <span>{tr("gift_wrap")} (+RM5)</span>
            </label>
          </div>
          <aside className="summary">
            <h2>{tr("summary")}</h2>
            <div className="voucher">
              {voucher ? (
                <p>{tr("voucher_on", voucher, VOUCHERS[voucher])} <button className="link-under small" onClick={() => setVoucher(null)}>{tr("remove")}</button></p>
              ) : (
                <>
                  <div className="field-row">
                    <input value={code} onChange={(e) => setCode(e.target.value)} placeholder={tr("voucher_code")} aria-label={tr("voucher_code")} onKeyDown={(e) => e.key === "Enter" && apply()} />
                    <button className="btn btn-line" onClick={apply}>{tr("apply")}</button>
                  </div>
                  {err && <small className="err">{err}</small>}
                </>
              )}
            </div>
            <dl className="sum">
              <dt>{tr("subtotal")}</dt><dd>{rm(t.sub)}</dd>
              {t.off > 0 && <><dt>{tr("discount")}</dt><dd>−{rm(t.off)}</dd></>}
              <dt>{tr("delivery")}</dt><dd>{t.ship === 0 ? tr("free") : rm(t.ship)}</dd>
              {t.wrap > 0 && <><dt>{tr("gift")}</dt><dd>{rm(t.wrap)}</dd></>}
              <dt className="tot">{tr("total")}</dt><dd className="tot">{rm(t.total)}</dd>
            </dl>
            <Link href="/checkout" className="btn btn-dark wide"><ILock /> {tr("to_checkout")}</Link>
            <p className="pay-chips"><span>FPX</span><span>Visa</span><span>Mastercard</span><span>Touch &apos;n Go</span><span>Atome</span></p>
          </aside>
        </div>
      )}

      <Rail kicker={tr("also_k")} title={tr("also_added")} items={PRODUCTS.filter((p) => p.sale || p.tag === "TERLARIS").slice(0, 8)} />
    </div>
  );
}
