import { memo } from "react";

function EnergyGlyph({ seed, frame }) {
  return (
    <svg
      className="h-full w-full animate-energy-pulse text-sky-electric"
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="aura" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#12fff7" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#f9d423" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#d4145a" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      <g
        transform={`translate(60,60) rotate(${(frame % 180) * 2})`}
        stroke="url(#aura)"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      >
        {seed.map((value, index) => {
          const radius = 12 + (value * (index + 1)) % 32;
          return (
            <circle
              key={index}
              r={radius}
              opacity={0.65 - index * 0.05}
              strokeDasharray={`${((radius * Math.PI) / 3).toFixed(2)} ${((radius * Math.PI) / 1.2).toFixed(2)}`}
            />
          );
        })}
      </g>
      <g transform="translate(60,60)">
        {[0, 120, 240].map((angle) => (
          <g key={angle} transform={`rotate(${angle + frame * 1.6})`}>
            <path
              d="M0 -40 L6 -12 L0 -6 L-6 -12 Z"
              fill="url(#aura)"
              opacity="0.85"
              transform={`scale(${1 + Math.sin((frame + angle) / 48) * 0.08})`}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default memo(EnergyGlyph);
