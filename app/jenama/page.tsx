import type { Metadata } from "next";
import { BrandIndex } from "@/components/Loc";

export const metadata: Metadata = { title: "Brands A–Z" };

export default function Brands() {
  return (
    <div className="wrap pagetop">
      <BrandIndex />
    </div>
  );
}
