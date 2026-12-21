import React from "react";

/**
 * Crisp light Jitter UI Elements illustration in #f5f5f5, #7a40ed, #f5ff63, #29a9ff, and #19171c.
 */
export function EditorialHeroArt() {
  return (
    <div className="w-full max-w-[540px] mx-auto select-none">
      <svg
        viewBox="0 0 560 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        aria-hidden="true"
      >
        {/* Outer Light Canvas Tile */}
        <rect
          x="16"
          y="16"
          width="528"
          height="408"
          rx="32"
          fill="#F5F5F5"
          stroke="#D7D7DB"
          strokeWidth="1.5"
        />

        {/* Subtle Grid Dots */}
        <circle cx="56" cy="52" r="4" fill="#D7D7DB" />
        <circle cx="72" cy="52" r="4" fill="#D7D7DB" />
        <circle cx="88" cy="52" r="4" fill="#D7D7DB" />

        {/* Top-Right Acid-Yellow Floating Pill Tag */}
        <rect x="356" y="38" width="160" height="32" rx="16" fill="#F5FF63" />
        <circle cx="376" cy="54" r="5" fill="#19171C" />
        <rect x="390" y="50" width="104" height="8" rx="4" fill="#19171C" />

        {/* Main White UI Card (Problem Statement Preview) */}
        <rect
          x="44"
          y="90"
          width="284"
          height="214"
          rx="22"
          fill="#FFFFFF"
          stroke="#D7D7DB"
          strokeWidth="1.5"
        />

        {/* Violet Tag inside Main Card */}
        <rect x="64" y="112" width="104" height="24" rx="12" fill="#7A40ED" />
        <rect x="78" y="121" width="76" height="6" rx="3" fill="#FFFFFF" />

        {/* Card Headline & Subtext Bars */}
        <rect x="64" y="152" width="212" height="14" rx="7" fill="#19171C" />
        <rect x="64" y="176" width="168" height="10" rx="5" fill="#D7D7DB" />
        <rect x="64" y="196" width="234" height="10" rx="5" fill="#F2F1F3" />

        {/* 5-Stage Progress Bar inside Main Card */}
        <rect x="64" y="226" width="244" height="8" rx="4" fill="#F2F1F3" />
        <rect x="64" y="226" width="154" height="8" rx="4" fill="#7A40ED" />
        <circle cx="68" cy="230" r="8" fill="#7A40ED" />
        <circle cx="144" cy="230" r="8" fill="#7A40ED" />
        <circle cx="220" cy="230" r="8" fill="#FFFFFF" stroke="#7A40ED" strokeWidth="3" />
        <circle cx="300" cy="230" r="8" fill="#F2F1F3" stroke="#D7D7DB" strokeWidth="2" />

        {/* Primary Black Pill Action inside Card */}
        <rect x="64" y="256" width="112" height="30" rx="15" fill="#19171C" />
        <rect x="86" y="268" width="68" height="6" rx="3" fill="#FFFFFF" />
        <rect x="188" y="256" width="96" height="30" rx="15" fill="#F2F1F3" />
        <rect x="206" y="268" width="60" height="6" rx="3" fill="#6E6E73" />

        {/* Top-Right Blue Analytics Card */}
        <rect
          x="348"
          y="90"
          width="168"
          height="148"
          rx="22"
          fill="#29A9FF"
        />
        <rect x="368" y="112" width="76" height="20" rx="10" fill="#19171C" fillOpacity="0.14" />
        <rect x="380" y="119" width="52" height="6" rx="3" fill="#19171C" />
        {/* Mini Bar Chart */}
        <rect x="372" y="182" width="18" height="34" rx="6" fill="#FFFFFF" fillOpacity="0.65" />
        <rect x="398" y="164" width="18" height="52" rx="6" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="424" y="148" width="18" height="68" rx="6" fill="#19171C" />
        <rect x="450" y="170" width="18" height="46" rx="6" fill="#F5FF63" />
        <rect x="476" y="158" width="18" height="58" rx="6" fill="#FFFFFF" />

        {/* Bottom-Right Violet Mentor Card */}
        <rect
          x="348"
          y="256"
          width="168"
          height="136"
          rx="22"
          fill="#7A40ED"
        />
        <circle cx="384" cy="292" r="16" fill="#F5FF63" />
        <path
          d="M377 292L382 297L392 287"
          stroke="#19171C"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="410" y="284" width="84" height="8" rx="4" fill="#FFFFFF" />
        <rect x="410" y="298" width="58" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.65" />
        <rect x="368" y="330" width="128" height="40" rx="14" fill="#FFFFFF" fillOpacity="0.18" />
        <rect x="382" y="346" width="96" height="8" rx="4" fill="#FFFFFF" />

        {/* Bottom-Left Team Stack Card */}
        <rect
          x="44"
          y="320"
          width="284"
          height="72"
          rx="20"
          fill="#FFFFFF"
          stroke="#D7D7DB"
          strokeWidth="1.5"
        />
        <circle cx="80" cy="356" r="16" fill="#7A40ED" />
        <circle cx="102" cy="356" r="16" fill="#29A9FF" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="124" cy="356" r="16" fill="#F5FF63" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="154" y="346" width="104" height="9" rx="4.5" fill="#19171C" />
        <rect x="154" y="362" width="72" height="7" rx="3.5" fill="#97979B" />
        <rect x="272" y="342" width="38" height="28" rx="14" fill="#F2F1F3" />
        <path
          d="M287 356H296M296 356L292 352M296 356L292 360"
          stroke="#19171C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
