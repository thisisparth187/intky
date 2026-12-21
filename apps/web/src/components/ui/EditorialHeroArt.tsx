import React from "react";

/**
 * Glossy dark-glass workspace illustration in Midnight Black, White, and Orange.
 */
export function EditorialHeroArt() {
  return (
    <div className="w-full max-w-[540px] mx-auto select-none">
      <svg
        viewBox="0 0 560 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="orangeGlow" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stopColor="#FF6B2C" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="glassCard" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Subtle ambient orange horizon glow */}
        <circle cx="280" cy="210" r="210" fill="url(#orangeGlow)" />

        {/* Arched glass backdrop */}
        <path
          d="M44 410V172C44 89.1573 111.157 22 194 22H350C432.843 22 500 89.1573 500 172V410H44Z"
          fill="url(#glassCard)"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1.5"
        />

        {/* Inner window pane */}
        <path
          d="M68 310V176C68 107.964 123.164 52 191.2 52H292V310H68Z"
          fill="rgba(255,255,255,0.03)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />
        <ellipse cx="145" cy="118" rx="34" ry="12" fill="rgba(255,255,255,0.08)" />
        <ellipse cx="222" cy="148" rx="26" ry="9" fill="rgba(255,255,255,0.06)" />
        <path
          d="M68 260C120 228 190 242 292 220V310H68V260Z"
          fill="rgba(255,255,255,0.05)"
        />

        {/* Glossy architectural shelves */}
        <rect
          x="308"
          y="54"
          width="166"
          height="256"
          fill="rgba(255,255,255,0.02)"
          stroke="rgba(255,255,255,0.1)"
        />
        <line x1="308" y1="126" x2="474" y2="126" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <line x1="308" y1="200" x2="474" y2="200" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
        <line x1="308" y1="274" x2="474" y2="274" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />

        {/* Books & orange focal accents */}
        <rect x="326" y="74" width="14" height="50" rx="2" fill="rgba(255,255,255,0.22)" />
        <rect x="344" y="84" width="12" height="40" rx="2" fill="#FF6B2C" />
        <rect x="360" y="78" width="16" height="46" rx="2" fill="rgba(255,255,255,0.12)" />

        {/* Minimal globe */}
        <circle cx="426" cy="94" r="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" />
        <path
          d="M416 84C422 86 424 94 420 102C428 104 436 98 438 90"
          stroke="#FF6B2C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect x="418" y="114" width="16" height="10" fill="rgba(255,255,255,0.25)" />

        {/* Middle shelf binders */}
        <rect x="324" y="146" width="18" height="52" rx="2" fill="rgba(255,255,255,0.16)" />
        <rect x="346" y="146" width="18" height="52" rx="2" fill="rgba(255,255,255,0.3)" />
        <rect x="368" y="152" width="16" height="46" rx="2" fill="#FF6B2C" />

        {/* Minimal desk lamp */}
        <path d="M418 176L425 148H447L454 176H418Z" fill="#FF6B2C" />
        <rect x="434" y="176" width="4" height="22" fill="rgba(255,255,255,0.5)" />
        <rect x="424" y="194" width="24" height="5" rx="2" fill="rgba(255,255,255,0.5)" />

        {/* Desk surface */}
        <rect x="44" y="310" width="456" height="14" rx="4" fill="rgba(255,255,255,0.16)" />
        <rect x="74" y="324" width="12" height="86" fill="rgba(255,255,255,0.10)" />
        <rect x="454" y="324" width="12" height="86" fill="rgba(255,255,255,0.10)" />

        {/* Chair */}
        <path
          d="M204 226C204 216 212 208 222 208H244C250 208 254 214 252 220L234 316H168C158 316 150 308 150 298V290H204V226Z"
          fill="rgba(255,255,255,0.14)"
        />
        <path
          d="M168 316L154 408M234 316L252 408"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Person */}
        <path d="M164 294L112 316L106 392H128L138 332L194 318" fill="#1F1F1F" />
        <path
          d="M180 182C180 164 196 152 214 156L242 162C256 166 264 180 260 196L240 292H172L180 182Z"
          fill="#FFFFFF"
        />
        <circle cx="212" cy="124" r="24" fill="#D4A383" />
        <path
          d="M190 116C190 100 204 92 220 94C234 96 240 108 236 122C226 116 206 114 190 116Z"
          fill="#141414"
        />
        <path
          d="M196 184L154 242L120 250"
          stroke="#FFFFFF"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M120 250L104 252"
          stroke="#D4A383"
          strokeWidth="12"
          strokeLinecap="round"
        />

        {/* Glowing laptop */}
        <path d="M56 310H126L116 260H64L56 310Z" fill="#262626" stroke="rgba(255,255,255,0.3)" />
        <rect x="66" y="306" width="84" height="5" rx="2" fill="#FF6B2C" />

        {/* Potted plant */}
        <rect x="404" y="362" width="38" height="48" rx="4" fill="#FF6B2C" opacity="0.9" />
        <path
          d="M423 362C423 336 402 324 396 306C414 312 422 330 423 362Z"
          fill="rgba(255,255,255,0.6)"
        />
        <path
          d="M423 362C423 332 444 318 452 298C434 306 424 328 423 362Z"
          fill="rgba(255,255,255,0.85)"
        />
      </svg>
    </div>
  );
}
