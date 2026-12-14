import type { Metadata } from "next";
import HelpBody from "./HelpBody";

export const metadata: Metadata = { title: "Help" };

export default function Bantuan() {
  return <HelpBody />;
}
