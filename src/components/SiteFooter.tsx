import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AGENCY_INFO } from "@/src/data/agency";
import { NireanLogo } from "./NireanLogo";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[#C9A24D] bg-[#0A0A0A] text-white">
      {/* Tier 1: Architectural Top CTA Strip */}
      <div className="border-b border-white/10 bg-[#141414] px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
              Global Rights &amp; Adaptation Desk
            </p>
            <p className="mt-1.5 font-sans text-xl font-semibold tracking-tight text-white md:text-2xl">
              Representing Authors &amp; Storytellers Worldwide
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex h-11 items-center gap-2.5 border border-[#C9A24D] bg-[#C9A24D] px-6 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase whitespace-nowrap shrink-0 transition-colors hover:border-[#DFBA63] hover:bg-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
          >
            <span>Contact NireanGroup</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Tier 2: 4-Column Architectural Links Grid */}
      <div className="mx-auto grid max-w-[1380px] gap-10 px-6 py-14 sm:grid-cols-2 md:px-10 lg:grid-cols-[1.35fr_0.85fr_0.9fr_1.1fr]">
        {/* Column 1: Brand & Address */}
        <div>
          <Link
            to="/"
            aria-label="NireanGroup — Home"
            className="inline-block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
          >
            <NireanLogo variant="dark" />
          </Link>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#E5E5E5]/85">
            Independent literary, film, television, and international translation
            rights representation—connecting distinguished stories with global studios,
            showrunners, and publishing houses.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-[#E5E5E5]">
            {AGENCY_INFO.address}
          </p>
        </div>

        {/* Column 2: Agency */}
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
            Agency
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-[#E5E5E5]">
            <li>
              <Link to="/about-us" className="transition-colors hover:text-[#DFBA63]">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/authors" className="transition-colors hover:text-[#DFBA63]">
                Authors
              </Link>
            </li>
            <li>
              <Link to="/agents" className="transition-colors hover:text-[#DFBA63]">
                Team
              </Link>
            </li>
            <li>
              <Link to="/film-and-tv" className="transition-colors hover:text-[#DFBA63]">
                Television &amp; Film
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Rights & Submissions */}
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
            Rights &amp; Submissions
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-[#E5E5E5]">
            <li>
              <Link
                to="/international-rights"
                className="transition-colors hover:text-[#DFBA63]"
              >
                International Rights
              </Link>
            </li>
            <li>
              <Link to="/submissions" className="transition-colors hover:text-[#DFBA63]">
                Submissions
              </Link>
            </li>
            <li>
              <Link to="/submissions" className="transition-colors hover:text-[#DFBA63]">
                Submission Instructions
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-[#DFBA63]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Verification */}
        <div className="border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0 lg:border-l lg:border-[#C9A24D]/25 lg:pl-8">
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
            Legal &amp; Verification
          </h2>
          <ul className="mt-5 space-y-2.5 text-sm text-[#E5E5E5]">
            <li>
              <Link
                to="/privacy-policy"
                className="transition-colors hover:text-[#DFBA63]"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms-and-conditions"
                className="transition-colors hover:text-[#DFBA63]"
              >
                Terms and Conditions
              </Link>
            </li>
          </ul>

          <div className="mt-5 border-t border-white/10 pt-4">
            <a
              href={`mailto:${AGENCY_INFO.emails.general}`}
              className="inline-block border-b border-[#C9A24D] pb-0.5 text-sm font-medium text-white transition-colors hover:text-[#DFBA63]"
            >
              {AGENCY_INFO.emails.general}
            </a>
            <p className="mt-2.5 text-[11px] leading-relaxed text-white/70">
              Official correspondence originates exclusively from verified{" "}
              <span className="font-medium text-[#C9A24D]">@nireangroup.com</span>{" "}
              addresses.
            </p>
          </div>
        </div>
      </div>

      {/* Tier 3: Bottom Copyright Bar */}
      <div className="border-t border-white/10 px-6 py-6 md:px-10">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-3 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{AGENCY_INFO.copyright}</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-[#DFBA63]">
              Privacy Policy
            </Link>
            <Link
              to="/terms-and-conditions"
              className="transition-colors hover:text-[#DFBA63]"
            >
              Terms and Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
