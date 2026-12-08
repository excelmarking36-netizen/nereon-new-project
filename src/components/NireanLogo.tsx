interface NireanLogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

/**
 * Bespoke horizontal lockup for NireanGroup (100% transparent background).
 * - Minimalist Gold (#C9A24D) open-book-to-cinema-frame emblem on the left.
 * - Typography: Bold Poppins ("NireanGroup" — #FFFFFF on black, #0A0A0A on white)
 *   with "FILM & LITERARY RIGHTS" cleanly underneath.
 */
export function NireanLogo({ variant = "dark", compact = false }: NireanLogoProps) {
  const isDark = variant === "dark";
  const emblemStroke = "#C9A24D";
  const innerApertureStroke = isDark ? "#DFBA63" : "#A88332";
  const primaryTitleColor = isDark ? "#FFFFFF" : "#0A0A0A";
  const descriptorColor = isDark ? "#C9A24D" : "#A88332";

  return (
    <span className="inline-flex items-center gap-3 bg-transparent select-none whitespace-nowrap shrink-0">
      {/* Minimalist Gold Open-Book-to-Cinema-Frame Emblem */}
      <svg
        viewBox="0 0 60 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={
          compact
            ? "h-8 w-12 shrink-0"
            : "h-9 w-[54px] shrink-0 md:h-10 md:w-[60px]"
        }
      >
        {/* Left open book page curving smoothly from the central spine */}
        <path
          d="M5 31.5C11 28.8 18 28.8 24.5 31V9C18 6.8 11 6.8 5 9.5V31.5Z"
          stroke={emblemStroke}
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner folio contours on the book page */}
        <path
          d="M9.5 14.5C13.8 13.1 18.2 13.2 21.5 14.2"
          stroke={emblemStroke}
          strokeWidth="1.3"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
        <path
          d="M9.5 20.5C13.8 19.1 18.2 19.2 21.5 20.2"
          stroke={emblemStroke}
          strokeWidth="1.3"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />

        {/* Widescreen 16:9 cinema frame extending seamlessly from the book spine */}
        <path
          d="M24.5 9H55V31H24.5"
          stroke={emblemStroke}
          strokeWidth="1.85"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Inner widescreen projection aperture */}
        <rect
          x="29.5"
          y="13.5"
          width="20.5"
          height="13"
          stroke={innerApertureStroke}
          strokeWidth="1.3"
          strokeOpacity="0.88"
        />
      </svg>

      {/* Horizontal Bold Poppins Wordmark Lockup */}
      <span className="flex flex-col items-start text-left leading-none">
        <span
          className={
            compact
              ? "font-sans text-[1.15rem] font-bold tracking-[-0.02em]"
              : "font-sans text-[1.3rem] font-bold tracking-[-0.02em] md:text-[1.45rem]"
          }
          style={{ color: primaryTitleColor }}
        >
          NireanGroup
        </span>

        <span
          className="mt-1 font-sans text-[0.5625rem] font-semibold tracking-[0.22em] uppercase md:text-[0.625rem]"
          style={{ color: descriptorColor }}
        >
          FILM &amp; LITERARY RIGHTS
        </span>
      </span>
    </span>
  );
}
