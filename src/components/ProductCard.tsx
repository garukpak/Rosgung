'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

interface ProductCardProps {
  slug: string;
  name: string;
  image: string;
  price: string;
  status: string;
}

export function ProductCard({ slug, name, image, price, status }: ProductCardProps) {
  const { t } = useStore();

  return (
    <Link href={`/products/${slug}`} className="product-card">
      <div className="product-thumb">
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        <p className="product-pack">{t.pack50}</p>
        <div className="product-meta">
          <span className="product-price">{price}</span>
          <span className="product-status">{status}</span>
        </div>
      </div>
    </Link>
  );
}

