'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CATALOG_ITEMS, CategorySlug } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { RevealSection } from '@/components/RevealSection';

const VALID_CATEGORIES: CategorySlug[] = [
  'hosti',
  'perjamuan-kudus',
  'sacramental-drink-grande',
  'lainnya',
];

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useStore();

  const categoryParam = searchParams.get('category') as CategorySlug | null;
  const searchQuery = (searchParams.get('q') || '').trim();

  const initialCategory: CategorySlug =
    categoryParam && VALID_CATEGORIES.includes(categoryParam) ? categoryParam : 'hosti';

  const [activeCategory, setActiveCategory] = useState<CategorySlug>(initialCategory);
  const [isSwitching, setIsSwitching] = useState(false);

  useEffect(() => {
    if (categoryParam && VALID_CATEGORIES.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    }
  }, [categoryParam]);

  const tabs: { slug: CategorySlug; label: string }[] = [
    { slug: 'hosti', label: t.catHosti },
    { slug: 'perjamuan-kudus', label: t.catCommunion },
    { slug: 'sacramental-drink-grande', label: t.catGrande },
    { slug: 'lainnya', label: t.catOthers },
  ];

  function handleSelectCategory(slug: CategorySlug) {
    if (slug === activeCategory && !searchQuery) return;
    setIsSwitching(true);
    setTimeout(() => {
      setActiveCategory(slug);
      setIsSwitching(false);
    }, 140);
    router.replace(`/products?category=${slug}`, { scroll: false });
  }

  function handleResetSearch() {
    router.replace(`/products?category=${activeCategory}`, { scroll: false });
  }

  const visibleItems = useMemo(() => {
    if (searchQuery) {
      const needle = searchQuery.toLowerCase();
      return CATALOG_ITEMS.filter((item) => {
        const haystack = `${item.name} ${item.pack} ${item.status} ${item.price}`.toLowerCase();
        return haystack.includes(needle);
      });
    }
    return CATALOG_ITEMS.filter((item) => item.categories.includes(activeCategory));
  }, [activeCategory, searchQuery]);

  return (
    <main className="container catalog-main">
      {/* Tab Kategori Produk */}
      <RevealSection as="nav" className="category-tabs-nav" ariaLabel="Filter Kategori Produk">
        <div className="category-tabs" role="tablist">
          {tabs.map((tab) => {
            const isSelected = !searchQuery && activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`category-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => handleSelectCategory(tab.slug)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </RevealSection>

      {/* Katalog Produk (3 Baris x 4 Kolom) */}
      <RevealSection id="products" className="catalog-section" ariaLabel="Daftar Produk" delay={1}>
        {searchQuery && (
          <div className="search-filter-bar">
            <span className="search-filter-text">
              {t.searchResultPrefix} &ldquo;{searchQuery}&rdquo; ({visibleItems.length})
            </span>
            <button type="button" className="search-filter-reset" onClick={handleResetSearch}>
              {t.resetSearch}
            </button>
          </div>
        )}

        <div className={`product-grid catalog-grid${isSwitching ? ' is-switching' : ''}`}>
          {visibleItems.map((item) => (
            <ProductCard
              key={item.id}
              slug={item.slug}
              name={item.name}
              image={item.image}
              price={item.price}
              status={item.status}
            />
          ))}
        </div>

        {visibleItems.length === 0 && (
          <p className="search-empty">
            {t.searchEmpty} &ldquo;{searchQuery}&rdquo;
          </p>
        )}
      </RevealSection>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<main className="container catalog-main" />}>
      <ProductsContent />
    </Suspense>
  );
}

