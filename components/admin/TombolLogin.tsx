"use client";

import { useFormStatus } from "react-dom";
import { Loader2 } from "lucide-react";

export default function TombolLogin() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="flex items-center justify-center gap-2 rounded-[10px] bg-brand py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending && <Loader2 size={18} className="animate-spin" aria-hidden />}
      {pending ? "Memproses..." : "Login"}
    </button>
  );
}