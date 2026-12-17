"use client";

export default function TombolKonfirmasi({ pesan, label }: { pesan: string; label: string }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(pesan)) e.preventDefault();
      }}
      style={{ background: "#7f1d1d", color: "#fff", border: 0, borderRadius: 8, padding: "6px 12px", fontWeight: 600, cursor: "pointer", fontSize: 13 }}
    >
      {label}
    </button>
  );
}