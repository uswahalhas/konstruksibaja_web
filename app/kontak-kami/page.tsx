import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import FormKontak from "@/components/kontak/FormKontak";

export const metadata: Metadata = {
  title: "Kontak Kami - PT Agung Rahayu Indosteel",
  description: "Konsultasikan proyek konstruksi baja Anda bersama PT Agung Rahayu Indosteel.",
};

const WA = "6285282031808";
const ALAMAT = "Jl. Cipto Mangkusumo No.62, Paninggilan, Ciledug, Kota Tangerang, Banten 15153";

export default function KontakKamiPage() {
  return (
    <main>
      <section
        style={{
          backgroundImage: "linear-gradient(rgba(2,10,20,.75),rgba(2,10,20,.35)), url('/images/kontak/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "#0b1a2e",
          color: "#fff",
          textAlign: "center",
          padding: "140px 20px",
        }}
      >
        <h1 style={{ fontSize: 40, fontWeight: 700, margin: 0 }}>Contact Us</h1>
        <h2 style={{ fontSize: 20, fontWeight: 600, margin: "20px 0 16px" }}>Konsultasikan Proyek Konstruksi Baja Anda</h2>
        <p style={{ maxWidth: 520, margin: "0 auto", fontSize: 15, lineHeight: 1.6 }}>
          Tim kami siap membantu perencanaan, perhitungan, hingga pelaksanaan proyek konstruksi baja untuk gudang, pabrik, workshop, dan bangunan komersial lainnya.
        </p>
      </section>

      <section
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "64px 20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: 24,
          alignItems: "start",
        }}
      >
        <iframe
          title="Lokasi PT Agung Rahayu Indosteel"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(ALAMAT)}&output=embed`}
          style={{ width: "100%", height: 400, border: 0, borderRadius: 8 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <FormKontak wa={WA} />
      </section>

      <section style={{ maxWidth: 1000, margin: "0 auto 80px", padding: "0 20px" }}>
        <div
          style={{
            background: "#5a5fc0",
            color: "#fff",
            borderRadius: 60,
            padding: "48px 48px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            boxShadow: "0 20px 40px rgba(0,0,0,.2)",
          }}
        >
          <div style={{ flex: "1 1 360px" }}>
            <h2 style={{ fontSize: 30, fontWeight: 700, margin: "0 0 20px" }}>Bangun Lebih Kokoh Bersama Kami</h2>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6 }}>
              Dari perencanaan hingga pemasangan, kami siap menghadirkan solusi konstruksi baja yang sesuai dengan kebutuhan proyekmu.
            </p>
          </div>
          <a
            href={`https://wa.me/${WA}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#fff",
              color: "#5a2d6b",
              borderRadius: 999,
              padding: "18px 40px",
              fontSize: 13,
              fontWeight: 600,
              textDecoration: "underline",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            HUBUNGI SEKARANG <FaWhatsapp size={22} aria-hidden />
          </a>
        </div>
      </section>
    </main>
  );
}