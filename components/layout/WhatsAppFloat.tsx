import { FaWhatsapp } from "react-icons/fa";
import type { Setting } from "@prisma/client";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";

export default function WhatsAppFloat({ settings }: { settings: Setting }) {
  return (
    <a
      href={waLink(settings.whatsapp, settings.waMsgConsult)}
      target="_blank" rel="noopener noreferrer" aria-label="Chat WhatsApp"
      className="fixed bottom-5 right-5 z-50 rounded-full bg-green-500 p-3 text-white shadow-lg hover:bg-green-600"
    >
      <FaWhatsapp size={30} aria-hidden />
    </a>
  );
}
