import Link from "next/link";
import type { Setting } from "@prisma/client";
import { NAV_ITEMS } from "./nav";
import { waLink } from "@/lib/whatsapp";

// TODO hari 4: menu mobile (hamburger), sticky header, logo dari settings.logoUrl
export default function Header({ settings }: { settings: Setting }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-container items-center justify-between px-4 py-3">
        <Link href="/" className="font-bold text-brand">{settings.siteName}</Link>
        <nav className="hidden gap-6 lg:flex" aria-label="Menu utama">
          {NAV_ITEMS.map((i) => (
            <Link key={i.href} href={i.href} className="text-sm hover:text-brand">{i.label}</Link>
          ))}
        </nav>
        <a href={waLink(settings.whatsapp, settings.waMsgConsult)} className="rounded bg-brand px-4 py-2 text-sm text-white hover:bg-brand-dark" target="_blank" rel="noopener noreferrer">
          Konsultasi
        </a>
      </div>
    </header>
  );
}
