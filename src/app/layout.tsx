import type { Metadata, Viewport } from "next";
import { Anek_Tamil, Baloo_Thambi_2 } from "next/font/google";
import { BRAND } from "@/lib/brand";
import "./globals.css";

// One family for English, Tamil and numbers, so mixed sentences look even.
const anek = Anek_Tamil({ subsets: ["latin", "tamil"], variable: "--font-anek" });
// Round letters for the cartoon teacher in the chat, also for both languages.
const baloo = Baloo_Thambi_2({ subsets: ["latin", "tamil"], variable: "--font-toon", preload: false });

export const metadata: Metadata = { title: { default: BRAND, template: `%s · ${BRAND}` }, description: "Your school book, with a teacher beside every page." };
export const viewport: Viewport = { themeColor: "#1b2a5c", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${anek.variable} ${baloo.variable}`}><body>{children}</body></html>;
}
