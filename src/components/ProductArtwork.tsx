import React, { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface ProductArtworkProps {
  imageUrl: string;
  title: string;
  category: string;
  className?: string;
}

export const ProductArtwork: React.FC<ProductArtworkProps> = ({
  imageUrl,
  title,
  category,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (imageUrl === 'svg:fruit-notifier') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#081744] ${className}`}
        aria-label={title}
      >
        {/* Radial Sunburst Rays matching Roblox Blox Fruits gamepass icons */}
        <div
          className="absolute inset-0 opacity-65"
          style={{
            background:
              'repeating-conic-gradient(from 0deg at 50% 50%, rgba(14, 165, 233, 0.25) 0deg 12deg, rgba(6, 15, 48, 0.85) 12deg 24deg)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.28) 0%, rgba(10, 22, 60, 0.45) 55%, rgba(6, 12, 34, 0.92) 100%)',
          }}
        />

        <svg
          viewBox="0 0 320 240"
          className="relative h-full w-full max-w-[300px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Glowing Golden/Cyan Gamepass Outer Ring */}
          <circle
            cx="160"
            cy="120"
            r="78"
            stroke="url(#gpRing)"
            strokeWidth="5"
          />
          <circle
            cx="160"
            cy="120"
            r="68"
            stroke="rgba(56, 189, 248, 0.45)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Radar Sweep */}
          <path
            d="M160 120 L214 66 A76 76 0 0 1 236 120 Z"
            fill="url(#notifierSweep)"
            opacity="0.65"
          />

          {/* Boxy Cartoon Blox Fruit Cube */}
          <g transform="translate(118, 78)">
            {/* Stem */}
            <path
              d="M42 4 C42 -8 54 -12 62 -6"
              stroke="#4ADE80"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <ellipse cx="64" cy="-6" rx="8" ry="4" fill="#22C55E" stroke="#090D16" strokeWidth="2.5" />

            {/* Cube Front/Body */}
            <rect
              x="8"
              y="10"
              width="68"
              height="66"
              rx="14"
              fill="url(#bloxFruitCube)"
              stroke="#090D16"
              strokeWidth="4"
            />
            {/* Top Highlight */}
            <path
              d="M20 18 H64"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Swirl markings */}
            <path
              d="M20 34 C25 28 32 32 28 38"
              stroke="#BAE6FD"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M54 58 C60 52 66 56 62 64"
              stroke="#DDD6FE"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Cute Cartoon Eyes */}
            <ellipse cx="30" cy="46" rx="6" ry="7.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="2.5" />
            <ellipse cx="54" cy="46" rx="6" ry="7.5" fill="#FFFFFF" stroke="#090D16" strokeWidth="2.5" />
            <circle cx="31" cy="46" r="2.5" fill="#090D16" />
            <circle cx="55" cy="46" r="2.5" fill="#090D16" />
            {/* Smile */}
            <path
              d="M36 58 Q42 63 48 58"
              stroke="#090D16"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* Radar Ping Dot */}
          <circle cx="216" cy="82" r="6" fill="#FACC15" stroke="#090D16" strokeWidth="2" />
          <circle cx="216" cy="82" r="12" stroke="#FACC15" strokeOpacity="0.5" strokeWidth="2" />

          <defs>
            <linearGradient id="gpRing" x1="82" y1="42" x2="238" y2="198" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id="notifierSweep" x1="160" y1="120" x2="236" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FACC15" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="bloxFruitCube" x1="8" y1="10" x2="76" y2="76" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (!imageUrl || hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E1B42] via-[#0B122B] to-[#171232] p-4 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
          <Gamepad2 className="h-6 w-6" />
        </div>
        <span className="line-clamp-1 text-xs font-medium text-zinc-400">{category}</span>
        <span className="line-clamp-2 text-sm font-semibold text-zinc-200">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={imageUrl}
      alt={title}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-contain ${className}`}
    />
  );
};
