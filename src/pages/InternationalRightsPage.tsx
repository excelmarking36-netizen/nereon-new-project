import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INTERNATIONAL_TEAM } from "@/src/data/agents";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

const GLOBAL_METRICS = [
  {
    value: "50+ Languages",
    label: "Negotiated every year across global territories",
  },
  {
    value: "100s Annual Deals",
    label: "Foreign licensing agreements concluded each year",
  },
  {
    value: "Global Markets",
    label: "Direct presence at Frankfurt, London & Bologna fairs",
  },
];

export function InternationalRightsPage() {
  const teamNamesSummary = INTERNATIONAL_TEAM.map((member, idx) =>
    `${idx === INTERNATIONAL_TEAM.length - 1 ? "and " : ""}${member.name} (${member.role})`
  ).join(", ");

  return (
    <PageShell
      kicker="Global Licensing"
      title="International Rights"
      subtitle="Expanding the geographic and linguistic footprint of our clients' stories through curated foreign-language and territorial partnerships."
    >
      {/* 70/30 Two-Column Editorial Split */}
      <div className="grid gap-12 lg:grid-cols-[0.7fr_0.3fr] lg:items-start lg:gap-12">
        {/* Left (70%): Editorial Breakdown + International Rights Team */}
        <div className="space-y-14">
          <section className="border-b border-[#0A0A0A]/12 pb-12">
            <h2 className="font-sans text-3xl font-semibold leading-snug text-[#0A0A0A] md:text-4xl">
              Every Story. <span className="italic text-[#A88332]">Every Territory.</span>
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#262626] md:text-[17px] md:leading-8">
              <p>
                NireanGroup represents an extensive roster of internationally
                bestselling novelists and non-fiction voices. Our dedicated
                international rights desk includes {teamNamesSummary}.
              </p>
              <p>
                Each year, our specialists negotiate hundreds of translation and
                regional publishing agreements in more than fifty languages with houses
                outside the United States. That momentum grows out of decades of direct
                editor relationships, annual participation at Frankfurt, London, and
                Bologna, and focused visits to key foreign markets.
              </p>
              <p>
                By sequencing territorial submissions carefully—rather than flooding
                every market simultaneously—we build sustained international demand that
                reinforces both print sales and global screen interest.
              </p>
            </div>
          </section>

          <section>
            <h2 className="editorial-kicker mb-8">Our International Rights Team</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {INTERNATIONAL_TEAM.map((member, idx) => (
                <Link
                  key={member.slug}
                  to={`/agents/${member.slug}`}
                  className="group flex items-stretch gap-4 border border-[#0A0A0A]/12 bg-white p-4 transition-colors duration-200 hover:border-[#C9A24D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
                >
                  {!member.hidePhoto ? (
                    <div className="w-24 shrink-0 overflow-hidden border border-[#C9A24D]/35 bg-[#141414] aspect-[3/4]">
                      <MediaImage
                        src={member.portrait}
                        alt={`Portrait of ${member.name}`}
                        loading={idx === 0 ? "eager" : "lazy"}
                        fallbackTitle={member.name}
                        className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex w-20 shrink-0 items-center justify-center border border-[#C9A24D]/35 bg-[#F7F6F2] font-sans text-lg font-bold text-[#8C6A1F]">
                      {member.name
                        .split(" ")
                        .slice(0, 2)
                        .map((part) => part[0])
                        .join("")}
                    </div>
                  )}

                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div>
                      <h3 className="font-sans text-lg font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#A88332]">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#262626]">
                        {member.role}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#8C6A1F] uppercase transition-colors group-hover:text-[#0A0A0A]">
                      <span>Profile</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right (30%): Gold-Bordered Quick-Reference Summary Card */}
        <aside className="border border-[#C9A24D] bg-[#FFFFFF] p-7 lg:sticky lg:top-24">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8C6A1F] uppercase">
            Territorial Scale
          </p>

          <div className="mt-6 divide-y divide-[#0A0A0A]/10 border-t border-[#0A0A0A]/10">
            {GLOBAL_METRICS.map((metric) => (
              <div key={metric.value} className="py-5">
                <p className="tabular-nums font-sans text-2xl font-semibold text-[#0A0A0A]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#262626]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-[#C9A24D]/45 pt-6">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8C6A1F] uppercase">
              Direct Licensing Desk
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#262626]">
              For translation, co-edition, and regional territorial inquiries:
            </p>
            <a
              href={`mailto:${AGENCY_INFO.emails.rights}`}
              className="mt-3 inline-block break-all border-b border-[#C9A24D] pb-0.5 font-sans text-base font-semibold text-[#0A0A0A] transition-colors hover:text-[#A88332]"
            >
              {AGENCY_INFO.emails.rights}
            </a>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
