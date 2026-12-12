import Image from "next/image";
import {
  Braces,
  Cloud,
  CodeXml,
  Cpu,
  Database,
  Monitor,
  Settings,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

/**
 * Decorative animated backgrounds (pure CSS/SVG, no images).
 * Place inside a section that has `relative isolate overflow-hidden`.
 */
type Variant = "blobs" | "grid" | "squares" | "tech" | "all";

const blobColor = (v: string, a: number) =>
  `radial-gradient(circle, color-mix(in srgb, var(${v}) ${a}%, transparent) 0%, transparent 68%)`;

function Blobs({ strength = 1 }: { strength?: number }) {
  return (
    <>
      <div className="anim-blob anim-blob-a -top-40 -left-32 h-[34rem] w-[34rem]" style={{ background: blobColor("--brand-red", 16 * strength) }} />
      <div className="anim-blob anim-blob-b top-1/4 -right-40 h-[38rem] w-[38rem]" style={{ background: blobColor("--brand-purple", 18 * strength) }} />
      <div
        className="anim-blob anim-blob-a -bottom-48 left-1/3 h-[30rem] w-[30rem] [animation-delay:-7s]"
        style={{ background: blobColor("--brand-green", 14 * strength) }}
      />
    </>
  );
}

function Grid() {
  return (
    <>
      <div className="anim-grid absolute inset-0" />
      <div className="absolute inset-y-0 left-0 w-1/3 overflow-visible">
        <div className="anim-shimmer h-full w-full bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      </div>
    </>
  );
}

// Positions/sizes chosen to scatter evenly; colors echo the logo's pixel squares.
const squares = [
  { top: "12%", left: "6%", size: 18, color: "--brand-red", dur: 7, delay: 0 },
  { top: "68%", left: "4%", size: 12, color: "--brand-green", dur: 9, delay: -2 },
  { top: "22%", left: "88%", size: 22, color: "--brand-purple", dur: 8, delay: -4 },
  { top: "78%", left: "92%", size: 14, color: "--brand-red", dur: 10, delay: -1 },
  { top: "45%", left: "48%", size: 10, color: "--brand-green", dur: 11, delay: -6 },
  { top: "8%", left: "60%", size: 12, color: "--brand-purple", dur: 9, delay: -3 },
  { top: "86%", left: "36%", size: 16, color: "--brand-purple", dur: 8, delay: -5 },
  { top: "35%", left: "24%", size: 8, color: "--brand-red", dur: 12, delay: -8 },
];

function Squares() {
  return (
    <>
      {squares.map((s, i) => (
        <span
          key={i}
          className="anim-square gloss-tile"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            ["--c" as string]: `var(${s.color})`,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </>
  );
}

// Icons kept near the left/right edges so they never sit behind the content.
const icons: { Icon: LucideIcon; top: string; left: string; size: number; color: string; dur: number; delay: number; spin?: boolean }[] = [
  { Icon: CodeXml, top: "10%", left: "3%", size: 44, color: "--brand-purple", dur: 9, delay: 0 },
  { Icon: Settings, top: "58%", left: "6%", size: 52, color: "--brand-green", dur: 0, delay: 0, spin: true },
  { Icon: Database, top: "84%", left: "2%", size: 34, color: "--brand-red", dur: 11, delay: -3 },
  { Icon: Cloud, top: "12%", left: "90%", size: 48, color: "--brand-green", dur: 10, delay: -2 },
  { Icon: Smartphone, top: "46%", left: "94%", size: 36, color: "--brand-red", dur: 8, delay: -5 },
  { Icon: Braces, top: "78%", left: "88%", size: 42, color: "--brand-purple", dur: 12, delay: -1 },
  { Icon: Cpu, top: "32%", left: "12%", size: 28, color: "--brand-red", dur: 10, delay: -6 },
  { Icon: Monitor, top: "30%", left: "82%", size: 30, color: "--brand-purple", dur: 9, delay: -4 },
];

function Circuit({ className, color }: { className: string; color: string }) {
  const stroke = `color-mix(in srgb, var(${color}) 28%, transparent)`;
  const glow = `var(${color})`;
  const paths = ["M0 40 H120 L160 80 H300", "M0 120 H80 L130 170 H240 L280 210 H300", "M40 0 V60 L90 110 V300"];
  return (
    <svg viewBox="0 0 300 300" className={`absolute h-72 w-72 ${className}`} fill="none">
      {paths.map((d, i) => (
        <g key={d}>
          <path d={d} stroke={stroke} strokeWidth="1.5" />
          <path d={d} stroke={glow} strokeWidth="2.5" strokeLinecap="round" className="anim-dash" style={{ animationDelay: `${-i * 1.3}s` }} />
        </g>
      ))}
      {[
        [300, 80],
        [300, 210],
        [90, 110],
        [160, 80],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill={glow} className="anim-pulse-dot" style={{ animationDelay: `${-i * 0.6}s` }} />
      ))}
    </svg>
  );
}

function Tech() {
  return (
    <>
      {/* Orbit rings — echo the swoosh in the logo */}
      <div className="anim-spin-slow absolute -top-40 -left-40 h-[26rem] w-[26rem] rounded-full border-2 border-dashed border-brand-purple/30">
        <span className="gloss-sphere absolute top-1/2 -right-2.5 h-5 w-5" style={{ ["--c" as string]: "var(--brand-purple)" }} />
      </div>
      <div className="anim-spin-rev absolute -top-24 -left-24 h-[18rem] w-[18rem] rounded-full border border-brand-red/30">
        <span className="gloss-sphere absolute -top-2 left-1/2 h-4 w-4" style={{ ["--c" as string]: "var(--brand-red)" }} />
      </div>
      <div className="anim-spin-rev absolute -right-48 -bottom-48 h-[30rem] w-[30rem] rounded-full border-2 border-dashed border-brand-green/35">
        <span className="gloss-sphere absolute top-1/2 -left-3 h-6 w-6" style={{ ["--c" as string]: "var(--brand-green)" }} />
      </div>

      <Circuit className="top-0 right-0 -scale-x-100" color="--brand-purple" />
      <Circuit className="bottom-0 left-0 -scale-y-100" color="--brand-red" />

      {icons.map(({ Icon, top, left, size, color, dur, delay, spin }, i) => (
        <span
          key={i}
          className="anim-float-icon absolute hidden md:block"
          style={{ top, left, animationDuration: `${dur || 10}s`, animationDelay: `${delay}s` }}
        >
          <span
            className="glass-tile"
            style={{ ["--c" as string]: `var(${color})`, width: size * 1.55, height: size * 1.55 }}
          >
            <Icon
              className={spin ? "anim-spin-slow" : undefined}
              style={{ width: size * 0.62, height: size * 0.62 }}
              strokeWidth={1.8}
            />
          </span>
        </span>
      ))}
    </>
  );
}

/** Brand logo: a large faint watermark plus a small glossy floating tile. */
function LogoFloat({ tilePos }: { tilePos: { top: string; left: string } }) {
  return (
    <>
      <div className="anim-logo-watermark absolute top-1/2 left-1/2 w-[18rem] sm:w-[30rem]">
        <Image src="/images/logo-mark.png" alt="" width={600} height={473} sizes="480px" className="h-auto w-full" />
      </div>
      <div className="anim-logo-tile absolute hidden md:block" style={tilePos}>
        <span className="glass-tile h-20 w-20 p-3" style={{ ["--c" as string]: "var(--brand-purple)" }}>
          <Image src="/images/logo-mark.png" alt="" width={600} height={473} sizes="64px" className="h-auto w-full" />
        </span>
      </div>
    </>
  );
}

export function SectionBg({
  variant = "blobs",
  strength = 1,
  logo = true,
}: {
  variant?: Variant | Variant[];
  strength?: number;
  logo?: boolean;
}) {
  const v = new Set(Array.isArray(variant) ? variant : [variant]);
  const has = (k: Variant) => v.has(k) || v.has("all");
  // Keep the logo tile clear of the tech icons when both are shown.
  const tilePos = v.has("tech") ? { top: "60%", left: "86%" } : { top: "16%", left: "88%" };
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {has("blobs") && <Blobs strength={strength} />}
      {has("grid") && <Grid />}
      {has("squares") && <Squares />}
      {v.has("tech") && <Tech />}
      {logo && <LogoFloat tilePos={tilePos} />}
    </div>
  );
}
