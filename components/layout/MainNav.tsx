"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "./nav";

export default function MainNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const linkClass = (href: string) =>
    `transition-colors hover:text-link ${isActive(href) ? "text-link" : "text-ink"}`;

  return (
    <>
      <nav className="hidden items-center gap-8 text-[17px] lg:flex" aria-label="Menu utama">
        {NAV_ITEMS.map((i) => (
          <Link key={i.href} href={i.href} className={linkClass(i.href)}>
            {i.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        className="p-2 text-ink lg:hidden"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {open && (
        <nav
          className="absolute inset-x-0 top-full flex flex-col border-t bg-white px-4 py-2 shadow-lg lg:hidden"
          aria-label="Menu mobile"
        >
          {NAV_ITEMS.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              onClick={() => setOpen(false)}
              className={`py-3 text-base ${linkClass(i.href)}`}
            >
              {i.label}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}