export const AGENCY_INFO = {
  name: "NireanGroup",
  domain: "nireangroup.com",
  url: "https://www.nireangroup.com/",
  tagline: "Film & Literary Rights",
  emails: {
    general: "info@nireangroup.com",
    rights: "rights@nireangroup.com",
    queries: "queries@nireangroup.com",
  },
  address: "134 Lantana Dr, Hockessin, DE 19707",
  copyright: "© NireanGroup 2026. All Rights Reserved.",
};

export interface HeroSlide {
  id: string;
  src: string;
  poster: string;
  label: string;
}

export const HERO_REEL_URL = "/assets/hero/hero-reel.mp4";
export const HERO_POSTER_URL = "/assets/hero/hero-poster.jpg";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "dolly-crew",
    src: "https://orrivane-group.ai.studio/assets/aistudio/16082177_4096_2160_30fps_6d6d873b.mp4",
    poster: HERO_POSTER_URL,
    label: "Film crew guiding a cinema camera along wooden dolly tracks",
  },
  {
    id: "studio-set",
    src: "https://orrivane-group.ai.studio/assets/aistudio/16082141_4096_2160_30fps_e93b4f36.mp4",
    poster: HERO_POSTER_URL,
    label: "Cinematographer and crew preparing a studio dolly shot",
  },
  {
    id: "live-camera",
    src: "https://orrivane-group.ai.studio/assets/aistudio/19205434-uhd_3840_2160_30fps_cdd666ba.mp4",
    poster: HERO_POSTER_URL,
    label: "Camera operator framing a scene on monitor under stage lighting",
  },
  {
    id: "director-cue",
    src: "https://orrivane-group.ai.studio/assets/aistudio/8089126-uhd_4096_2160_25fps_a69d7ff7.mp4",
    poster: HERO_POSTER_URL,
    label: "Director reviewing script notes beside a cinema camera operator on set",
  },
];

export interface AuthorTestimonial {
  authorSlug: string;
  authorName: string;
  featuredTitle: string;
  quote: string;
}

export const AUTHOR_TESTIMONIALS: AuthorTestimonial[] = [
  {
    authorSlug: "xan-kaur",
    authorName: "Xan Kaur",
    featuredTitle: "When Devils Sing",
    quote:
      "NireanGroup understood the atmospheric pulse of my novel from our very first conversation. They placed my work before producers who respected every cultural nuance on the page.",
  },
  {
    authorSlug: "trang-thanh-tran",
    authorName: "Trang Thanh Tran",
    featuredTitle: "She Is a Haunting",
    quote:
      "Navigating option agreements and international translation deals can feel overwhelming, yet NireanGroup kept every stage transparent, calm, and fiercely protective of my creative voice.",
  },
  {
    authorSlug: "zoe-chance-ph-d",
    authorName: "Zoe Chance, Ph.D.",
    featuredTitle: "Influence Is Your Superpower",
    quote:
      "Bringing research-driven nonfiction into global publishing and unscripted media requires rare strategic poise. Their rights team opened doors across continents without compromising the book's rigor.",
  },
  {
    authorSlug: "taylor-j-larue",
    authorName: "Taylor J. LaRue",
    featuredTitle: "Steelborn",
    quote:
      "From foreign editions to early studio pitch decks, NireanGroup treated my trilogy like a flagship universe. Their editorial clarity and deal-making discipline elevated every partnership.",
  },
  {
    authorSlug: "spencer-wolff",
    authorName: "Spencer Wolff",
    featuredTitle: "Reported Nonfiction & Documentary Works",
    quote:
      "As a filmmaker and writer, I look for representation that grasps both narrative architecture and production realities. NireanGroup bridges publishing and screen development seamlessly.",
  },
];

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/authors", label: "Authors" },
  { to: "/agents", label: "Team" },
  { to: "/international-rights", label: "International Rights" },
  { to: "/film-and-tv", label: "Television & Film" },
  { to: "/submissions", label: "Submissions" },
  { to: "/contact", label: "Contact" },
] as const;
