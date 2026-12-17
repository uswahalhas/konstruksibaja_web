import NextTopLoader from "nextjs-toploader";
import TabLoader from "@/components/layout/TabLoader";
import type { Metadata } from "next";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/600.css";
import "@fontsource/archivo/700.css";
import "@fontsource/roboto-condensed/400.css";
import "@fontsource/roboto-condensed/600.css";
import "@fontsource/roboto-condensed/700.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import { getSettings } from "@/lib/settings";


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "PT Agung Rahayu Indosteel", template: "%s - PT Agung Rahayu Indosteel" },
  description: "Kontraktor Konstruksi Baja Industri & Komersial Terpercaya.",
  icons: { icon: "/images/favicon.webp" },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html
      lang="id"
      className={`scroll-smooth `}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen bg-white text-slate-800 antialiased"><NextTopLoader color="#C1272D" height={4} showSpinner={false} />
        <TabLoader />
        <Header settings={settings} />
        <main>{children}</main>
        <Footer settings={settings} />
        <WhatsAppFloat settings={settings} />
      </body>
    </html>
  );
}