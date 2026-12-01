import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/Navbar";
import { NAV_LINKS, STUDIO_INFO } from "@/lib/studio-data";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative px-4 pb-8 pt-6 text-ivory sm:px-6 lg:px-10">
      <div className="ios-glass-strong relative mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 py-12 lg:px-12 lg:py-14">
        {/* Top Signature Strip matching Reference */}
        <div className="flex flex-col items-start justify-between gap-6 border-b hairline-border pb-10 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 text-ivory">
              <BrandMark className="h-6 w-6 text-bronze" />
              <span className="font-serif text-2xl font-medium tracking-[0.06em]">
                {STUDIO_INFO.displayName}
              </span>
            </Link>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span className="text-xs tracking-wide text-stone">
              Turning Vision into Timeless Architecture
            </span>
          </div>

          <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-bronze/90">
            {STUDIO_INFO.experienceName}
          </p>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-2.5 text-xs font-semibold text-obsidian transition-all duration-300 hover:bg-ivory"
            >
              <span>Start a Project</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid gap-10 py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-2xl italic text-bronze">
              {STUDIO_INFO.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">
              {STUDIO_INFO.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-ash">
                Studio
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-stone transition-colors hover:text-bronze"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-ash">
                Disciplines
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/architecture"
                    className="text-stone transition-colors hover:text-bronze"
                  >
                    Architecture Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/interior-design"
                    className="text-stone transition-colors hover:text-bronze"
                  >
                    Interior Design
                  </Link>
                </li>
                <li>
                  <Link
                    href="/process"
                    className="text-stone transition-colors hover:text-bronze"
                  >
                    Construction &amp; Process
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-stone transition-colors hover:text-bronze"
                  >
                    All Services
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-ash">
              Connect
            </h2>
            <address className="mt-4 space-y-3.5 not-italic text-sm text-stone">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <span>{STUDIO_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="transition-colors hover:text-ivory"
                >
                  {STUDIO_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-bronze"
                  aria-hidden="true"
                />
                <a
                  href={STUDIO_INFO.emailHref}
                  className="transition-colors hover:text-ivory"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 border-t hairline-border pt-6 text-xs text-ash sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {STUDIO_INFO.displayName}. All rights reserved.
          </p>
          <p className="text-stone/60">{STUDIO_INFO.shortLocation}</p>
        </div>
      </div>
    </footer>
  );
}
