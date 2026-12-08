import { useEffect } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { HomePage } from "@/src/pages/HomePage";
import { BookDetailPage } from "@/src/pages/BookDetailPage";
import { AuthorsPage } from "@/src/pages/AuthorsPage";
import { AuthorDetailPage } from "@/src/pages/AuthorDetailPage";
import { AgentsPage } from "@/src/pages/AgentsPage";
import { AgentDetailPage } from "@/src/pages/AgentDetailPage";
import { InternationalRightsPage } from "@/src/pages/InternationalRightsPage";
import { FilmTvPage } from "@/src/pages/FilmTvPage";
import { SubmissionsPage } from "@/src/pages/SubmissionsPage";
import { AboutUsPage } from "@/src/pages/AboutUsPage";
import { ContactPage } from "@/src/pages/ContactPage";
import { PrivacyPolicyPage, TermsAndConditionsPage } from "@/src/pages/LegalPages";
import { PageShell } from "@/src/components/PageShell";

function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <PageShell
      kicker="404"
      title="Page Not Found"
      subtitle="The page you requested could not be found."
    >
      <div className="max-w-xl py-8">
        <p className="text-base leading-relaxed text-[#262626]">
          Please return to the NireanGroup home page or use the navigation menu to
          browse our catalog, authors, and team.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-11 items-center border border-[#C9A24D] bg-[#C9A24D] px-6 text-xs font-semibold tracking-[0.16em] text-[#0A0A0A] uppercase transition-colors hover:bg-[#DFBA63]"
        >
          Return Home
        </Link>
      </div>
    </PageShell>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutUsPage />} />
          <Route path="/authors" element={<AuthorsPage />} />
          <Route path="/authors/:slug" element={<AuthorDetailPage />} />
          <Route path="/books/:slug" element={<BookDetailPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          <Route path="/agents/:slug" element={<AgentDetailPage />} />
          <Route path="/international-rights" element={<InternationalRightsPage />} />
          <Route path="/film-and-tv" element={<FilmTvPage />} />
          <Route path="/submissions" element={<SubmissionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditionsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
