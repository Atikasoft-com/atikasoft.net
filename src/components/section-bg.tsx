/**
 * Decorative animated backgrounds (pure CSS, no images).
 * Place inside a section that has `relative isolate overflow-hidden`.
 */
type Variant = "blobs" | "grid" | "squares" | "all";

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
          className="anim-square"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            background: `color-mix(in srgb, var(${s.color}) 35%, transparent)`,
            animationDuration: `${s.dur}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </>
  );
}

export function SectionBg({ variant = "blobs", strength = 1 }: { variant?: Variant; strength?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {(variant === "blobs" || variant === "all") && <Blobs strength={strength} />}
      {(variant === "grid" || variant === "all") && <Grid />}
      {(variant === "squares" || variant === "all") && <Squares />}
    </div>
  );
}
