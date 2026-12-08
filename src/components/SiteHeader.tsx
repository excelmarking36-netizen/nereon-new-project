import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AGENCY_INFO, NAV_LINKS } from "@/src/data/agency";
import { NireanLogo } from "./NireanLogo";

interface SiteHeaderProps {
  variant?: "overlay" | "solid";
}

export function SiteHeader({ variant = "solid" }: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const isActiveLink = (to: string) => {
    if (to === "/") return pathname === "/";
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b border-[#C9A24D]/45 backdrop-blur-md transition-colors ${
          variant === "overlay" ? "bg-[#0A0A0A]/90" : "bg-[#0A0A0A]/95"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-3.5 md:px-10 md:py-4">
          {/* Left: Transparent NireanGroup Lockup */}
          <Link
            to="/"
            aria-label="NireanGroup — Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
          >
            <NireanLogo variant="dark" compact />
          </Link>

          {/* Center: Clean Single-Line Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-3.5 lg:flex xl:gap-5"
          >
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative py-1.5 text-[11.5px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D] xl:text-[12.5px] ${
                    active ? "text-[#C9A24D]" : "text-[#E5E5E5] hover:text-[#DFBA63]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#C9A24D]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Gold-Bordered Submissions CTA + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/submissions"
              className={`hidden h-9 items-center justify-center border px-4 text-[11px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D] sm:inline-flex ${
                isActiveLink("/submissions")
                  ? "border-[#DFBA63] bg-[#C9A24D] text-[#0A0A0A]"
                  : "border-[#C9A24D] bg-transparent text-[#C9A24D] hover:border-[#DFBA63] hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
              }`}
            >
              Submissions
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#C9A24D]/65 bg-transparent text-[#C9A24D] transition-colors hover:border-[#DFBA63] hover:bg-[#C9A24D] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#0A0A0A] text-white"
        >
          <div className="flex items-center justify-between border-b border-[#C9A24D]/40 px-6 py-4 md:px-10">
            <Link
              to="/"
              onClick={() => setDrawerOpen(false)}
              aria-label="NireanGroup — Home"
            >
              <NireanLogo variant="dark" compact />
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A24D]/65 text-[#C9A24D] transition-colors hover:border-[#DFBA63] hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-8 py-8"
          >
            {NAV_LINKS.map((item) => {
              const active = isActiveLink(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDrawerOpen(false)}
                  className={`border-b border-white/10 py-3 font-sans text-xl font-semibold tracking-tight transition-colors sm:text-2xl ${
                    active ? "text-[#C9A24D]" : "text-white hover:text-[#DFBA63]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-6">
              <Link
                to="/submissions"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex h-11 items-center justify-center border border-[#C9A24D] bg-[#C9A24D] px-6 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#DFBA63]"
              >
                Submissions
              </Link>
            </div>
          </nav>

          <div className="border-t border-[#C9A24D]/30 px-8 py-6 text-xs tracking-wide text-[#E5E5E5]">
            <a
              href={`mailto:${AGENCY_INFO.emails.general}`}
              className="block font-medium text-[#C9A24D] hover:text-[#DFBA63] hover:underline"
            >
              {AGENCY_INFO.emails.general}
            </a>
            <p className="mt-1 text-white/75">{AGENCY_INFO.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
