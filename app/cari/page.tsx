import { Suspense } from "react";
import type { Metadata } from "next";
import Results from "./Results";
import { T } from "@/lib/i18n";

export const metadata: Metadata = { title: "Search" };

export default function Cari() {
  return (
    <div className="wrap page-pad">
      <Suspense fallback={<header className="pagehead small"><h1><T k="search" /></h1></header>}>
        <Results />
      </Suspense>
    </div>
  );
}
