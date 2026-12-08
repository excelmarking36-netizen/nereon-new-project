import { Link } from "react-router-dom";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";

export function PrivacyPolicyPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Privacy Policy"
      subtitle={`Effective Date: January 1, 2026 · ${AGENCY_INFO.name} (${AGENCY_INFO.domain})`}
    >
      {/* 70/30 Two-Column Editorial Split */}
      <div className="grid gap-12 lg:grid-cols-[0.7fr_0.3fr] lg:items-start lg:gap-12">
        <div className="space-y-8 text-sm leading-relaxed text-[#262626] md:text-base">
          <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              1. Information We Collect
            </h2>
            <p>
              NireanGroup collects only the contact details and manuscript or rights
              materials you voluntarily provide when emailing{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.general}`}
                className="font-medium text-[#8C6A1F] underline underline-offset-4 hover:text-[#0A0A0A]"
              >
                {AGENCY_INFO.emails.general}
              </a>
              ,{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.rights}`}
                className="font-medium text-[#8C6A1F] underline underline-offset-4 hover:text-[#0A0A0A]"
              >
                {AGENCY_INFO.emails.rights}
              </a>
              , or{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.queries}`}
                className="font-medium text-[#8C6A1F] underline underline-offset-4 hover:text-[#0A0A0A]"
              >
                {AGENCY_INFO.emails.queries}
              </a>
              , or when preparing an inquiry on {AGENCY_INFO.domain}.
            </p>
          </section>

          <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              2. How We Use Information
            </h2>
            <p>
              Submitted information is used solely to evaluate literary submissions,
              coordinate film, television, and international translation rights
              inquiries, and correspond with prospective clients, studios, and
              publishing partners. NireanGroup does not sell, rent, or broker personal
              data to third parties.
            </p>
          </section>

          <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              3. Confidentiality &amp; Submissions
            </h2>
            <p>
              Editorial query materials sent to our designated email desks are reviewed
              internally by NireanGroup agents and staff. Unsolicited attachments are not
              opened unless expressly invited for graphic novel pitch packages.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              4. Contact
            </h2>
            <p>
              Questions regarding this Privacy Policy or requests to update or remove
              correspondence records may be directed to{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.general}`}
                className="font-medium text-[#8C6A1F] underline underline-offset-4 hover:text-[#0A0A0A]"
              >
                {AGENCY_INFO.emails.general}
              </a>{" "}
              or mailed to {AGENCY_INFO.name}, {AGENCY_INFO.address}.
            </p>
          </section>
        </div>

        {/* Right (30%): Gold-Bordered Quick-Reference Summary Card */}
        <aside className="border border-[#C9A24D] bg-[#0A0A0A] p-7 text-white lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
            Quick Reference
          </p>
          <h2 className="mt-3 font-sans text-lg font-semibold text-white">
            Data &amp; Correspondence
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#E5E5E5]">
            NireanGroup never sells or brokers author or studio contact records.
          </p>
          <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-[#E5E5E5]">
            <p>{AGENCY_INFO.name}</p>
            <p>{AGENCY_INFO.address}</p>
            <p className="text-[#C9A24D]">{AGENCY_INFO.emails.general}</p>
          </div>
          <div className="mt-6 border-t border-white/15 pt-4">
            <Link
              to="/terms-and-conditions"
              className="text-xs font-semibold tracking-[0.14em] text-[#C9A24D] uppercase hover:text-[#DFBA63]"
            >
              Read Terms &amp; Conditions →
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}

export function TermsAndConditionsPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Terms and Conditions"
      subtitle={`Effective Date: January 1, 2026 · ${AGENCY_INFO.name} (${AGENCY_INFO.domain})`}
    >
      {/* 70/30 Two-Column Editorial Split */}
      <div className="grid gap-12 lg:grid-cols-[0.7fr_0.3fr] lg:items-start lg:gap-12">
        <div className="space-y-8 text-sm leading-relaxed text-[#262626] md:text-base">
          <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              1. Use of This Website
            </h2>
            <p>
              This website is operated by {AGENCY_INFO.name} ({AGENCY_INFO.domain}) as an
              informational directory of represented authors, literary titles, film and
              television projects, and submission procedures. By accessing this site, you
              agree to use its materials lawfully and solely for legitimate editorial,
              publishing, or rights-licensing reference.
            </p>
          </section>

          <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              2. Intellectual Property &amp; No Agency Relationship
            </h2>
            <p>
              All NireanGroup trademarks, Page-to-Screen emblems, editorial
              commentary, and catalog compilations remain the property of NireanGroup or
              its respective authors and rightsholders. Transmitting a query or
              contacting an agent through this website does not create an agency,
              fiduciary, or representation agreement unless confirmed in a signed
              written contract.
            </p>
          </section>

          <section className="space-y-3 border-b border-[#0A0A0A]/10 pb-8">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              3. Official Communications &amp; Fraud Notice
            </h2>
            <p>
              Official communications from NireanGroup originate exclusively from{" "}
              <span className="font-semibold text-[#0A0A0A]">@nireangroup.com</span>{" "}
              email addresses. NireanGroup agents never solicit reading fees, wire
              transfers, or upfront payments from authors via free webmail accounts.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-sans text-xl font-semibold text-[#0A0A0A] md:text-2xl">
              4. Governing Law &amp; Contact
            </h2>
            <p>
              These terms are governed by the laws of the State of Delaware, United
              States. Direct any legal correspondence to {AGENCY_INFO.name},{" "}
              {AGENCY_INFO.address}, or{" "}
              <a
                href={`mailto:${AGENCY_INFO.emails.general}`}
                className="font-medium text-[#8C6A1F] underline underline-offset-4 hover:text-[#0A0A0A]"
              >
                {AGENCY_INFO.emails.general}
              </a>
              .
            </p>
          </section>
        </div>

        {/* Right (30%): Gold-Bordered Quick-Reference Summary Card */}
        <aside className="border border-[#C9A24D] bg-[#0A0A0A] p-7 text-white lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
            Quick Reference
          </p>
          <h2 className="mt-3 font-sans text-lg font-semibold text-white">
            Domain Verification
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#E5E5E5]">
            Confirm all official agency correspondence originates from{" "}
            <span className="font-semibold text-white">@nireangroup.com</span>.
          </p>
          <div className="mt-5 space-y-2 border-t border-white/15 pt-4 text-xs text-[#E5E5E5]">
            <p>{AGENCY_INFO.name}</p>
            <p>{AGENCY_INFO.address}</p>
            <p className="text-[#C9A24D]">{AGENCY_INFO.emails.general}</p>
          </div>
          <div className="mt-6 border-t border-white/15 pt-4">
            <Link
              to="/privacy-policy"
              className="text-xs font-semibold tracking-[0.14em] text-[#C9A24D] uppercase hover:text-[#DFBA63]"
            >
              Read Privacy Policy →
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
