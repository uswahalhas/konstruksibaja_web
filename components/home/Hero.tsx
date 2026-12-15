import type { Setting } from "@prisma/client";
import { waLink } from "@/lib/whatsapp";

export default function Hero({ settings }: { settings: Setting }) {
  return (
    <section
      className="relative isolate bg-slate-800 bg-cover bg-center"
      style={{ backgroundImage: "url(/images/background.webp)" }}
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/50 to-black/40" />
      <div className="mx-auto grid min-h-[470px] max-w-container items-center px-4 py-16 md:grid-cols-2">
        <div className="md:col-start-2">
          <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
            Kontraktor Konstruksi Baja Industri &amp; Komersial Terpercaya
          </h1>
          <p className="mt-6 text-base leading-relaxed text-white md:text-[17px]">
            PT. Agung Rahayu Indosteel hadir sebagai solusi fabrikasi dan konstruksi baja terintegrasi
            untuk kebutuhan industri, gudang, pabrik, workshop, hingga bangunan komersial modern.
          </p>
          <p className="mt-8 font-medium text-white">❝ {settings.tagline}. ❞</p>
          <div className="mt-10 flex flex-wrap gap-6 md:gap-24">
            <a
              href={waLink(settings.whatsapp, settings.waMsgConsult)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand px-8 py-3 text-white transition-colors hover:bg-brand-dark"
            >
              Konsultasi
            </a>
            <a
              href="#tentang"
              className="rounded-full bg-brand px-8 py-3 text-white transition-colors hover:bg-brand-dark"
            >
              Selengkapnya
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}