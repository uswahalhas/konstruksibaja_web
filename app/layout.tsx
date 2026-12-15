import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { getSettings } from "@/lib/settings";

const roboto = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "PT Agung Rahayu Indosteel", template: "%s - PT Agung Rahayu Indosteel" },
  description: "Kontraktor Konstruksi Baja Industri & Komersial Terpercaya.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="id" className={roboto.className}>
      <body className="min-h-screen bg-white text-slate-800 antialiased">
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <WhatsAppFloat settings={settings} />
      </body>
    </html>
  );
}