import React from 'react';

interface BrandEmblemProps {
  size?: number;
  gradientId?: string;
}

export function BrandEmblem({ size = 52 }: BrandEmblemProps) {
  return (
    <img
      src="/images/logo.png"
      alt="Sacramental Drink - PT Rosgung Sukses Makmur"
      width={size}
      height={size}
      className="brand-emblem-img"
    />
  );
}
