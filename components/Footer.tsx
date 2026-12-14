"use client";
import { IArrow } from "./Icons";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Header";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const { t } = useT();
  const [done, setDone] = useState(false);
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-news">
          <div>
            <h3 className="serif">{t("ft_club")}</h3>
            <p>{t("ft_club_p")}</p>
          </div>
          {done ? (
            <p className="ft-ok">{t("ft_thanks")}</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <input type="email" required placeholder={t("ft_email")} aria-label={t("f_email")} />
              <button className="ft-sub">{t("ft_subscribe")} <IArrow /></button>
            </form>
          )}
        </div>
        <div className="ft-cols">
          <div className="ft-brand">
            <Logo light />
          </div>
          <div>
            <h4>{t("ft_shop")}</h4>
            <Link href="/koleksi/wanita">{t("nav_women")}</Link><Link href="/koleksi/lelaki">{t("nav_men")}</Link><Link href="/koleksi/unisex">{t("nav_unisex")}</Link>
            <Link href="/jenama">{t("mega_allbrands")}</Link><Link href="/koleksi/sale">{t("nav_sale")}</Link>
          </div>
          <div>
            <h4>{t("ft_help")}</h4>
            <Link href="/bantuan#penghantaran">{t("ft_delivery")}</Link><Link href="/bantuan#pemulangan">{t("ft_returns")}</Link>
            <Link href="/bantuan#original">{t("ft_authentic")}</Link><Link href="/bantuan#soalan">{t("ft_faq")}</Link><Link href="/akaun">{t("ft_track")}</Link>
          </div>
          <div>
            <h4>Aruma</h4>
            <Link href="/kedai">{t("ft_store")}</Link><Link href="/kredit">{t("ft_credits")}</Link>
            <a href="https://www.threads.net/@zymmin_" target="_blank" rel="noreferrer">Threads</a>
            <a href="https://www.tiktok.com/@zymmin_" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
        <div className="ft-legal">
          <p>{t("ft_legal")}</p>
          <p>{t("ft_by")} <a href="https://azimaminz.com" target="_blank" rel="noreferrer">azimaminz.com</a></p>
        </div>
      </div>
    </footer>
  );
}
