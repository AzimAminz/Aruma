"use client";
import Link from "next/link";
import { useState } from "react";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { useT } from "@/lib/i18n";

export default function Akaun() {
  const mounted = useMounted();
  const { wish, recent, lines } = useShop();
  const [mode, setMode] = useState<"masuk" | "daftar">("masuk");
  const [sent, setSent] = useState(false);
  const { t } = useT();

  return (
    <div className="wrap page-pad">
      <div className="auth">
        <div className="auth-card">
          <div className="tabs" role="tablist">
            <button role="tab" aria-selected={mode === "masuk"} onClick={() => { setMode("masuk"); setSent(false); }}>{t("signin")}</button>
            <button role="tab" aria-selected={mode === "daftar"} onClick={() => { setMode("daftar"); setSent(false); }}>{t("register")}</button>
          </div>
          {sent ? (
            <p className="demo-box">{t("acc_demo")}</p>
          ) : (
            <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              {mode === "daftar" && <label className="span2">{t("name")}<input required autoComplete="name" /></label>}
              <label className="span2">{t("f_email")}<input type="email" required autoComplete="email" /></label>
              <label className="span2">{t("password")}<input type="password" required minLength={6} autoComplete={mode === "masuk" ? "current-password" : "new-password"} /></label>
              <button className="btn btn-dark span2">{mode === "masuk" ? t("signin") : t("create_acc")}</button>
              {mode === "daftar" && <p className="span2 muted small">{t("club_perk")}</p>}
            </form>
          )}
        </div>
        <div className="auth-side">
          <h2>{t("in_browser")}</h2>
          <ul className="auth-list">
            <li><Link href="/wishlist">{t("wishlist")}</Link><span>{mounted ? wish.length : 0}</span></li>
            <li><Link href="/bakul">{t("bag")}</Link><span>{mounted ? lines.reduce((n, l) => n + l.qty, 0) : 0}</span></li>
            <li><span>{t("recent")}</span><span>{mounted ? recent.length : 0}</span></li>
          </ul>
          <Link href="/bantuan" className="link-under">{t("need_help")}</Link>
        </div>
      </div>
    </div>
  );
}
