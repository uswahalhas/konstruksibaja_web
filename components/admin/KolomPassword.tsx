"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function KolomPassword() {
  const [tampil, setTampil] = useState(false);

  return (
    <div style={{ position: "relative" }}>
      <input
        name="password"
        type={tampil ? "text" : "password"}
        placeholder="Password"
        required
        autoComplete="current-password"
        style={{ width: "100%", padding: "12px 44px 12px 14px", border: "1px solid #dfe3ee", borderRadius: 10, fontSize: 14, boxSizing: "border-box" }}
      />
      <button
        type="button"
        onClick={() => setTampil((t) => !t)}
        aria-label={tampil ? "Sembunyikan password" : "Tampilkan password"}
        style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: 0, cursor: "pointer", color: "#64748b", display: "flex", padding: 4 }}
      >
        {tampil ? <EyeOff size={20} aria-hidden /> : <Eye size={20} aria-hidden />}
      </button>
    </div>
  );
}