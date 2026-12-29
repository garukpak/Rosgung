'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PRODUCTS } from '@/data/products';
import { useStore } from '@/context/StoreContext';

export function SearchPanel() {
  const router = useRouter();
  const { t, isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const trimmed = query.trim();

  const matches = useMemo(() => {
    if (!trimmed) return [];
    const needle = trimmed.toLowerCase();
    return PRODUCTS.filter((p) => {
      const haystack = `${p.name} ${p.pack} ${p.status} ${p.price}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [trimmed]);

  function handleSelectProduct(slug: string) {
    closeSearch();
    setQuery('');
    router.push(`/products/${slug}`);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!trimmed) return;
    closeSearch();
    if (matches.length === 1) {
      router.push(`/products/${matches[0].slug}`);
    } else {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    }
    setQuery('');
  }

  return (
    <>
      <div
        className={`search-backdrop${isSearchOpen ? ' is-visible' : ''}`}
        hidden={!isSearchOpen}
        onClick={closeSearch}
      />
      <section
        className={`search-panel${isSearchOpen ? ' is-open' : ''}`}
        id="site-search-panel"
        aria-label="Pencarian Produk"
        aria-hidden={!isSearchOpen}
      >
        <div className="search-panel-inner">
          <form className="search-form" role="search" onSubmit={handleSubmit}>
            <svg
              className="search-input-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              placeholder={t.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            {trimmed.length > 0 && (
              <button
                type="button"
                className="search-clear-btn"
                aria-label="Hapus pencarian"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="search-close-btn"
              aria-label="Tutup Pencarian"
              onClick={closeSearch}
            >
              {t.searchClose}
            </button>
          </form>

          <div className="search-results" aria-live="polite">
            {trimmed && matches.length === 0 && (
              <p className="search-empty">
                {t.searchEmpty} &ldquo;{trimmed}&rdquo;
              </p>
            )}
            {matches.map((item) => (
              <button
                key={item.slug}
                type="button"
                className="search-result-item"
                onClick={() => handleSelectProduct(item.slug)}
              >
                <span>
                  <span className="search-result-name">{item.name}</span>
                  <span className="search-result-sub">
                    {t.pack50} &bull; {item.status}
                  </span>
                </span>
                <span className="search-result-price">{item.price}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

