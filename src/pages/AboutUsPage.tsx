import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";

const AGENCY_PILLARS = [
  {
    number: "01",
    title: "Perspective",
    text: "We look past the initial publication cycle to chart durable, multi-format careers. By evaluating how a manuscript resonates across cinema, episodic television, and foreign markets, we position each work for lasting cultural relevance.",
  },
  {
    number: "02",
    title: "Stewardship",
    text: "Every author's catalog carries distinct creative ambitions and intellectual property value. We structure bespoke representation around long-term audience loyalty rather than chasing fleeting industry trends.",
  },
  {
    number: "03",
    title: "Candor",
    text: "Enduring representation is built on plain-spoken counsel. In complex negotiations among studios, publishers, and co-agents, we advocate transparently, clarify every contractual trade-off, and protect our clients' leverage.",
  },
  {
    number: "04",
    title: "Craft",
    text: "Modern authorship demands balance—protecting deep writing time while navigating media appearances, adaptations, and international launches. Our advisors bring backgrounds spanning dramatic rights, publishing law, and global licensing.",
  },
  {
    number: "05",
    title: "Reach",
    text: "Compelling stories belong on bookshelves and screens in every corner of the world. We champion distinctive voices and fresh perspectives that expand who gets to tell stories—and who sees themselves reflected in them.",
  },
];

export function AboutUsPage() {
  return (
    <PageShell
      kicker="The Agency"
      title="About Us"
      subtitle="NireanGroup is an independent film, television, and international dramatic rights agency built for authors whose stories demand a wider stage."
    >
      {/* 70/30 Two-Column Editorial Split */}
      <div className="grid gap-12 lg:grid-cols-[0.7fr_0.3fr] lg:items-start lg:gap-12">
        {/* Left (70%): Main Editorial Narrative & Guiding Principles */}
        <div className="space-y-14">
          <section className="space-y-6 border-b border-[#0A0A0A]/12 pb-12 text-base leading-relaxed text-[#262626] md:text-lg md:leading-8">
            <p className="editorial-kicker">Editorial Mandate</p>
            <h2 className="font-sans text-2xl font-semibold leading-snug text-[#0A0A0A] md:text-3xl">
              From Quiet Manuscript Pages to Enduring Screen &amp; Global Presence
            </h2>
            <p>
              <span className="font-semibold text-[#0A0A0A]">NireanGroup</span>{" "}
              represents accomplished authors, estates, and publishing partners across
              film, television, and international dramatic and translation rights. We
              identify original material with unmistakable screen vitality, align it
              with committed creative teams, and negotiate disciplined agreements.
            </p>
            <p>
              Operating independently across North America, Europe, and key global
              territories, we coordinate studio packaging, streaming partnerships, and
              foreign-language publishing so each property grows in unison.
            </p>
          </section>

          <section>
            <h2 className="editorial-kicker mb-6">Guiding Principles</h2>
            <div className="divide-y divide-[#0A0A0A]/12 border-y border-[#0A0A0A]/12">
              {AGENCY_PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="grid gap-4 py-8 sm:grid-cols-[96px_1fr] sm:items-baseline sm:gap-8"
                >
                  <span className="tabular-nums font-sans text-4xl font-bold leading-none text-[#C9A24D]">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="font-sans text-xl font-semibold tracking-tight text-[#0A0A0A] md:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#262626] md:text-base">
                      {pillar.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right (30%): Gold-Bordered Quick-Reference Summary Card */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="border border-[#C9A24D] bg-[#0A0A0A] p-7 text-white">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
              Agency At a Glance
            </p>
            <h2 className="mt-3 font-sans text-xl font-semibold text-white">
              {AGENCY_INFO.name}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#E5E5E5]">
              Independent representation spanning dramatic adaptations, global
              translation licensing, and literary estate management.
            </p>

            <dl className="mt-6 space-y-4 border-t border-white/15 pt-5 text-xs">
              <div>
                <dt className="font-semibold tracking-[0.14em] text-[#C9A24D] uppercase">
                  Headquarters
                </dt>
                <dd className="mt-1 text-[#E5E5E5]">{AGENCY_INFO.address}</dd>
              </div>
              <div>
                <dt className="font-semibold tracking-[0.14em] text-[#C9A24D] uppercase">
                  Translation Markets
                </dt>
                <dd className="mt-1 tabular-nums text-[#E5E5E5]">
                  50+ Active Territories
                </dd>
              </div>
              <div>
                <dt className="font-semibold tracking-[0.14em] text-[#C9A24D] uppercase">
                  General Desk
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${AGENCY_INFO.emails.general}`}
                    className="text-white underline decoration-[#C9A24D] underline-offset-4 hover:text-[#DFBA63]"
                  >
                    {AGENCY_INFO.emails.general}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-7 border-t border-white/15 pt-5">
              <Link
                to="/agents"
                className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[#C9A24D] bg-[#C9A24D] px-4 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#DFBA63]"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
