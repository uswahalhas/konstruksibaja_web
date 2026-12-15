import Image from "next/image";
import Link from "next/link";
import type { Setting } from "@prisma/client";
import MainNav from "./MainNav";

export default function Header({ settings }: { settings: Setting }) {
  return (
    <header className="sticky top-0 z-40 border-b bg-white">
      <div className="mx-auto flex max-w-container items-center justify-between px-4 py-4">
        <Link href="/" aria-label={settings.siteName}>
          <Image
            src="/images/logo.webp"
            alt={settings.siteName}
            width={160}
            height={64}
            priority
            className="h-16 w-auto"
          />
        </Link>
        <MainNav />
      </div>
    </header>
  );
}