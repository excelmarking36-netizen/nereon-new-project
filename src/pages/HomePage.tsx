import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { BOOKS } from "@/src/data/books";
import { AUTHORS } from "@/src/data/authors";
import {
  AUTHOR_TESTIMONIALS,
  HERO_POSTER_URL,
  HERO_REEL_URL,
  HERO_SLIDES,
} from "@/src/data/agency";
import { SiteHeader } from "@/src/components/SiteHeader";
import { SiteFooter } from "@/src/components/SiteFooter";
import { MediaImage } from "@/src/components/MediaImage";

const HERO_KPI_BAR = [
  {
    title: "Film & TV Packaging",
    detail: "Studio & Streaming Mandates",
  },
  {
    title: "50+ Translation Markets",
    detail: "Global Language Licensing",
  },
  {
    title: "Dramatic & Stage Rights",
    detail: "Option & Purchase Strategy",
  },
  {
    title: "Global Studio Network",
    detail: "Showrunners & Producers",
  },
];

const CATALOG_FILTERS = ["All", "Fiction", "Nonfiction", "Children's / YA"] as const;

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [reelFailed, setReelFailed] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const reelRef = useRef<HTMLVideoElement | null>(null);
  const fallbackRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const filteredBooks = useMemo(() => {
    if (selectedCategory === "All") return BOOKS;
    return BOOKS.filter((b) => b.category === selectedCategory);
  }, [selectedCategory]);

  const showcaseBooks = useMemo(() => filteredBooks.slice(0, 6), [filteredBooks]);
  const indexBooks = useMemo(() => filteredBooks.slice(6), [filteredBooks]);

  const leftTestimonials = AUTHOR_TESTIMONIALS.slice(0, 3);
  const rightTestimonials = AUTHOR_TESTIMONIALS.slice(3, 5);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || reelFailed) return;
    const vid = reelRef.current;
    if (!vid) return;
    vid.muted = true;
    const p = vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => void 0);
    }
  }, [prefersReducedMotion, reelFailed]);

  useEffect(() => {
    if (prefersReducedMotion || !reelFailed) return;
    const interval = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, reelFailed]);

  useEffect(() => {
    if (prefersReducedMotion || !reelFailed) return;
    fallbackRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === slideIndex) {
        vid.muted = true;
        vid.currentTime = 0;
        const p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => void 0);
        }
      } else {
        vid.pause();
      }
    });
  }, [slideIndex, prefersReducedMotion, reelFailed]);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      <SiteHeader variant="overlay" />

      {/* Framed Architectural Hero Band + Hero Background Video + Anchored 4-Column KPI Bar */}
      <section
        aria-label="NireanGroup showcase"
        className="relative overflow-hidden border-b border-[#C9A24D] bg-[#0A0A0A] text-white"
      >
        {/* Static poster fallback layer (and sole background under prefers-reduced-motion) */}
        <img
          src={HERO_POSTER_URL}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Primary seamless 4-scene film production background video */}
        {!prefersReducedMotion && !reelFailed && (
          <video
            ref={reelRef}
            src={HERO_REEL_URL}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={HERO_POSTER_URL}
            onError={() => setReelFailed(true)}
            aria-label="Seamless 4-scene film production background sequence"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}

        {/* Fallback multi-clip sequence if primary reel is unavailable */}
        {!prefersReducedMotion &&
          reelFailed &&
          HERO_SLIDES.map((slide, idx) => (
            <video
              key={slide.id}
              ref={(el) => {
                fallbackRefs.current[idx] = el;
              }}
              src={slide.src}
              autoPlay={idx === 0}
              muted
              loop
              playsInline
              preload={idx === 0 ? "auto" : "metadata"}
              poster={slide.poster}
              onEnded={() => setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label={slide.label}
              aria-hidden={idx !== slideIndex}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                idx === slideIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}

        {/* Dark #0A0A0A contrast overlay with subtle Gold (#C9A24D) tint (>= 4.5:1 legibility) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 70% 65% at 50% 35%, rgba(201, 162, 77, 0.16), transparent 72%), linear-gradient(to bottom, rgba(10, 10, 10, 0.80) 0%, rgba(10, 10, 10, 0.72) 45%, rgba(10, 10, 10, 0.92) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 pt-12 pb-10 md:px-10 md:pt-18 md:pb-12">
          {/* Gold-Bordered Architectural Frame */}
          <div className="relative mx-auto max-w-5xl border border-[#C9A24D]/45 bg-[#0A0A0A]/60 px-6 py-12 text-center backdrop-blur-[2px] md:px-14 md:py-16">
            {/* Architectural Gold Corner Accents */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#C9A24D]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#C9A24D]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#C9A24D]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-5 w-5 border-r-2 border-b-2 border-[#C9A24D]"
            />

            <p className="inline-flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#C9A24D] uppercase md:text-xs">
              <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[#C9A24D]" />
              <span>International Literary, Film &amp; Television Agency</span>
              <span aria-hidden="true" className="inline-block h-[1px] w-7 bg-[#C9A24D]" />
            </p>

            <h1 className="mx-auto mt-6 max-w-3xl font-sans text-[clamp(2rem,4.3vw,3.65rem)] font-bold leading-[1.12] tracking-tight text-white">
              Great Books Belong on Screen.{" "}
              <span className="font-semibold text-[#C9A24D]">
                We Bridge the Divide.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#E5E5E5] md:text-base md:leading-7">
              NireanGroup partners with accomplished authors, estates, and publishers
              to place distinctive literary works with leading film studios,
              television networks, and international publishing houses.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
              <Link
                to="/film-and-tv"
                className="inline-flex h-12 items-center justify-center gap-2.5 border border-[#C9A24D] bg-[#C9A24D] px-7 text-xs font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#DFBA63] hover:bg-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
              >
                <span>Explore Film &amp; TV</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex h-12 items-center border border-[#C9A24D]/70 bg-[#0A0A0A]/50 px-6 text-xs font-semibold tracking-[0.18em] text-white uppercase whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#DFBA63] hover:bg-[#141414] hover:text-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
              >
                Discuss a Property
              </Link>
            </div>
          </div>

          {/* 4-Column Horizontal KPI Bar Anchored Along Bottom of Hero */}
          <div className="mx-auto mt-10 max-w-6xl border-t border-[#C9A24D]/35 pt-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#C9A24D]/35">
              {HERO_KPI_BAR.map((item) => (
                <div key={item.title} className="text-center lg:px-6">
                  <p className="font-sans text-base font-semibold tracking-tight text-white md:text-[17px]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-[#C9A24D]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Catalog 3-Column Luxury Showcase + Editorial Index */}
      <section
        aria-labelledby="catalog-showcase-heading"
        className="bg-[#FFFFFF] px-6 py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-10 flex flex-col gap-6 border-b border-[#0A0A0A]/12 pb-7 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="editorial-kicker">Represented Properties</p>
              <h2
                id="catalog-showcase-heading"
                className="mt-3 font-sans text-2xl font-semibold tracking-tight text-[#0A0A0A] md:text-4xl"
              >
                Selected Titles for Screen &amp; Global Rights
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="group"
                aria-label="Filter catalog by category"
                className="flex flex-wrap items-center gap-1 border border-[#0A0A0A]/12 bg-[#F7F6F2] p-1"
              >
                {CATALOG_FILTERS.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? "bg-[#0A0A0A] text-[#C9A24D]"
                          : "text-[#262626] hover:text-[#0A0A0A]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <Link
                to="/authors"
                className="text-xs font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#0A0A0A]"
              >
                Browse Author Roster →
              </Link>
            </div>
          </div>

          {/* Primary 3-Column Luxury Showcase Grid */}
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {showcaseBooks.map((book, idx) => (
              <motion.div
                key={book.slug}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.35,
                  delay: Math.min((idx % 3) * 0.05, 0.15),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  to={`/books/${book.slug}`}
                  className="group flex h-full flex-col border border-[#0A0A0A]/12 bg-[#FFFFFF] p-5 transition-colors duration-200 hover:border-[#C9A24D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-28 shrink-0 overflow-hidden border border-[#0A0A0A]/12 bg-[#141414] aspect-[2/3] sm:w-32">
                      <MediaImage
                        src={book.cover}
                        alt={`${book.title} by ${book.author}`}
                        loading={idx < 6 ? "eager" : "lazy"}
                        fallbackTitle={book.title}
                        className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6A1F] uppercase">
                        {book.category}
                      </p>
                      <h3 className="mt-2 line-clamp-3 font-sans text-lg font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#A88332]">
                        {book.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#262626]">by {book.author}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#0A0A0A]/10 pt-4 text-xs font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase transition-colors group-hover:text-[#A88332]">
                    <span>View Property</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#C9A24D] transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Editorial Index — Remaining Represented Catalog in 3-Column Luxury Grid */}
          {indexBooks.length > 0 && (
            <div className="mt-14 border-t border-[#C9A24D]/45 pt-12">
              <div className="mb-7 flex items-center justify-between">
                <h3 className="editorial-kicker">Complete Catalog Index</h3>
                <span className="tabular-nums text-xs font-medium text-[#262626]">
                  {filteredBooks.length} Titles
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {indexBooks.map((book, idx) => (
                  <motion.div
                    key={book.slug}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min((idx % 3) * 0.04, 0.12),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <Link
                      to={`/books/${book.slug}`}
                      className="group flex h-full items-center gap-4 border border-[#0A0A0A]/12 bg-[#F7F6F2]/55 p-3.5 transition-colors duration-200 hover:border-[#C9A24D] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A24D]"
                    >
                      <div className="w-16 shrink-0 overflow-hidden border border-[#0A0A0A]/12 bg-[#141414] aspect-[2/3]">
                        <MediaImage
                          src={book.cover}
                          alt={`${book.title} by ${book.author}`}
                          loading="lazy"
                          fallbackTitle={book.title}
                          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#8C6A1F] uppercase">
                          {book.category}
                        </p>
                        <h4 className="mt-1 line-clamp-2 font-sans text-sm font-semibold leading-snug text-[#0A0A0A] transition-colors group-hover:text-[#A88332]">
                          {book.title}
                        </h4>
                        <p className="mt-1 truncate text-xs text-[#262626]">
                          {book.author}
                        </p>
                      </div>

                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#C9A24D] transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Page to Screen Stewardship — Architectural Adaptation Statement */}
      <section
        aria-label="Page to Screen Stewardship"
        className="relative overflow-hidden border-y border-[#C9A24D] bg-[#0A0A0A] py-20 text-white md:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 70% at 50% 50%, rgba(201, 162, 77, 0.14), transparent 72%), linear-gradient(180deg, #0A0A0A 0%, #141414 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10">
          <p className="editorial-kicker-light justify-center">
            Page to Screen Stewardship
          </p>
          <h2 className="mt-5 font-sans text-2xl font-bold leading-snug tracking-tight text-white md:text-4xl">
            From Manuscript Architecture to Theatrical &amp; Episodic Production
          </h2>
          <span
            aria-hidden="true"
            className="mx-auto mt-6 block h-[2px] w-16 bg-[#C9A24D]"
          />
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#E5E5E5] md:text-base md:leading-7">
            NireanGroup guides every adaptation with disciplined option architecture,
            creative packaging, and global studio alignment—ensuring the author’s
            signature voice commands the screen.
          </p>
          <div className="mt-8">
            <Link
              to="/film-and-tv"
              className="inline-flex h-11 items-center gap-2.5 border border-[#C9A24D] bg-[#C9A24D] px-7 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:border-[#DFBA63] hover:bg-[#DFBA63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
            >
              <span>View Screening Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5 Author Testimonials — 2-Column Masonry / Staggered Grid on Warm Ivory (#F7F6F2) */}
      <section
        aria-labelledby="author-testimonials-heading"
        className="bg-[#F7F6F2] px-6 py-16 md:px-10 md:py-24"
      >
        <div className="mx-auto max-w-[1380px]">
          <div className="mb-12 max-w-2xl">
            <p className="editorial-kicker">Author Perspectives</p>
            <h2
              id="author-testimonials-heading"
              className="mt-3 font-sans text-3xl font-semibold leading-snug tracking-tight text-[#0A0A0A] md:text-4xl"
            >
              Trusted by Writers Whose Stories Travel Far Beyond the First Edition
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            {/* Left Column: 3 Testimonials */}
            <div className="space-y-8">
              {leftTestimonials.map((item, index) => {
                const authorRecord = AUTHORS.find((a) => a.slug === item.authorSlug);
                return (
                  <motion.article
                    key={item.authorSlug}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border border-[#C9A24D]/35 bg-[#FFFFFF] p-7 md:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="font-sans text-5xl font-bold leading-none text-[#C9A24D]"
                      >
                        “
                      </span>
                      <div className="h-16 w-16 shrink-0 overflow-hidden border border-[#C9A24D]/50 bg-[#141414]">
                        <MediaImage
                          src={authorRecord?.portrait}
                          alt={item.authorName}
                          fallbackTitle={item.authorName}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <blockquote className="mt-4 font-sans text-base leading-relaxed text-[#0A0A0A]">
                      “{item.quote}”
                    </blockquote>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
                      <div>
                        <h3 className="text-sm font-semibold text-[#0A0A0A]">
                          {item.authorName}
                        </h3>
                        <p className="mt-0.5 text-xs italic text-[#8C6A1F]">
                          {item.featuredTitle}
                        </p>
                      </div>

                      <Link
                        to={`/authors/${item.authorSlug}`}
                        className="inline-flex items-center gap-2 border border-[#C9A24D] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
                      >
                        <span>Read Author Bio</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Right Column: 2 Testimonials (Staggered Offset) */}
            <div className="space-y-8 md:pt-12">
              {rightTestimonials.map((item, index) => {
                const authorRecord = AUTHORS.find((a) => a.slug === item.authorSlug);
                return (
                  <motion.article
                    key={item.authorSlug}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="border border-[#C9A24D]/35 bg-[#FFFFFF] p-7 md:p-8"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="font-sans text-5xl font-bold leading-none text-[#C9A24D]"
                      >
                        “
                      </span>
                      <div className="h-16 w-16 shrink-0 overflow-hidden border border-[#C9A24D]/50 bg-[#141414]">
                        <MediaImage
                          src={authorRecord?.portrait}
                          alt={item.authorName}
                          fallbackTitle={item.authorName}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <blockquote className="mt-4 font-sans text-base leading-relaxed text-[#0A0A0A]">
                      “{item.quote}”
                    </blockquote>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A0A0A]/10 pt-5">
                      <div>
                        <h3 className="text-sm font-semibold text-[#0A0A0A]">
                          {item.authorName}
                        </h3>
                        <p className="mt-0.5 text-xs italic text-[#8C6A1F]">
                          {item.featuredTitle}
                        </p>
                      </div>

                      <Link
                        to={`/authors/${item.authorSlug}`}
                        className="inline-flex items-center gap-2 border border-[#C9A24D] px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-[#0A0A0A] uppercase whitespace-nowrap transition-colors hover:bg-[#C9A24D] hover:text-[#0A0A0A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A24D]"
                      >
                        <span>Read Author Bio</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
