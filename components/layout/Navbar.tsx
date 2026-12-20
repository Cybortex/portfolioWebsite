"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAV_LINKS, SITE } from "@/data/site";
import { PILLARS } from "@/data/blueprint";
import { AsoOkeStripe } from "@/components/ui/AdirePattern";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pillarsOpen, setPillarsOpen] = useState(false);

  const isPillarActive = pathname.startsWith("/pillars");

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between gap-8">
        {/* Retained original bold Folugboji wordmark */}
        <Link
          href="/"
          className="text-white text-2xl sm:text-3xl font-extrabold tracking-wide"
          onClick={() => setMobileOpen(false)}
        >
          {SITE.brandName}
        </Link>

        {/* Clean Desktop Navigation (matching original uppercase link + gold underline) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {MAIN_NAV_LINKS.slice(0, 2).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold uppercase tracking-wide py-1 transition-colors border-b-2 ${
                  active
                    ? "text-gold border-gold"
                    : "text-neutral-300 border-transparent hover:text-gold hover:border-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Pillars Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setPillarsOpen(true)}
            onMouseLeave={() => setPillarsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setPillarsOpen((open) => !open)}
              aria-expanded={pillarsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 text-sm font-semibold uppercase tracking-wide py-1 transition-colors border-b-2 cursor-pointer ${
                isPillarActive
                  ? "text-gold border-gold"
                  : "text-neutral-300 border-transparent hover:text-gold hover:border-gold"
              }`}
            >
              <span>Pillars</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  pillarsOpen ? "rotate-180 text-gold" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {pillarsOpen && (
              <div
                role="menu"
                className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[23rem] z-50"
              >
                <div className="bg-beige text-black rounded-md overflow-hidden shadow-2xl border border-black/15">
                  <AsoOkeStripe />

                  <div className="px-4 pt-3.5 pb-2 border-b border-black/10">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-dark">
                      The Five Pillars
                    </p>
                  </div>

                  <div className="py-1.5">
                    {PILLARS.map((pillar) => {
                      const href = `/pillars/${pillar.slug}`;
                      const active = pathname === href;
                      return (
                        <Link
                          key={pillar.slug}
                          href={href}
                          role="menuitem"
                          onClick={() => setPillarsOpen(false)}
                          className={`group flex items-start gap-3.5 px-4 py-3 transition-colors border-l-4 ${
                            active
                              ? "bg-black text-white border-gold"
                              : "border-transparent hover:bg-black/[0.06] hover:border-gold"
                          }`}
                        >
                          <span
                            className={`font-mono text-xs font-bold pt-0.5 shrink-0 ${
                              active ? "text-gold" : "text-gold-dark"
                            }`}
                          >
                            0{pillar.number}
                          </span>
                          <div className="min-w-0 flex-1">
                            <p
                              className={`text-sm font-bold leading-snug ${
                                active
                                  ? "text-white"
                                  : "text-black group-hover:text-black"
                              }`}
                            >
                              {pillar.name}
                            </p>
                            <p
                              className={`mt-0.5 text-xs leading-snug line-clamp-1 ${
                                active ? "text-neutral-300" : "text-neutral-600"
                              }`}
                            >
                              {pillar.purpose}
                            </p>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 ${
                              active
                                ? "text-gold"
                                : "text-black/40 group-hover:text-black"
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      );
                    })}
                  </div>

                  <div className="bg-black px-4 py-3 flex items-center justify-between">
                    <Link
                      href="/blueprint"
                      role="menuitem"
                      onClick={() => setPillarsOpen(false)}
                      className="text-xs font-bold uppercase tracking-wider text-gold hover:text-white transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>See the full Blueprint</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/services"
                      role="menuitem"
                      onClick={() => setPillarsOpen(false)}
                      className="text-xs font-semibold text-neutral-300 hover:text-gold transition-colors"
                    >
                      All 23 services
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {MAIN_NAV_LINKS.slice(2).map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/services" && pathname.startsWith("/services")) ||
              (item.href === "/resources" &&
                (pathname.startsWith("/resources") ||
                  pathname.startsWith("/pay")));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold uppercase tracking-wide py-1 transition-colors border-b-2 ${
                  active
                    ? "text-gold border-gold"
                    : "text-neutral-300 border-transparent hover:text-gold hover:border-gold"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 text-white hover:text-gold transition-colors"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-black border-t border-white/15 px-5 py-6 space-y-5">
          <nav aria-label="Mobile primary" className="flex flex-col gap-3">
            {MAIN_NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-semibold uppercase tracking-wide py-1 ${
                    active ? "text-gold" : "text-neutral-200 hover:text-gold"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/15 pt-4 space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              The Five Pillars
            </p>
            {PILLARS.map((pillar) => {
              const href = `/pillars/${pillar.slug}`;
              const active = pathname === href;
              return (
                <Link
                  key={pillar.slug}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`block text-sm py-1 ${
                    active
                      ? "text-gold font-semibold"
                      : "text-neutral-300 hover:text-gold"
                  }`}
                >
                  {pillar.number}. {pillar.shortName}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
