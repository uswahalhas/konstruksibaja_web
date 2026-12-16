import type { Metadata } from "next";
import { Roboto, Archivo, Roboto_Condensed, Lato } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { getSettings } from "@/lib/settings";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });
const archivo = Archivo({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-judul" });
const kondensed = Roboto_Condensed({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--font-kondensed" });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-lato" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "PT Agung Rahayu Indosteel", template: "%s - PT Agung Rahayu Indosteel" },
  description: "Kontraktor Konstruksi Baja Industri & Komersial Terpercaya.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html
      lang="id"
      className={`scroll-smooth ${roboto.className} ${archivo.variable} ${kondensed.variable} ${lato.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen bg-white text-slate-800 antialiased">
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <WhatsAppFloat settings={settings} />
      </body>
    </html>
  );
}