"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const MENU = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Layanan", href: "/layanan" },
  { label: "Project", href: "/project" },
  { label: "Jasa Las Tangerang", href: "/jasa-las-tangerang" },
  { label: "Blog", href: "/blog" },
  { label: "Kontak Kami", href: "/kontak-kami" },
];

function isAktif(pathname: string, href: string) {
  if (href === "/") return pathname === "/";

  // Blog aktif di /blog dan detail artikel, tetapi tidak di arsip penulis dan kategori
  if (href === "/blog") {
    return (
      pathname === "/blog" ||
      (pathname.startsWith("/blog/") &&
        !pathname.startsWith("/blog/penulis") &&
        !pathname.startsWith("/blog/kategori"))
    );
  }

  return pathname === href || pathname.startsWith(href + "/");
}

export default function MainNav(_props: Record<string, unknown>) {
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);

  // Tutup menu mobile setiap pindah halaman
  useEffect(() => {
    setBuka(false);
  }, [pathname]);

  return (
    <nav aria-label="Menu utama" className="relative">
      {/* Desktop */}
      <ul className="hidden items-center gap-8 text-[15px] md:flex">
        {MENU.map((m) => (
          <li key={m.href}>
            <Link
              href={m.href}
              className={`transition-colors hover:text-link ${isAktif(pathname, m.href) ? "text-link" : "text-ink"}`}
            >
              {m.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Mobile */}
      <button
        type="button"
        aria-label={buka ? "Tutup menu" : "Buka menu"}
        aria-expanded={buka}
        onClick={() => setBuka((b) => !b)}
        className="p-2 text-ink md:hidden"
      >
        {buka ? <X size={26} aria-hidden /> : <Menu size={26} aria-hidden />}
      </button>

      {buka && (
        <ul className="absolute right-0 top-full z-50 mt-3 w-64 border border-slate-200 bg-white py-2 shadow-lg md:hidden">
          {MENU.map((m) => (
            <li key={m.href}>
              <Link
                href={m.href}
                className={`block px-5 py-3 text-[15px] ${isAktif(pathname, m.href) ? "text-link" : "text-ink"}`}
              >
                {m.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}