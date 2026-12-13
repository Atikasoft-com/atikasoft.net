import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SocialIcons } from "@/components/social-icons";

export function Topbar() {
  return (
    <div className="bg-foreground text-white/85">
      <div className="mx-auto flex h-8 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 text-xs">
        <div className="flex min-w-0 items-center gap-5">
          <a href={`tel:${site.phoneIntl}`} className="flex items-center gap-1.5 transition-opacity hover:opacity-80">
            <Phone className="h-3.5 w-3.5" />
            {site.phoneDisplay}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-1.5 transition-opacity hover:opacity-80 sm:flex"
          >
            <Mail className="h-3.5 w-3.5" />
            {site.email}
          </a>
          <span className="hidden items-center gap-1.5 lg:flex">
            <MapPin className="h-3.5 w-3.5" />
            {site.address}
          </span>
        </div>
        <SocialIcons variant="topbar" />
      </div>
    </div>
  );
}
