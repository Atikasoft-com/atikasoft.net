import { Building2, Mail, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SocialIcons } from "@/components/social-icons";

const item = "flex h-full items-center gap-2 whitespace-nowrap";
const icon = "h-3.5 w-3.5 shrink-0 text-violet-200";

/** Contact strip above the header. Its height is part of --header-height in globals.css. */
export function Topbar() {
  return (
    <div className="topbar-gradient text-white">
      <div className="mx-auto flex h-9 max-w-6xl 2xl:max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6">
        <div className="flex h-full items-center gap-4 lg:gap-5">
          <a href={`tel:${site.phoneIntl}`} className={`${item} font-medium transition-opacity hover:opacity-80`}>
            <Phone className={icon} aria-hidden />
            {site.phoneDisplay}
          </a>
          <span className="hidden h-3.5 w-px bg-white/30 sm:block" aria-hidden />
          <a href={`mailto:${site.email}`} className={`${item} hidden transition-opacity hover:opacity-80 sm:flex`}>
            <Mail className={icon} aria-hidden />
            {site.email}
          </a>
          <span className="hidden h-3.5 w-px bg-white/30 md:block" aria-hidden />
          <span className={`${item} hidden md:flex`}>
            <Building2 className={icon} aria-hidden />
            Head office: {site.headOfficeShort}
          </span>
        </div>
        <SocialIcons variant="topbar" />
      </div>
    </div>
  );
}
