import { waLink } from "@/lib/whatsapp";
import { getSettings } from "@/lib/settings";

export default async function CtaPemesanan() {
  const settings = await getSettings();

  return (
    <section className="px-3 py-16 md:py-20">
      <div className="relative overflow-hidden bg-[#5b5fc0] px-8 py-14 shadow-[0_25px_40px_rgba(0,0,0,0.18)] md:px-12 md:py-16">
        {/* Pola kubus samar */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-10 bottom-0 h-56 w-72 skew-y-[-20deg] bg-white/[0.06]" />
          <div className="absolute right-24 -bottom-16 h-48 w-48 rotate-45 bg-white/[0.05]" />
          <div className="absolute -left-10 -top-10 h-36 w-52 skew-y-[20deg] bg-white/[0.05]" />
        </div>

        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl font-lato text-white">
            <h2 className="text-3xl font-bold md:text-[36px]">Hubungi Kami untuk Pemesanan</h2>
            <p className="mt-8 text-sm md:text-[15px]">
              Diskusikan kebutuhan konstruksi baja Anda bersama tim profesional kami dan dapatkan solusi terbaik
              untuk proyek industri maupun komersial.
            </p>
          </div>
          <a
            href={waLink(settings.whatsapp, settings.waMsgOrder)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block self-start rounded-full bg-white px-9 py-4 font-lato text-sm font-bold uppercase text-slate-900 transition-colors hover:bg-slate-100 md:self-auto"
          >
            Klik disini
          </a>
        </div>
      </div>
    </section>
  );
}