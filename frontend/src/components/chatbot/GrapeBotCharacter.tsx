"use client";

import React from "react";

export type BotMood =
  | "sleep"
  | "wake"
  | "idle"
  | "walk"
  | "boost"
  | "dizzy"
  | "wave"
  | "dance"
  | "peek"
  | "stretch"
  | "bye";

interface GrapeBotCharacterProps {
  mood: BotMood;
  facingLeft?: boolean;
  className?: string;
}

/**
 * Articulated SVG GrapeC mascot modeled directly on the new uploaded artwork:
 * green leaf + brown stem, purple dome head, white headphones, expressive visor
 * screen (sleep / blink / wink / peek / dance / dizzy spirals), waving hand,
 * sleek white-and-purple robot torso with shoulder pads & belt, white-and-purple
 * boots with walking cycle, dual jetpack boosters, and cartoon orbiting dizzy stars.
 */
export function GrapeBotCharacter({
  mood,
  facingLeft = false,
  className = "h-24 w-24",
}: GrapeBotCharacterProps) {
  const isSleeping = mood === "sleep";
  const isDizzy = mood === "dizzy";
  const isBoost = mood === "boost";
  const isWalk = mood === "walk";
  const isDance = mood === "dance";
  const isPeek = mood === "peek";
  const isStretch = mood === "stretch";
  const isWaving = mood === "wave" || mood === "wake" || mood === "bye" || isDance;
  const isWink = mood === "wake" || mood === "idle" || mood === "wave";

  return (
    <svg
      viewBox="0 0 220 245"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        transform: facingLeft ? "scaleX(-1)" : "scaleX(1)",
        transition: "transform 0.22s ease",
        overflow: "visible",
      }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="gb-grape" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#c94af0" />
          <stop offset="0.45" stopColor="#7c05b8" />
          <stop offset="1" stopColor="#32005f" />
        </radialGradient>
        <linearGradient id="gb-leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.1" stopColor="#94da18" />
          <stop offset="1" stopColor="#3d7a10" />
        </linearGradient>
        <linearGradient id="gb-visor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#340a52" />
          <stop offset="1" stopColor="#160224" />
        </linearGradient>
        <linearGradient id="gb-flame" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.35" stopColor="#a6ff52" />
          <stop offset="0.7" stopColor="#b93bf5" />
          <stop offset="1" stopColor="rgba(101,0,168,0)" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse
        cx="110"
        cy="226"
        rx={isBoost ? 26 : 42}
        ry={isBoost ? 5 : 7}
        fill="#6500a8"
        opacity={isBoost ? 0.12 : 0.22}
      />

      {/* Sleeping Zzz floating bubbles */}
      {isSleeping && (
        <g>
          <text x="150" y="72" fill="#6500a8" fontSize="16" fontWeight="800" className="gb-z1">
            z
          </text>
          <text x="165" y="54" fill="#6500a8" fontSize="20" fontWeight="800" className="gb-z2">
            Z
          </text>
          <text x="184" y="34" fill="#69b82b" fontSize="15" fontWeight="800" className="gb-z3">
            z
          </text>
        </g>
      )}

      {/* Happy floating music notes while dancing silently */}
      {isDance && (
        <g>
          <text x="30" y="64" fill="#6500a8" fontSize="20" fontWeight="800" className="gb-note-1">
            ♪
          </text>
          <text x="176" y="54" fill="#69b82b" fontSize="18" fontWeight="800" className="gb-note-2">
            ♫
          </text>
        </g>
      )}

      {/* Cartoon elliptical dizzy star track behind head (subtle dotted ring) */}
      {isDizzy && (
        <ellipse
          cx="110"
          cy="26"
          rx="58"
          ry="15"
          fill="none"
          stroke="#d9b8f2"
          strokeWidth="1.6"
          strokeDasharray="4 6"
          opacity="0.7"
        />
      )}

      {/* Back-half orbiting dizzy stars (drawn behind head for 3D cartoon look) */}
      {isDizzy && (
        <g className="gb-star-orbit-a">
          <path
            d="M0 -10L2.8 -3.2L10 -2.2L4.6 2.8L6 10L0 6.3L-6 10L-4.6 2.8L-10 -2.2L-2.8 -3.2Z"
            fill="#ffd426"
            stroke="#c99300"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* Body wrapper with mood animation */}
      <g
        className={
          isSleeping
            ? "gb-body-sleep"
            : isBoost
              ? "gb-body-boost"
              : isWalk
                ? "gb-body-walk"
                : isDizzy
                  ? "gb-body-dizzy"
                  : isDance
                    ? "gb-body-dance"
                    : isStretch
                      ? "gb-body-stretch"
                      : "gb-body-idle"
        }
      >
        {/* Left Leg + Boot */}
        <g className={isWalk ? "gb-leg-l" : isDance ? "gb-dance-leg-l" : ""}>
          <rect x="81" y="182" width="18" height="20" rx="7" fill="#fff" stroke="#6500a8" strokeWidth="2.5" />
          <path d="M71 214c0-13 9-20 20-20s17 7 17 20c0 5-3 7-8 7H76c-3 0-5-2-5-7z" fill="#fff" stroke="#6500a8" strokeWidth="2.6" />
          <path d="M73 213c2-7 8-11 16-11s14 4 16 11H73z" fill="#6500a8" opacity="0.92" />
          {isBoost && (
            <path d="M78 221l10 42 10-42z" fill="url(#gb-flame)" className="gb-flame" />
          )}
        </g>

        {/* Right Leg + Boot */}
        <g className={isWalk ? "gb-leg-r" : isDance ? "gb-dance-leg-r" : ""}>
          <rect x="121" y="182" width="18" height="20" rx="7" fill="#fff" stroke="#6500a8" strokeWidth="2.5" />
          <path d="M112 214c0-13 7-20 17-20s20 7 20 20c0 5-2 7-5 7h-24c-5 0-8-2-8-7z" fill="#fff" stroke="#6500a8" strokeWidth="2.6" />
          <path d="M114 213c2-7 8-11 16-11s14 4 16 11h-32z" fill="#6500a8" opacity="0.92" />
          {isBoost && (
            <path d="M122 221l10 42 10-42z" fill="url(#gb-flame)" className="gb-flame gb-flame-delay" />
          )}
        </g>

        {/* Left Arm */}
        <g className={isWalk ? "gb-arm-r" : isStretch ? "gb-arm-stretch-r" : isDance ? "gb-arm-dance-r" : ""}>
          <path d="M140 137c18 10 28 24 27 38" stroke="#2d0250" strokeWidth="13" strokeLinecap="round" />
          <path d="M148 144c10 7 16 16 17 24" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
          <circle cx="141" cy="136" r="11" fill="url(#gb-grape)" stroke="#510085" strokeWidth="2" />
          <ellipse cx="137" cy="132" rx="4" ry="2.2" transform="rotate(-30 137 132)" fill="#fff" opacity="0.45" />
          <circle cx="163" cy="166" r="8" fill="#7c05b8" stroke="#510085" strokeWidth="1.6" />
          <circle cx="168" cy="178" r="11" fill="#fff" stroke="#6500a8" strokeWidth="2.5" />
          <path d="M161 178c0 5 14 5 14 0" stroke="#c9b4dc" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Right Arm (waving hand!) */}
        <g className={isWaving ? "gb-arm-wave" : isWalk ? "gb-arm-l" : isStretch ? "gb-arm-stretch-l" : ""}>
          <path d="M80 137c-18-2-30-16-34-30" stroke="#2d0250" strokeWidth="13" strokeLinecap="round" />
          <path d="M72 135c-11-3-19-12-22-21" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
          <circle cx="79" cy="136" r="11" fill="url(#gb-grape)" stroke="#510085" strokeWidth="2" />
          <ellipse cx="75" cy="132" rx="4" ry="2.2" transform="rotate(-30 75 132)" fill="#fff" opacity="0.45" />
          <circle cx="52" cy="120" r="8" fill="#7c05b8" stroke="#510085" strokeWidth="1.6" />
          <circle cx="43" cy="108" r="12" fill="#fff" stroke="#6500a8" strokeWidth="2.5" />
          <circle cx="34" cy="98" r="4" fill="#fff" stroke="#6500a8" strokeWidth="2" />
          <circle cx="41" cy="93" r="4" fill="#fff" stroke="#6500a8" strokeWidth="2" />
          <circle cx="49" cy="95" r="4" fill="#fff" stroke="#6500a8" strokeWidth="2" />
          <circle cx="53" cy="102" r="3.5" fill="#fff" stroke="#6500a8" strokeWidth="2" />
          {isWaving && (
            <g fill="#7c05b8">
              <path d="M22 90l-8-7 3-3 7 8z" />
              <path d="M28 82l-3-10 4-1 2 10z" />
            </g>
          )}
        </g>

        {/* Sleek White & Purple Robot Torso (matching new uploaded mascot!) */}
        <g>
          {/* Neck */}
          <rect x="96" y="122" width="28" height="10" rx="5" fill="#32005f" />
          {/* Pelvis / lower hip */}
          <path
            d="M82 174h56c-1 13-11 20-28 20s-27-7-28-20z"
            fill="#ffffff"
            stroke="#6500a8"
            strokeWidth="2.5"
          />
          <path
            d="M94 176l16 14 16-14"
            fill="none"
            stroke="#d9c6eb"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Purple waist belt */}
          <rect
            x="83"
            y="163"
            width="54"
            height="13"
            rx="6"
            fill="url(#gb-grape)"
            stroke="#510085"
            strokeWidth="2"
          />
          <ellipse cx="99" cy="167" rx="10" ry="2.2" fill="#fff" opacity="0.28" />
          {/* Smooth rounded white chest plate */}
          <path
            d="M78 142c0-11 11-16 32-16s32 5 32 16c0 12-5 24-11 26H89c-6-2-11-14-11-26z"
            fill="#ffffff"
            stroke="#6500a8"
            strokeWidth="2.6"
          />
          {/* Soft chest sheen */}
          <ellipse cx="98" cy="138" rx="13" ry="5" transform="rotate(-12 98 138)" fill="#f3ecfa" opacity="0.85" />
          <path d="M84 157c16 5 36 5 52 0" fill="none" stroke="#e4d6f2" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Head Assembly */}
        <g className={isSleeping ? "gb-head-sleep" : isDizzy ? "gb-head-dizzy" : isPeek ? "gb-head-peek" : ""}>
          {/* Stem */}
          <path
            d="M114 48C114 34 123 19 144 15C150 15 151 22 146 25C133 28 125 36 123 50Z"
            fill="#562210"
          />
          {/* Leaf */}
          <g className={isSleeping ? "" : "gb-leaf-sway"}>
            <path
              d="M42 52C57 30 66 13 96 15C113 18 118 36 116 54C96 58 76 41 42 52Z"
              fill="url(#gb-leaf)"
            />
            <path
              d="M45 51C70 30 92 28 114 48"
              fill="none"
              stroke="#b4f035"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Left & Right Headphone Ears */}
          <ellipse cx="48" cy="88" rx="11" ry="20" fill="#fff" stroke="#6500a8" strokeWidth="2.6" />
          <ellipse cx="45" cy="88" rx="5" ry="12" fill="#7c05b8" />
          <ellipse cx="172" cy="88" rx="11" ry="20" fill="#fff" stroke="#6500a8" strokeWidth="2.6" />
          <ellipse cx="175" cy="88" rx="5" ry="12" fill="#7c05b8" />

          {/* Dome Helmet */}
          <path
            d="M55 82C55 56 79 42 110 42C141 42 165 56 165 82V94C165 117 142 130 110 130C78 130 55 117 55 94V82Z"
            fill="url(#gb-grape)"
            stroke="#510085"
            strokeWidth="2.2"
          />
          {/* White Bezel */}
          <rect
            x="55"
            y="60"
            width="110"
            height="68"
            rx="28"
            fill="#ffffff"
            stroke="#6500a8"
            strokeWidth="3"
          />
          {/* Glossy Visor Screen */}
          <rect x="64" y="69" width="92" height="50" rx="20" fill="url(#gb-visor)" />
          <path d="M76 75c14-3 36-3 56-1" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.22" />

          {/* Cheek Blushes */}
          <ellipse cx="80" cy="106" rx="6" ry="3" fill="#ff84d8" opacity="0.55" />
          <ellipse cx="140" cy="106" rx="6" ry="3" fill="#ff84d8" opacity="0.55" />

          {/* Expressive Eyes & Mouth */}
          {isSleeping ? (
            <g stroke="#f0d9ff" strokeWidth="3.5" strokeLinecap="round" fill="none">
              <path d="M80 94c3 5 11 5 14 0" />
              <path d="M126 94c3 5 11 5 14 0" />
              <circle cx="110" cy="106" r="3" fill="#f7a8e0" stroke="none" />
            </g>
          ) : isDizzy ? (
            <g stroke="#ffe066" strokeWidth="3" strokeLinecap="round" fill="none">
              <g className="gb-spiral-spin-l">
                <path d="M87 92m-7 0a7 7 0 1 0 14 0a4 4 0 1 0 -8 0a2 2 0 1 0 4 0" />
              </g>
              <g className="gb-spiral-spin-r">
                <path d="M133 92m-7 0a7 7 0 1 0 14 0a4 4 0 1 0 -8 0a2 2 0 1 0 4 0" />
              </g>
              <path d="M100 108q5-4 10 0t10 0" stroke="#f7a8e0" strokeWidth="2.8" />
            </g>
          ) : isBoost ? (
            <g>
              <ellipse cx="87" cy="90" rx="8" ry="10" fill="#ffffff" />
              <ellipse cx="133" cy="90" rx="8" ry="10" fill="#ffffff" />
              <circle cx="89" cy="87" r="3" fill="#a6ff52" />
              <circle cx="135" cy="87" r="3" fill="#a6ff52" />
              <path d="M98 105c4 10 20 10 24 0z" fill="#ff9fe0" />
            </g>
          ) : isDance ? (
            <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round" fill="none">
              <path d="M79 94c3-7 11-7 14 0" />
              <path d="M127 94c3-7 11-7 14 0" />
              <path d="M98 103c4 10 20 10 24 0z" fill="#ffa3e1" stroke="none" />
            </g>
          ) : (
            <g className={isPeek ? "gb-eyes-look" : ""}>
              <ellipse cx="87" cy="91" rx="8.5" ry="10.5" fill="#ffffff" className="gb-eye-blink" />
              {isWink ? (
                <path
                  d="M140 84l-13 7 13 7"
                  stroke="#ffffff"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              ) : (
                <ellipse cx="133" cy="91" rx="8.5" ry="10.5" fill="#ffffff" className="gb-eye-blink" />
              )}
              <path d="M99 102c3 11 19 11 22 0z" fill="#ffa3e1" />
            </g>
          )}
        </g>
      </g>

      {/* Front orbiting cartoon stars (travel around elliptical crown halo!) */}
      {isDizzy && (
        <>
          <g className="gb-star-orbit-b">
            <path
              d="M0 -9L2.5 -2.8L9 -2L4.2 2.5L5.4 9L0 5.7L-5.4 9L-4.2 2.5L-9 -2L-2.5 -2.8Z"
              fill="#c94af0"
              stroke="#6500a8"
              strokeWidth="1.2"
            />
          </g>
          <g className="gb-star-orbit-c">
            <path
              d="M0 -8L2.2 -2.5L8 -1.8L3.7 2.2L4.8 8L0 5L-4.8 8L-3.7 2.2L-8 -1.8L-2.2 -2.5Z"
              fill="#69b82b"
              stroke="#3f7812"
              strokeWidth="1.1"
            />
          </g>
          <g className="gb-star-orbit-d">
            <path
              d="M0 -7.5L2 -2.3L7.5 -1.6L3.4 2L4.4 7.5L0 4.6L-4.4 7.5L-3.4 2L-7.5 -1.6L-2 -2.3Z"
              fill="#fff3a1"
              stroke="#d9a600"
              strokeWidth="1"
            />
          </g>
        </>
      )}
    </svg>
  );
}
