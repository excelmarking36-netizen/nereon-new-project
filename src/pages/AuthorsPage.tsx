import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "lucide-react";
import { AUTHORS } from "@/src/data/authors";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function AuthorsPage() {
  const [query, setQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState<string>("ALL");

  const filteredAuthors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AUTHORS.filter((author) => {
      const matchesLetter =
        selectedLetter === "ALL" ||
        author.name.trim().toUpperCase().startsWith(selectedLetter);
      const matchesQuery =
        !q ||
        author.name.toLowerCase().includes(q) ||
        author.biography.some((p) => p.toLowerCase().includes(q));
      return matchesLetter && matchesQuery;
    });
  }, [query, selectedLetter]);

  return (
    <PageShell
      kicker="Roster"
      title="Authors"
      subtitle="NireanGroup champions novelists, historians, journalists, and thought leaders—guiding original works into feature films, television series, and international editions across more than fifty languages."
    >
      {/* Sticky A–Z Jump Bar & Search Input */}
      <div className="sticky top-[73px] z-20 -mx-6 mb-10 border-b border-[#C9A24D]/35 bg-[#F7F6F2]/95 px-6 py-5 backdrop-blur-sm md:-mx-10 md:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#262626]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search authors by name or subject..."
              aria-label="Search authors"
              className="h-11 w-full border border-[#0A0A0A]/20 bg-white pr-10 pl-10 text-sm text-[#0A0A0A] placeholder:text-[#525252] focus:border-[#C9A24D] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#262626] hover:text-[#A88332]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {(query || selectedLetter !== "ALL") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedLetter("ALL");
              }}
              className="self-start text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase hover:text-[#0A0A0A] lg:self-auto"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Filter authors by first letter"
          className="mt-4 flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setSelectedLetter("ALL")}
            className={`h-8 px-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
              selectedLetter === "ALL"
                ? "bg-[#0A0A0A] text-[#C9A24D]"
                : "border border-[#0A0A0A]/15 bg-white text-[#262626] hover:border-[#C9A24D] hover:text-[#0A0A0A]"
            }`}
          >
            All
          </button>
          {ALPHABET.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`h-8 w-8 text-xs font-semibold transition-colors ${
                selectedLetter === letter
                  ? "bg-[#0A0A0A] text-[#C9A24D]"
                  : "border border-[#0A0A0A]/15 bg-white text-[#262626] hover:border-[#C9A24D] hover:text-[#0A0A0A]"
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Column Portrait-Card Directory */}
      {filteredAuthors.length === 0 ? (
        <div className="border border-[#0A0A0A]/12 bg-[#F7F6F2] px-6 py-14 text-center">
          <p className="font-sans text-xl font-semibold text-[#0A0A0A]">
            No matching authors found
          </p>
          <p className="mt-2 text-sm text-[#262626]">
            Try clearing your filter or searching with another name or keyword.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredAuthors.map((author, idx) => (
            <Link
              key={author.slug}
              to={`/authors/${author.slug}`}
              className="group flex flex-col border border-[#0A0A0A]/12 bg-white transition-colors duration-200 hover:border-[#C9A24D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden border-b border-[#0A0A0A]/10 bg-[#141414]">
                <MediaImage
                  src={author.portrait}
                  alt={author.name}
                  loading={idx < 12 ? "eager" : "lazy"}
                  fallbackTitle={author.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8C6A1F] uppercase">
                    Represented Client
                  </p>
                  <h2 className="mt-1.5 font-sans text-base font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#A88332]">
                    {author.name}
                  </h2>
                </div>

                <span className="mt-4 inline-flex items-center gap-1.5 border-t border-[#0A0A0A]/10 pt-3 text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase transition-colors group-hover:text-[#A88332]">
                  <span>View Bio</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#C9A24D] transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
