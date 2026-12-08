import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

interface PageShellProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * Shared architectural subpage layout:
 * - Sticky glass-dark top navigation bar
 * - #0A0A0A header band featuring a vertical #C9A24D left accent bar,
 *   gold category tag, bold white Poppins title, and concise description
 * - Crisp #FFFFFF / #F7F6F2 body canvas and 3-tier footer
 */
export function PageShell({ kicker, title, subtitle, children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#0A0A0A]">
      <SiteHeader variant="solid" />

      <section className="relative overflow-hidden border-b border-[#C9A24D] bg-[#0A0A0A] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 15% 20%, rgba(201, 162, 77, 0.14), transparent 70%), linear-gradient(180deg, #0A0A0A 0%, #141414 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 py-12 md:px-10 md:py-16">
          <div className="flex items-stretch gap-5 md:gap-7">
            <span
              aria-hidden="true"
              className="w-[3px] shrink-0 bg-[#C9A24D]"
            />
            <div className="min-w-0">
              {kicker && (
                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
                  {kicker}
                </p>
              )}

              <h1 className="max-w-4xl font-sans text-3xl font-bold leading-[1.12] tracking-tight text-white md:text-5xl">
                {title}
              </h1>

              {subtitle && (
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E5E5E5] md:text-base">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-6 pt-12 md:px-10 md:pt-16">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}
