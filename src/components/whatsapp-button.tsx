import { siWhatsapp } from "simple-icons";
import { socialLinks } from "@/lib/site";

/** Chat button fixed to the bottom-right corner of every page. Sits below the header (z-50) so the mobile menu covers it. */
export function WhatsAppButton() {
  return (
    <a
      href={socialLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 ring-2 ring-white transition-transform duration-300 hover:scale-110 active:scale-95 motion-reduce:transition-none md:bottom-6 md:right-6"
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
        <path d={siWhatsapp.path} />
      </svg>
    </a>
  );
}
