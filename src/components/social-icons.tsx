import { siFacebook, siWhatsapp, siYoutube } from "simple-icons";
import { socialLinks } from "@/lib/site";

// LinkedIn is not distributed with simple-icons, so its path is inlined here.
const linkedinPath =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const items = [
  { label: "Facebook", href: socialLinks.facebook, path: siFacebook.path, hex: siFacebook.hex },
  { label: "LinkedIn", href: socialLinks.linkedin, path: linkedinPath, hex: "0A66C2" },
  { label: "YouTube", href: socialLinks.youtube, path: siYoutube.path, hex: siYoutube.hex },
  { label: "WhatsApp", href: socialLinks.whatsapp, path: siWhatsapp.path, hex: siWhatsapp.hex },
];

const variants = {
  light:
    "h-10 w-10 border border-line text-muted hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-lg",
  dark: "h-11 w-11 md:h-10 md:w-10 border border-white/15 bg-white/5 text-white/80 hover:border-[var(--brand)] hover:bg-[var(--brand)] hover:text-white hover:shadow-lg",
  topbar: "h-8 w-8 sm:h-7 sm:w-7 text-white/90 hover:bg-white hover:text-[var(--brand)]",
};

export function SocialIcons({ variant = "light" }: { variant?: keyof typeof variants }) {
  const size = variant === "topbar" ? "0.8125rem" : "1rem";
  return (
    <ul className={`flex items-center ${variant === "topbar" ? "-mr-2 gap-0.5" : "gap-2"}`}>
      {items.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            style={{ "--brand": `#${s.hex}` } as React.CSSProperties}
            className={`flex items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]}`}
          >
            <svg viewBox="0 0 24 24" style={{ width: size, height: size }} fill="currentColor" aria-hidden>
              <path d={s.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
