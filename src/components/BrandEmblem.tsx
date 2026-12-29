import React from 'react';

interface BrandEmblemProps {
  size?: number;
  gradientId?: string;
}

export function BrandEmblem({ size = 46, gradientId = 'rosgungGold' }: BrandEmblemProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <rect
        x="28"
        y="3"
        width="35.35"
        height="35.35"
        rx="2.5"
        transform="rotate(45 28 3)"
        fill={`url(#${gradientId})`}
      />
      <rect
        x="28"
        y="8.5"
        width="27.58"
        height="27.58"
        rx="1.5"
        transform="rotate(45 28 8.5)"
        stroke="#FFF7E2"
        strokeOpacity="0.7"
        strokeWidth="1"
      />
      <path
        d="M28 16.5V37.5M21 24.5H35"
        stroke="#FFFDF5"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="28"
          y1="3"
          x2="63.35"
          y2="38.35"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E2C374" />
          <stop offset="0.55" stopColor="#C89F3C" />
          <stop offset="1" stopColor="#B18426" />
        </linearGradient>
      </defs>
    </svg>
  );
}

