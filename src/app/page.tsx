'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { RevealSection } from '@/components/RevealSection';

export default function HomePage() {
  const { t } = useStore();

  return (
    <main className="container">
      {/* Hero Banner */}
      <RevealSection className="hero-section">
        <div className="hero-banner">
          <h1 className="sr-only">Sacramental Drink Grande - Premium 50 Cups Pack</h1>
          <img
            src="/images/Contoh-Banner.png"
            alt="Sacramental Drink Grande - Premium 50 Cups Pack"
            className="hero-banner-img"
          />
        </div>
      </RevealSection>

      {/* Daftar Produk Unggulan */}
      <RevealSection id="products" className="products-section" delay={1}>
        <div className="product-grid">
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.slug}
              slug={product.slug}
              name={product.name}
              image={product.images[0]}
              price={product.price}
              status={product.status}
            />
          ))}
        </div>
      </RevealSection>

      {/* Kategori Produk */}
      <RevealSection className="category-section" ariaLabelledBy="kategori-heading">
        <div className="section-divider-title">
          <h2 id="kategori-heading">{t.categoryHeading}</h2>
        </div>
        <div className="category-grid">
          <Link href="/products?category=hosti" className="category-pill pill-outline">
            {t.catHosti}
          </Link>
          <Link href="/products?category=perjamuan-kudus" className="category-pill pill-maroon">
            {t.catCommunion}
          </Link>
          <Link
            href="/products?category=sacramental-drink-grande"
            className="category-pill pill-outline"
          >
            {t.catGrande}
          </Link>
          <Link href="/products?category=lainnya" className="category-pill pill-gold">
            {t.catOthers}
          </Link>
        </div>
      </RevealSection>

      {/* Tentang Perusahaan */}
      <RevealSection id="about" className="about-section">
        <h2 className="about-heading">PT Rosgung Sukses Makmur</h2>
        <div className="about-columns">
          <div>
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh
              euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim
              veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea
              commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit
              esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et
              accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue
              duis dolore te feugait nulla facilisi.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh
              euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim
              veniam, quis nostrud exerci tation.
            </p>
          </div>
          <div>
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh
              euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim
              veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea
              commodo consequat. Duis autem vel eum iriure dolor in hendrerit in vulputate velit
              esse molestie consequat, vel illum dolore eu feugiat nulla facilisis at vero eros et
              accumsan et iusto odio dignissim qui blandit praesent luptatum zzril delenit augue
              duis dolore te feugait nulla facilisi.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh
              euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Kutipan Ayat */}
      <RevealSection className="quote-section">
        <p className="quote-text">{t.quoteText}</p>
        <p className="quote-ref">{t.quoteRef}</p>
      </RevealSection>
    </main>
  );
}

