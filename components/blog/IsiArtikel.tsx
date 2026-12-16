import Image from "next/image";
import type { Blok, ItemDaftar } from "@/lib/blog";

function Item({ i }: { i: ItemDaftar }) {
  if (typeof i === "string") return <>{i}</>;
  return (
    <>
      <strong>{i.tebal}</strong> {i.teks}
    </>
  );
}

export default function IsiArtikel({ blok }: { blok: Blok[] }) {
  return (
    <div className="font-sistem text-base leading-7 text-[#3a3a3a]">
      {blok.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2 key={i} className="mb-4 mt-10 text-[28px] font-semibold leading-tight text-[#1e293b]">
                {b.teks}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mb-3 mt-8 text-[22px] font-semibold leading-snug text-[#1e293b]">
                {b.teks}
              </h3>
            );
          case "p":
            return (
              <p key={i} className="mb-5">
                {b.tebal && <strong>{b.tebal} </strong>}
                {b.teks}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mb-5 list-disc space-y-2 pl-6">
                {b.item.map((it, j) => (
                  <li key={j}>
                    <Item i={it} />
                  </li>
                ))}
              </ul>
            );
          case "img":
            return (
              <Image
                key={i}
                src={b.src}
                alt={b.alt}
                width={1200}
                height={800}
                className="my-6 h-auto w-full"
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}