"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const AWALAN = "Memuat… ";

type Ikon = { el: HTMLLinkElement; href: string; type: string | null };

// Meniru ikon loading di tab browser: logo tab jadi cincin berputar + judul "Memuat…"
export default function TabLoader() {
  const pathname = usePathname();
  const aktif = useRef(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const batas = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ikonAsli = useRef<Ikon[]>([]);

  const berhenti = () => {
    if (!aktif.current) return;
    aktif.current = false;
    if (timer.current) clearInterval(timer.current);
    if (batas.current) clearTimeout(batas.current);
    if (document.title.startsWith(AWALAN)) document.title = document.title.slice(AWALAN.length);
    ikonAsli.current.forEach(({ el, href, type }) => {
      el.setAttribute("href", href);
      if (type) el.setAttribute("type", type);
    });
  };

  const mulai = () => {
    if (aktif.current) return;
    aktif.current = true;

    ikonAsli.current = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')).map((el) => ({
      el,
      href: el.getAttribute("href") ?? "",
      type: el.getAttribute("type"),
    }));
    if (!document.title.startsWith(AWALAN)) document.title = AWALAN + document.title;

    const kanvas = document.createElement("canvas");
    kanvas.width = 64;
    kanvas.height = 64;
    const c = kanvas.getContext("2d");
    if (c) {
      let sudut = 0;
      timer.current = setInterval(() => {
        c.clearRect(0, 0, 64, 64);
        c.lineWidth = 8;
        c.lineCap = "round";
        c.strokeStyle = "#e2e8f0";
        c.beginPath();
        c.arc(32, 32, 22, 0, Math.PI * 2);
        c.stroke();
        c.strokeStyle = "#C1272D";
        c.beginPath();
        c.arc(32, 32, 22, sudut, sudut + Math.PI * 1.2);
        c.stroke();
        const url = kanvas.toDataURL("image/png");
        ikonAsli.current.forEach(({ el }) => {
          el.removeAttribute("type");
          el.setAttribute("href", url);
        });
        sudut += 0.6;
      }, 100);
    }
    // pengaman: berhenti sendiri setelah 10 detik
    batas.current = setTimeout(berhenti, 10000);
  };

  // Mulai saat tautan internal diklik (fase capture, sebelum Link Next.js memprosesnya)
  useEffect(() => {
    const klik = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      mulai();
    };
    document.addEventListener("click", klik, true);
    return () => {
      document.removeEventListener("click", klik, true);
      berhenti();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Berhenti ketika halaman baru sudah tampil
  useEffect(() => {
    berhenti();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return null;
}