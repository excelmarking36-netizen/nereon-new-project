import { useEffect, useState } from "react";
import { Check, ShieldAlert, X } from "lucide-react";
import { AGENTS } from "@/src/data/agents";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";

const CHECKLIST_ITEMS = [
  "Address your query to one specific agent in the email subject line",
  "Paste your query letter and opening pages directly in the message body",
  "Do not send attachments except graphic novel low-res samples or pitch PDFs",
  "Confirm official replies arrive solely from an @nireangroup.com address",
];

function SubmissionGuidelinesBody() {
  const sampleAgentOne = AGENTS[3]?.name ?? "Thomas Mercer";
  const sampleAgentTwo = AGENTS[6]?.name ?? "Claire Bennett";

  return (
    <div className="space-y-6 text-sm leading-[1.85] text-[#262626] md:text-[15px]">
      <p className="font-semibold text-[#0A0A0A]">
        NireanGroup reviews new manuscript and dramatic rights inquiries strictly by
        email.
      </p>

      <p>
        Include the full first and last name of the specific agent you are querying,
        followed by the category and genre in your subject line (for instance:{" "}
        <span className="font-medium text-[#0A0A0A]">
          “{sampleAgentOne} – Adult Nonfiction”
        </span>{" "}
        or{" "}
        <span className="font-medium text-[#0A0A0A]">
          “{sampleAgentTwo} – YA Thriller”
        </span>
        ). Paste your query letter and sample pages directly inside the email body;
        for security reasons, attachments are not opened except for graphic novel
        packages noted below. Given the volume of correspondence our editorial desk
        receives, we respond only when a project aligns with our current list.
      </p>

      <div className="grid gap-6 border-y border-[#0A0A0A]/12 py-7 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase">
            Adult Fiction
          </h3>
          <p className="mt-2 text-sm text-[#262626]">
            Send a concise query letter along with approximately the opening{" "}
            <span className="tabular-nums font-medium text-[#0A0A0A]">25 pages</span>{" "}
            pasted below your letter.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase">
            YA &amp; Children’s Fiction
          </h3>
          <p className="mt-2 text-sm text-[#262626]">
            Include a query letter accompanied by the opening chapter or roughly the
            first{" "}
            <span className="tabular-nums font-medium text-[#0A0A0A]">10 pages</span>{" "}
            in the email body.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase">
            Non-Fiction
          </h3>
          <p className="mt-2 text-sm text-[#262626]">
            Submit a query letter outlining the premise, market positioning, and
            author credentials. Please do not send poetry or standalone screenplays.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase">
            Graphic Novels
          </h3>
          <p className="mt-2 text-sm text-[#262626]">
            Send a query letter and attach a low-resolution sample with portfolio
            links, or attach a single PDF pitch packet.
          </p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold tracking-[0.16em] text-[#262626] uppercase">
          Official Query Desk
        </p>
        <a
          href={`mailto:${AGENCY_INFO.emails.queries}`}
          className="mt-1.5 inline-block break-all border-b border-[#C9A24D] pb-1 font-sans text-xl font-semibold text-[#0A0A0A] transition-colors hover:text-[#A88332]"
        >
          {AGENCY_INFO.emails.queries}
        </a>
      </div>
    </div>
  );
}

export function SubmissionsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [modalOpen]);

  return (
    <PageShell
      kicker="Queries"
      title="Submissions"
      subtitle="Clear, email-only guidelines for submitting manuscripts, non-fiction proposals, and graphic novel pitches to NireanGroup."
    >
      {/* 70/30 Two-Column Editorial Split */}
      <div className="grid gap-12 lg:grid-cols-[0.7fr_0.3fr] lg:items-start lg:gap-12">
        {/* Left (70%): Editorial Submission Guidelines */}
        <div className="border border-[#0A0A0A]/12 bg-white p-7 md:p-10">
          <h2 className="mb-7 font-sans text-2xl font-semibold text-[#0A0A0A] md:text-3xl">
            Submission Instructions
          </h2>

          <SubmissionGuidelinesBody />

          <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-[#0A0A0A]/10 pt-7">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex h-11 items-center justify-center border border-[#C9A24D] bg-[#C9A24D] px-6 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:border-[#DFBA63] hover:bg-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
            >
              View Submission Instructions
            </button>
          </div>
        </div>

        {/* Right (30%): Gold-Bordered Quick-Reference Summary Card */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="border border-[#C9A24D] bg-white p-7">
            <h2 className="text-xs font-semibold tracking-[0.18em] text-[#8C6A1F] uppercase">
              Pre-Submission Checklist
            </h2>
            <ul className="mt-5 space-y-4">
              {CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#262626]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A24D]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#C9A24D] bg-[#0A0A0A] p-7 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#C9A24D] uppercase">
              <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              <span>Verified @nireangroup.com</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#E5E5E5]">
              Every NireanGroup agent and rights specialist communicates strictly from
              an official{" "}
              <span className="font-semibold text-white">@nireangroup.com</span>{" "}
              email address. Disregard solicitations sent from free webmail accounts.
            </p>
            <a
              href={`mailto:${AGENCY_INFO.emails.queries}`}
              className="mt-4 inline-block break-all border-b border-[#C9A24D] pb-0.5 text-sm font-medium text-[#C9A24D] transition-colors hover:text-[#DFBA63]"
            >
              {AGENCY_INFO.emails.queries}
            </a>
          </div>
        </aside>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="submission-modal-heading"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-full max-w-3xl overflow-y-auto border border-[#C9A24D]/60 bg-[#F7F6F2] p-7 text-[#0A0A0A] md:p-12"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#0A0A0A]/12 pb-4">
              <h2
                id="submission-modal-heading"
                className="font-sans text-2xl font-semibold text-[#0A0A0A] md:text-3xl"
              >
                Submission Instructions
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close submission instructions"
                className="inline-flex h-10 items-center gap-1.5 border border-[#0A0A0A]/20 px-4 text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase transition-colors hover:border-[#C9A24D] hover:bg-[#0A0A0A] hover:text-[#C9A24D]"
              >
                <span>Close</span>
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <SubmissionGuidelinesBody />
          </div>
        </div>
      )}
    </PageShell>
  );
}
