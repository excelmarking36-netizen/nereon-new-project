import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getAuthorBySlug } from "@/src/data/authors";
import { getBooksByAuthorSlug } from "@/src/data/books";
import { PageShell } from "@/src/components/PageShell";
import { MediaImage } from "@/src/components/MediaImage";

export function AuthorDetailPage() {
  const { slug = "" } = useParams();
  const catalogAuthor = getAuthorBySlug(slug);
  const authorBooks = getBooksByAuthorSlug(slug);

  const authorName = catalogAuthor?.name ?? authorBooks[0]?.author;

  if (!authorName) {
    return (
      <PageShell kicker="Authors" title="Author Not Found">
        <div className="max-w-xl py-8">
          <p className="text-base leading-relaxed text-[#262626]">
            We could not locate that author profile. Please return to the full
            roster to continue exploring our clients.
          </p>
          <Link
            to="/authors"
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase hover:text-[#0A0A0A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Authors</span>
          </Link>
        </div>
      </PageShell>
    );
  }

  const biography =
    catalogAuthor && catalogAuthor.biography.length > 0
      ? catalogAuthor.biography
      : [
          `${authorName} is represented for dramatic, film, television, and international rights initiatives through NireanGroup.`,
          `For availability inquiries regarding screen adaptations or foreign translation licensing, please reach out to our rights team at rights@nireangroup.com.`,
        ];

  return (
    <PageShell kicker="Author Profile" title={authorName}>
      <div className="mb-8">
        <Link
          to="/authors"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase transition-colors hover:text-[#0A0A0A]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All Authors</span>
        </Link>
      </div>

      <div
        className={`grid gap-10 ${
          catalogAuthor?.portrait ? "md:grid-cols-[1fr_1.5fr] md:gap-16" : "max-w-3xl"
        }`}
      >
        {catalogAuthor?.portrait && (
          <div className="aspect-[3/4] w-full max-w-md overflow-hidden border border-[#C9A24D]/45 bg-[#141414]">
            <MediaImage
              src={catalogAuthor.portrait}
              alt={authorName}
              loading="eager"
              fallbackTitle={authorName}
              className="h-full w-full object-cover object-top"
            />
          </div>
        )}

        <div>
          <h2 className="font-sans text-3xl font-semibold leading-snug text-[#0A0A0A] md:text-4xl">
            {authorName}
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-[#262626]">
            {biography.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {authorBooks.length > 0 && (
        <section className="mt-16 border-t border-[#C9A24D]/45 pt-10">
          <h3 className="editorial-kicker mb-8">Represented Titles</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {authorBooks.map((book) => (
              <div key={book.slug} className="flex flex-col justify-between">
                <Link to={`/books/${book.slug}`} className="group block">
                  <div className="aspect-[2/3] w-full overflow-hidden border border-[#0A0A0A]/12 bg-[#141414] transition-colors group-hover:border-[#C9A24D]">
                    <MediaImage
                      src={book.cover}
                      alt={book.title}
                      fallbackTitle={book.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-3 font-sans text-sm font-semibold leading-relaxed text-[#0A0A0A] group-hover:text-[#A88332]">
                    {book.title}
                  </p>
                </Link>
                <a
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6A1F] hover:text-[#0A0A0A] hover:underline"
                >
                  <span>Amazon</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
