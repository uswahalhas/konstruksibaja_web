"use client";

import { useState } from "react";

const input: React.CSSProperties = {
  width: "100%",
  padding: "12px 14px",
  border: "1px solid #dfe3ee",
  borderRadius: 10,
  fontSize: 14,
  boxSizing: "border-box",
};

export default function FormKontak({ wa }: { wa: string }) {
  const [d, setD] = useState({ depan: "", belakang: "", email: "", jenis: "", pesan: "" });
  const ubah = (k: keyof typeof d) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setD({ ...d, [k]: e.target.value });

  function kirim(e: React.FormEvent) {
    e.preventDefault();
    const teks =
      `Halo PT Agung Rahayu Indosteel, saya ingin konsultasi proyek.\n\n` +
      `Nama: ${d.depan} ${d.belakang}\nEmail: ${d.email}\nJenis proyek: ${d.jenis}\nKebutuhan: ${d.pesan}`;
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(teks)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={kirim}
      style={{ border: "1px solid #e5e7ef", borderRadius: 16, padding: 38, background: "#fff", display: "grid", gap: 14 }}
    >
      <div>
        <div style={{ color: "#f57c00", fontSize: 11, fontWeight: 700, letterSpacing: 1 }}>KONSULTASI GRATIS</div>
        <h2 style={{ fontSize: 30, lineHeight: 1.2, margin: "10px 0", color: "#1e293b" }}>Diskusikan Proyek Konstruksi Baja Anda</h2>
        <p style={{ margin: 0, fontSize: 14, color: "#5b6b8a" }}>
          Isi formulir berikut dan tim kami akan menghubungi Anda melalui WhatsApp.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <input style={input} placeholder="First Name" value={d.depan} onChange={ubah("depan")} required />
        <input style={input} placeholder="Last Name" value={d.belakang} onChange={ubah("belakang")} />
      </div>
      <input style={input} type="email" placeholder="Email Address" value={d.email} onChange={ubah("email")} />
      <input style={input} placeholder="Jenis Proyek / Keperluan" value={d.jenis} onChange={ubah("jenis")} required />
      <textarea
        style={{ ...input, height: 120, resize: "vertical" }}
        placeholder="Jelaskan kebutuhan proyek Anda..."
        value={d.pesan}
        onChange={ubah("pesan")}
      />
      <button
        type="submit"
        style={{ background: "#1e293b", color: "#fff", border: 0, borderRadius: 8, padding: "14px", fontWeight: 600, cursor: "pointer" }}
      >
        Konsultasi via WhatsApp
      </button>
    </form>
  );
}