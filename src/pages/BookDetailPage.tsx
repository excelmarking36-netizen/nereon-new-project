import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { BOOKS, getBookBySlug } from "@/src/data/books";
import { getAuthorBySlug } from "@/src/data/authors";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

function buildBookNotes(title: string, author: string, category: string) {
  if (category === "Nonfiction") {
    return [
      `${title} by ${author} exemplifies the narrative rigor and cultural urgency NireanGroup looks for in non-fiction properties with clear documentary, limited-series, and feature-film viability.`,
      `Our dramatic and international rights team works directly with publishing stakeholders and production executives to structure multi-territory options, archival consultation agreements, and global translation rollouts.`,
    ];
  }
  if (category === "Children's / YA") {
    return [
      `${title} by ${author} pairs high-engagement young-reader storytelling with the world-building depth required for serialized television, theatrical animation, and cross-generational streaming features.`,
      `NireanGroup coordinates print-to-screen positioning and international licensing across more than fifty territories while keeping the author's creative signature at the center of every adaptation conversation.`,
    ];
  }
  return [
    `${title} by ${author} carries the distinct character architecture, emotional stakes, and visual momentum that allow fiction to cross effortlessly from the page to prestige film and television.`,
    `NireanGroup represents dramatic and subsidiary rights in close partnership with producers, showrunners, and foreign publishers to expand readership and screen visibility worldwide.`,
  ];
}

export function BookDetailPage() {
  const { slug = "" } = useParams();
  const book = getBookBySlug(slug);

  if (!book) {
    return (
      <PageShell kicker="Catalog" title="Title Not Found">
        <div className="max-w-xl py-8">
          <p className="text-base leading-relaxed text-[#262626]">
            The requested title could not be located in our current catalog. Please
            return to the showcase or browse our author roster.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Catalog</span>
          </Link>
        </div>
      </PageShell>
    );
  }

  const catalogAuthor = getAuthorBySlug(book.authorSlug);
  const notes = buildBookNotes(book.title, book.author, book.category);
  const relatedBooks = BOOKS.filter(
    (b) => b.slug !== book.slug && b.category === book.category
  ).slice(0, 7);

  return (
    <PageShell kicker={book.category} title={book.title}>
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase transition-colors hover:text-[#0A0A0A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Catalog Titles</span>
        </Link>
      </div>

      <div className="grid gap-10 border-b border-[#0A0A0A]/10 pb-16 md:grid-cols-[minmax(0,340px)_1fr] md:gap-14">
        <div className="mx-auto w-full max-w-[340px] md:mx-0">
          <div className="aspect-[2/3] overflow-hidden border border-[#C9A24D]/45 bg-[#141414]">
            <MediaImage
              src={book.cover}
              alt={`${book.title} by ${book.author}`}
              loading="eager"
              fallbackTitle={book.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#8C6A1F] uppercase">
              {book.category}
            </p>
            <h2 className="mt-2 font-sans text-3xl font-semibold leading-snug text-[#0A0A0A] md:text-4xl">
              {book.title}
            </h2>

            {/* Linked Author Card with Real Portrait if Available or Typographic Crest */}
            <Link
              to={`/authors/${book.authorSlug}`}
              className="mt-6 inline-flex items-center gap-4 border border-[#0A0A0A]/12 bg-[#F7F6F2] px-4 py-3 transition-colors hover:border-[#C9A24D]"
            >
              <div className="h-12 w-12 shrink-0 overflow-hidden border border-[#C9A24D]/45 bg-[#141414]">
                <MediaImage
                  src={catalogAuthor?.portrait}
                  alt={book.author}
                  fallbackTitle={book.author}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.14em] text-[#262626] uppercase">
                  Author Profile
                </p>
                <p className="font-sans text-base font-semibold text-[#0A0A0A]">
                  {book.author}
                </p>
              </div>
            </Link>

            <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed text-[#262626]">
              {notes.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-[#0A0A0A]/10 pt-8">
            <a
              href={book.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2.5 border border-[#C9A24D] bg-[#C9A24D] px-8 text-xs font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors duration-200 hover:border-[#DFBA63] hover:bg-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
            >
              <span>View on Amazon</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              to="/contact"
              className="border-b border-[#C9A24D] pb-1 text-xs font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:text-[#A88332]"
            >
              Inquire About Rights
            </Link>
          </div>
        </div>
      </div>

      {relatedBooks.length > 0 && (
        <section className="pt-14">
          <h3 className="editorial-kicker mb-8">More {book.category} Titles</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-7">
            {relatedBooks.map((item) => (
              <Link
                key={item.slug}
                to={`/books/${item.slug}`}
                title={`${item.title} — ${item.author}`}
                className="group block aspect-[2/3] overflow-hidden border border-[#0A0A0A]/12 bg-[#141414] transition-colors hover:border-[#C9A24D]"
              >
                <MediaImage
                  src={item.cover}
                  alt={`${item.title} by ${item.author}`}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
