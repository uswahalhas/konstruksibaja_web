import Link from "next/link";
import type { Setting } from "@prisma/client";
import { NAV_ITEMS } from "./nav";
import { waLink } from "@/lib/whatsapp";

export default function Footer({ settings }: { settings: Setting }) {
  return (
    <footer className="mt-16 bg-brand-dark text-slate-200">
      <div className="mx-auto grid max-w-container gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-bold text-white">{settings.siteName}</p>
          <p className="mt-2 text-sm">{settings.footerText ?? "Mitra terpercaya dalam solusi konstruksi dan struktur baja."}</p>
        </div>
        <div>
          <p className="font-semibold text-white">Menu</p>
          <ul className="mt-2 space-y-1 text-sm">
            {NAV_ITEMS.map((i) => (<li key={i.href}><Link href={i.href}>{i.label}</Link></li>))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-white">Kontak Kami</p>
          <ul className="mt-2 space-y-1">
            <li><a href={waLink(settings.whatsapp, "Halo, admin. Saya mau info layanan.")}>{settings.whatsapp}</a></li>
            {settings.phone && <li>{settings.phone}</li>}
            {settings.email && <li>{settings.email}</li>}
            {settings.address && <li>{settings.address}</li>}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">© {new Date().getFullYear()} {settings.siteName}</p>
    </footer>
  );
}
