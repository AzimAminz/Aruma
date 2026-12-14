import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import SearchOverlay from "@/components/SearchOverlay";
import Loader from "@/components/Loader";

const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["300", "400", "500"], style: ["normal", "italic"] });
const sans = Jost({ variable: "--font-sans", subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata: Metadata = {
  title: { default: "Aruma", template: "%s · Aruma" },
  description: "Authentic fragrances from the world's great houses. A demo website by azimaminz.com.",
};
export const viewport: Viewport = { themeColor: "#f4eee5" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Loader />
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
        </Providers>
      </body>
    </html>
  );
}
