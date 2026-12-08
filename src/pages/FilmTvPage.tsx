import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Play, X } from "lucide-react";
import { FILM_PROJECTS, type FilmProject } from "@/src/data/films";
import { AGENCY_INFO } from "@/src/data/agency";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

const ADAPTATION_NOTES = [
  "Structured with tailored option architecture to preserve the underlying manuscript's tonal discipline from pitch through theatrical or episodic release.",
  "Coordinated alongside studio development executives, showrunners, and producing partners to translate rich literary character arcs for global audiences.",
  "Positioned within NireanGroup's dramatic rights portfolio to align screen momentum with international publishing and catalog visibility.",
  "Managed from initial rights clearance and script attachment through final production coordination, safeguarding author creative equity.",
];

export function FilmTvPage() {
  const [activeFilm, setActiveFilm] = useState<FilmProject | null>(null);

  useEffect(() => {
    if (!activeFilm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveFilm(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeFilm]);

  return (
    <PageShell
      kicker="Screen Adaptations"
      title="Television & Film"
      subtitle="From initial option architecture to creative alignment with showrunners, studios, and global streaming platforms."
    >
      {/* 70/30 Two-Column Editorial Split Overview */}
      <section className="grid gap-10 border-b border-[#0A0A0A]/12 pb-14 lg:grid-cols-[0.7fr_0.3fr] lg:items-start lg:gap-12">
        <div className="space-y-5 text-base leading-8 text-[#262626] md:text-[17px]">
          <p className="editorial-kicker">Dramatic Representation</p>
          <h2 className="font-sans text-2xl font-semibold leading-snug text-[#0A0A0A] md:text-3xl">
            Packaging Distinguished Pages for Global Screens
          </h2>
          <p>
            NireanGroup structures option, purchase, and co-production agreements that
            pair literary properties with major studio divisions, streaming networks,
            and independent production banners. Every mandate is shaped around the
            specific tone, scale, and narrative ambition of the underlying work.
          </p>
          <p>
            Rather than treating an option as a handoff, our dramatic rights team works
            alongside authors, literary estates, and publishing partners from initial
            packaging and showrunner alignment through principal photography and global
            release coordination—protecting the integrity of the voice on screen while
            amplifying print and international readership.
          </p>
        </div>

        <aside className="border border-[#C9A24D] bg-[#0A0A0A] p-7 text-white">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A24D] uppercase">
            Screen Rights Desk
          </p>
          <p className="mt-3 font-sans text-lg font-semibold leading-snug text-white">
            Option, Series &amp; Feature Inquiries
          </p>
          <p className="mt-3 text-xs leading-relaxed text-[#E5E5E5]">
            Producers, showrunners, and studio executives seeking availability
            confirmation may contact our dramatic rights desk directly.
          </p>
          <a
            href={`mailto:${AGENCY_INFO.emails.general}`}
            className="mt-4 inline-block break-all border-b border-[#C9A24D] pb-0.5 text-sm font-medium text-[#C9A24D] transition-colors hover:text-[#DFBA63]"
          >
            {AGENCY_INFO.emails.general}
          </a>
          <div className="mt-6 border-t border-white/15 pt-5">
            <Link
              to="/contact"
              className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[#C9A24D] bg-[#C9A24D] px-5 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#DFBA63]"
            >
              <span>Inquire About Rights</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </section>

      {/* 2-Column Widescreen Screening Gallery */}
      <section aria-label="Film and television adaptations" className="mt-14">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="editorial-kicker">Screening Gallery</h2>
          <span className="tabular-nums text-xs font-medium text-[#262626]">
            {FILM_PROJECTS.length} Adapted Titles
          </span>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {FILM_PROJECTS.map((project, idx) => {
            const indexLabel = String(idx + 1).padStart(2, "0");
            const editorialNote = ADAPTATION_NOTES[idx % ADAPTATION_NOTES.length];

            return (
              <article
                key={project.title}
                className="flex flex-col border border-[#C9A24D]/45 bg-[#FFFFFF] transition-colors duration-200 hover:border-[#C9A24D]"
              >
                {/* Widescreen 16:9 Screening Viewport */}
                <button
                  type="button"
                  onClick={() => setActiveFilm(project)}
                  aria-label={`Play ${project.title} trailer`}
                  className="group relative block aspect-video w-full overflow-hidden border-b border-[#C9A24D]/35 bg-[#0A0A0A] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
                >
                  <img
                    src={project.poster}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full scale-110 object-cover opacity-30 blur-md"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-[#0A0A0A]/45 to-[#0A0A0A]/65"
                  />

                  <div className="relative z-10 flex h-full w-full items-center justify-center p-5">
                    <div className="h-full aspect-[2/3] overflow-hidden border border-[#C9A24D]/50 bg-[#141414] shadow-2xl transition-transform duration-500 motion-safe:group-hover:scale-[1.03]">
                      <MediaImage
                        src={project.poster}
                        alt={`${project.title} poster`}
                        loading={idx < 4 ? "eager" : "lazy"}
                        fallbackTitle={project.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <span className="absolute inset-0 z-20 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A24D] bg-[#0A0A0A]/85 text-[#C9A24D] transition-transform duration-200 group-hover:scale-110 group-hover:border-[#DFBA63] group-hover:bg-[#C9A24D] group-hover:text-[#0A0A0A]">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </button>

                {/* Screening Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-[#8C6A1F] uppercase">
                      <span className="tabular-nums">{indexLabel}</span>
                      <span aria-hidden="true" className="h-[1px] w-5 bg-[#C9A24D]" />
                      <span>Screen Adaptation</span>
                    </div>

                    <h3 className="mt-3 font-sans text-xl font-semibold leading-snug text-[#0A0A0A] md:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#262626]">
                      {editorialNote}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setActiveFilm(project)}
                      className="inline-flex h-10 items-center gap-2 border border-[#C9A24D] bg-[#C9A24D] px-5 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:border-[#DFBA63] hover:bg-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Watch Trailer</span>
                    </button>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:text-[#A88332]"
                    >
                      <span>Rights Inquiry</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C9A24D]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Trailer Playback Modal */}
      {activeFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFilm.title} trailer`}
          onClick={() => setActiveFilm(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/88 p-4 md:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl border border-[#C9A24D]/60 bg-[#0A0A0A] p-4 text-white md:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <h3 className="font-sans text-xl font-semibold text-white md:text-2xl">
                {activeFilm.title}
              </h3>
              <button
                type="button"
                onClick={() => setActiveFilm(null)}
                aria-label="Close trailer"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#C9A24D]/65 text-[#C9A24D] transition-colors hover:border-[#DFBA63] hover:bg-[#C9A24D] hover:text-[#0A0A0A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                key={activeFilm.videoId}
                src={`https://www.youtube.com/embed/${activeFilm.videoId}?autoplay=1&playsinline=1&rel=0&controls=1`}
                title={`${activeFilm.title} official trailer`}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-xs text-[#E5E5E5]">
                Adapted property showcase · Poster fallback available offline
              </p>
              <a
                href={`https://www.youtube.com/watch?v=${activeFilm.videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#C9A24D] uppercase hover:text-[#DFBA63] hover:underline"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
