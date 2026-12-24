import React from "react";

interface GrapeMarkProps {
  className?: string;
  idPrefix?: string;
}

const GRAPES: Array<[number, number, number]> = [
  [880, 303, 80],
  [617, 310, 78],
  [752, 305, 79],
  [675, 408, 76],
  [821, 408, 72],
  [751, 505, 74],
];

/**
 * Vector grape cluster mark faithfully matching the uploaded official GrapeC logo,
 * including the curved stem, glossy leaf, bitten grape crescent, and two accent dots.
 */
export function GrapeMark({ className = "h-9 w-9", idPrefix = "gclogo" }: GrapeMarkProps) {
  const gradP = `${idPrefix}-p`;
  const gradL = `${idPrefix}-l`;
  const maskId = `${idPrefix}-bite`;

  return (
    <svg
      viewBox="450 95 570 495"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradP} cx="0.35" cy="0.28" r="0.8">
          <stop offset="0" stopColor="#c13be8" />
          <stop offset="0.44" stopColor="#7c05b8" />
          <stop offset="1" stopColor="#260638" />
        </radialGradient>
        <linearGradient id={gradL} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.15" stopColor="#8fd414" />
          <stop offset="1" stopColor="#3f7812" />
        </linearGradient>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="730" y="153" width="300" height="300">
          <rect x="730" y="153" width="300" height="300" fill="#fff" />
          <circle cx="952" cy="262" r="50" fill="#000" />
        </mask>
      </defs>
      <path
        d="M740 250C740 170 780 120 838 107C858 108 858 134 844 140C800 150 773 180 765 250Z"
        fill="#4a1c10"
      />
      <path
        d="M458 257C515 195 525 108 640 110C725 118 740 190 742 262C660 275 580 205 458 257Z"
        fill={`url(#${gradL})`}
      />
      <path
        d="M462 255C560 170 650 165 738 240"
        fill="none"
        stroke="#a6e22e"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {GRAPES.map(([cx, cy, r], i) => (
        <g key={i} mask={i === 0 ? `url(#${maskId})` : undefined}>
          <circle cx={cx} cy={cy} r={r} fill={`url(#${gradP})`} />
          <ellipse
            cx={cx - 26}
            cy={cy - 38}
            rx="26"
            ry="12"
            transform={`rotate(-35 ${cx - 26} ${cy - 38})`}
            fill="#fff"
            opacity="0.45"
          />
        </g>
      ))}
      <circle cx="980" cy="276" r="10" fill="#c158e8" />
      <circle cx="972" cy="312" r="9" fill="#d387f0" />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  idPrefix?: string;
}

export function BrandLogo({
  variant = "light",
  showTagline = false,
  idPrefix = "hdr",
}: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <GrapeMark className="h-9 w-9 shrink-0 transition-transform duration-300 group-hover:scale-105" idPrefix={idPrefix} />
      <span className="flex flex-col leading-none">
        <img
          src="/brand/grapec-wordmark.webp"
          alt="GrapeC"
          width={106}
          height={26}
          className={`h-[22px] w-auto object-contain object-left ${
            variant === "dark" ? "brightness-0 invert" : ""
          }`}
        />
        {showTagline && (
          <span
            className={`mt-1.5 flex items-center gap-1.5 font-brand text-[8.5px] font-semibold tracking-[0.22em] uppercase ${
              variant === "dark" ? "text-lavender-deep/85" : "text-muted"
            }`}
          >
            <span className={`h-px w-3 ${variant === "dark" ? "bg-green" : "bg-plum/40"}`} />
            <span>Digital Service Company</span>
          </span>
        )}
      </span>
    </span>
  );
}
