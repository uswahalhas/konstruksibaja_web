import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { getSettings } from "@/lib/settings";

type Settings = Awaited<ReturnType<typeof getSettings>>;

const MENU = [
  { label: "Beranda", href: "/" },
  { label: "Tentang kami", href: "/tentang-kami" },
  { label: "Layanan", href: "/layanan" },
  { label: "Project", href: "/project" },
  { label: "Jasa Las Tangerang", href: "/jasa-las-tangerang" },
  { label: "Blog", href: "/blog" },
  { label: "Kontak Kami", href: "/kontak-kami" },
];

const ALAMAT = ["Jl. Cipto Mangunkusumo No.62", "Paninggilan, Ciledug", "Kota Tangerang, Banten - 15153"];

export default function Footer({ settings }: { settings: Settings }) {
  const wa = settings.whatsapp;
  const waTampil = wa.startsWith("62") ? "0" + wa.slice(2) : wa;
  const telp = settings.phone || "(021) 80470060";
  const email = settings.email || "sales@agungrahayu.co.id";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ALAMAT.join(", "))}`;

  return (
    <footer className="font-sistem">
      <div className="border-t border-slate-300 bg-[#f5f5f5]">
        <div className="grid gap-10 px-7 py-12 md:grid-cols-3">
          <div>
            <Image
              src="/images/logo.webp"
              alt={settings.siteName}
              width={110}
              height={110}
              className="mx-auto h-auto w-[110px]"
            />
            <p className="mt-6 text-[15px] leading-relaxed text-slate-800">
              <strong>PT Agung Rahayu Indosteel</strong> hadir sebagai mitra terpercaya dalam solusi konstruksi
              dan struktur baja dengan mengutamakan kualitas, kekuatan, dan ketepatan dalam setiap proyek.
            </p>
            <h3 className="mt-10 text-[22px] font-medium text-slate-900">Layanan</h3>
          </div>

          <div>
            <h3 className="text-[22px] font-medium text-slate-900">Menu</h3>
            <ul className="mt-5 space-y-1 text-[15px]">
              {MENU.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="text-tautan hover:underline">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[22px] font-medium text-slate-900">Kontak Kami</h3>
            <ul className="mt-5 space-y-5 text-[15px]">
              <li>
                <a
                  href={`https://wa.me/${wa}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-tautan hover:underline"
                >
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 20, height: 20, borderRadius: "50%", background: "#43a047", verticalAlign: "middle" }}><FaWhatsapp size={13} color="#fff" style={{ fill: "#fff" }} /></span> {waTampil}
                </a>
              </li>
              <li>
                <a href={`tel:${telp.replace(/[^\d+]/g, "")}`} className="flex items-center gap-1.5 text-tautan hover:underline">
                  <Phone size={14} aria-hidden /> {telp}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className="flex items-center gap-1.5 text-tautan hover:underline">
                  <Mail size={14} aria-hidden /> {email}
                </a>
              </li>
            </ul>

            <h3 className="mt-6 text-[22px] font-medium text-slate-900">Lokasi</h3>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-[14px] leading-relaxed text-tautan hover:underline"
            >
              {ALAMAT.map((baris) => (
                <span key={baris} className="block">
                  {baris}
                </span>
              ))}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-300 bg-white px-4 py-7 text-center text-sm text-slate-800">
        Copyright © {new Date().getFullYear()} PT Agung Rahayu Indosteel | Optimized by{" "}
        <a href="https://wividigital.co.id" target="_blank" rel="noopener noreferrer" className="text-tautan hover:underline">
          Digital Agensi Terbaik
        </a>
      </div>
    </footer>
  );
}