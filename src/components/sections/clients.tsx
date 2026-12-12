import Image from "next/image";
import { clients, type Client } from "@/lib/content";

/** One logo tile. `dup` marks the hidden copy used to make the loop seamless. */
function LogoTile({ c, dup = false }: { c: Client; dup?: boolean }) {
  return (
    <li className={`shrink-0 ${dup ? "clients-dup" : ""}`} aria-hidden={dup || undefined}>
      <div
        className={`client-tile group flex h-24 w-48 items-center justify-center rounded-2xl border px-6 sm:h-28 sm:w-56 ${
          c.dark ? "border-white/10 bg-foreground" : "border-white bg-white"
        }`}
        title={dup ? undefined : c.name}
      >
        <Image
          src={c.src}
          alt={dup ? "" : c.name}
          width={c.width}
          height={c.height}
          sizes="200px"
          loading="eager"
          className="h-auto max-h-16 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-110 sm:max-h-[72px]"
        />
      </div>
    </li>
  );
}

/** Infinite logo marquee; pauses on hover, static row for reduced-motion users. */
export function ClientsMarquee() {
  return (
    <div className="clients-marquee relative">
      <ul className="clients-track flex w-max gap-5 py-4">
        {clients.map((c) => (
          <LogoTile key={c.src} c={c} />
        ))}
        {clients.map((c) => (
          <LogoTile key={`${c.src}-dup`} c={c} dup />
        ))}
      </ul>
    </div>
  );
}
