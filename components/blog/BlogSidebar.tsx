import Link from "next/link";
import { daftarArsip, daftarKategori, semuaArtikel } from "@/lib/blog-db";

function Widget({ judul, children }: { judul: string; children: React.ReactNode }) {
  return (
    <section className="bg-white p-6">
      <h2 className="font-sistem text-2xl font-semibold text-[#1e293b]">{judul}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const linkClass = "text-[#046bd2] hover:underline";

export default async function BlogSidebar() {
  const terbaru = (await semuaArtikel()).slice(0, 5);
  const arsip = await daftarArsip();
  const kategori = await daftarKategori();

  return (
    <aside className="space-y-8 font-sistem">
      <section className="bg-white p-6">
        <form action="/blog">
          <label htmlFor="cari" className="mb-1 block text-xs text-slate-700">
            Cari
          </label>
          <div className="flex gap-2">
            <input
              id="cari"
              name="s"
              type="search"
              className="min-w-0 flex-1 rounded border border-slate-300 px-3 py-2 text-sm"
            />
            <button type="submit" className="rounded bg-[#046bd2] px-4 py-2 text-sm text-white hover:bg-[#0556a8]">
              Cari
            </button>
          </div>
        </form>
      </section>

      <Widget judul="Pos-pos Terbaru">
        <ul className="space-y-3 leading-snug">
          {terbaru.map((a) => (
            <li key={a.slug}>
              <Link href={`/blog/${a.slug}`} className={linkClass}>
                {a.judul}
              </Link>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget judul="Komentar Terbaru">
        <p className="text-slate-600">Tidak ada komentar untuk ditampilkan.</p>
      </Widget>

      <Widget judul="Arsip">
        <ul className="space-y-2">
          {arsip.map((x) => (
            <li key={x.kunci}>
              <Link href={`/blog?bulan=${x.kunci}`} className={linkClass}>
                {x.label}
              </Link>
            </li>
          ))}
        </ul>
      </Widget>

      <Widget judul="Kategori">
        <ul className="space-y-2">
          {kategori.map((k) => (
            <li key={k}>
              <Link href={`/blog?kategori=${encodeURIComponent(k)}`} className={linkClass}>
                {k}
              </Link>
            </li>
          ))}
        </ul>
      </Widget>
    </aside>
  );
}