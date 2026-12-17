"use client";

export default function TombolHapus({ nama }: { nama: string }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(`Hapus akun ${nama}? Tindakan ini tidak bisa dibatalkan.`)) e.preventDefault();
      }}
      style={{ background: "#7f1d1d", color: "#fff", border: 0, borderRadius: 8, padding: "8px 14px", fontWeight: 600, cursor: "pointer", fontSize: 13 }}
    >
      Hapus
    </button>
  );
}