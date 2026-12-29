import React from 'react';
import { PRODUCTS, PRODUCT_MAP } from '@/data/products';
import { ProductDetailClient } from './ProductDetailClient';

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCT_MAP[slug] || PRODUCTS[0];

  return <ProductDetailClient product={product} />;
}

