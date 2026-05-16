import Link from "next/link";
import { Sparkles, Link2, Phone, Mail, MapPin } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="container-custom section-padding pb-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="#home" className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold text-white">
                {SITE.name}
              </span>
            </Link>
            <p className="mb-6 text-sm leading-relaxed text-slate-400">
              {SITE.description}
            </p>
            <div className="flex gap-3">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-slate-400 transition-colors hover:bg-sky-500 hover:text-white"
              >
                <Link2 className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-sky-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-sky-400" />
                <span>{SITE.address.full}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-sky-400" />
                <a href={`tel:${SITE.phone.replace(/\D/g, "")}`} className="hover:text-sky-400">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-sky-400" />
                <a href={`mailto:${SITE.email}`} className="hover:text-sky-400">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Hours</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              {SITE.hours.map((h) => (
                <li key={h.day}>
                  <span className="font-medium text-slate-300">{h.day}</span>
                  <br />
                  {h.time}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 md:flex-row">
          <p>© {year} {SITE.name}. All rights reserved.</p>
          <p>Portfolio demo — fictional clinic for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
}
