import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { AGENTS } from "@/src/data/agents";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

export function AgentsPage() {
  const featuredAgents = AGENTS.filter((agent) => !agent.hidePhoto);
  const directoryAgents = AGENTS.filter((agent) => agent.hidePhoto).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <PageShell
      kicker="Representation"
      title="Our Team"
      subtitle="NireanGroup brings together film and television agents, international rights specialists, and client advisors dedicated to long-term stewardship of our authors' work."
    >
      {/* Flat Roster: 4-Column Featured Grid for Ethan Cole through Hannah Blake */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredAgents.map((agent, idx) => (
          <Link
            key={agent.slug}
            to={`/agents/${agent.slug}`}
            className="group flex flex-col border border-[#0A0A0A]/12 bg-white transition-colors duration-200 hover:border-[#C9A24D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
          >
            <div className="aspect-[3/4] w-full overflow-hidden border-b border-[#0A0A0A]/10 bg-[#141414]">
              <MediaImage
                src={agent.portrait}
                alt={agent.name}
                loading={idx < 8 ? "eager" : "lazy"}
                fallbackTitle={agent.name}
                className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h2 className="font-sans text-lg font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#A88332]">
                  {agent.name}
                </h2>
                <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#262626]">
                  {agent.role}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center justify-between border-t border-[#0A0A0A]/10 pt-3.5 text-xs font-semibold tracking-[0.14em] text-[#8C6A1F] uppercase transition-colors group-hover:text-[#0A0A0A]">
                <span>View Profile</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#C9A24D] transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* 3-Column Executive Directory for Remaining Team Members */}
      {directoryAgents.length > 0 && (
        <div className="mt-16 border-t border-[#C9A24D]/55 pt-12">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {directoryAgents.map((agent) => (
              <Link
                key={agent.slug}
                to={`/agents/${agent.slug}`}
                className="group flex items-center justify-between gap-4 border border-[#0A0A0A]/12 bg-[#F7F6F2]/60 px-5 py-4 transition-colors duration-200 hover:border-[#C9A24D] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
              >
                <div className="min-w-0">
                  <h2 className="font-sans text-base font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#A88332]">
                    {agent.name}
                  </h2>
                  <p className="mt-1 line-clamp-1 text-xs text-[#262626]">
                    {agent.role}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-[#8C6A1F] uppercase transition-colors group-hover:text-[#0A0A0A]">
                  <span>Profile</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </PageShell>
  );
}
