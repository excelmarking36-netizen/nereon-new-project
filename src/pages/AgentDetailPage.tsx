import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getAgentBySlug } from "@/src/data/agents";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

export function AgentDetailPage() {
  const { slug = "" } = useParams();
  const agent = getAgentBySlug(slug);

  if (!agent) {
    return (
      <PageShell kicker="Our Team" title="Team Member Not Found">
        <div className="max-w-xl py-8">
          <p className="text-base leading-relaxed text-[#262626]">
            We could not locate that team profile. Please return to the full team
            roster.
          </p>
          <Link
            to="/agents"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Team</span>
          </Link>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell kicker="Our Team" title={agent.name} subtitle={agent.role}>
      <div
        className={
          agent.hidePhoto
            ? "max-w-3xl"
            : "grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16"
        }
      >
        {!agent.hidePhoto && (
          <div className="aspect-[3/4] overflow-hidden border border-[#C9A24D]/45 bg-[#141414]">
            <MediaImage
              src={agent.portrait}
              alt={agent.name}
              loading="eager"
              fallbackTitle={agent.name}
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}

        <div>
          <h2 className="font-sans text-3xl font-semibold leading-tight text-[#0A0A0A] md:text-4xl">
            {agent.name}
          </h2>
          <p className="mt-3 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase">
            {agent.role}
          </p>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-[#262626]">
            {agent.bio.map((paragraph, idx) => {
              const isNotice = paragraph.startsWith("Please be aware of scams.");
              return (
                <p
                  key={idx}
                  className={
                    isNotice
                      ? "border border-[#C9A24D] bg-[#F7F6F2] p-4 font-semibold text-[#0A0A0A]"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              );
            })}
          </div>

          <Link
            to="/agents"
            className="mt-10 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase transition-colors hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Team</span>
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
