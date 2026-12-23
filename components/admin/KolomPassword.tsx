"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function KolomPassword() {
  const [tampil, setTampil] = useState(false);

  return (
    <div className="grid gap-2">
      <div className="flex items-center justify-between">
        <label htmlFor="password" className="text-sm font-semibold text-gelap">
          Password
        </label>
        <button
          type="button"
          onClick={() => setTampil((t) => !t)}
          className="flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-ink"
        >
          {tampil ? <EyeOff size={16} aria-hidden /> : <Eye size={16} aria-hidden />}
          {tampil ? "Sembunyikan" : "Tampilkan"}
        </button>
      </div>
      <input
        id="password"
        name="password"
        type={tampil ? "text" : "password"}
        required
        autoComplete="current-password"
        className="w-full rounded-[10px] border border-slate-300 px-3.5 py-3 text-sm outline-none focus:border-ink"
      />
    </div>
  );
}