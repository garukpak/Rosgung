'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useStore } from '@/context/StoreContext';

export function MobileDrawer() {
  const pathname = usePathname();
  const { lang, t, setLang, isDrawerOpen, closeDrawer } = useStore();
  const isProductsActive = pathname === '/products' || pathname.startsWith('/products/');

  return (
    <>
      <div
        className={`mobile-nav-backdrop${isDrawerOpen ? ' is-visible' : ''}`}
        hidden={!isDrawerOpen}
        onClick={closeDrawer}
      />
      <aside
        className={`mobile-nav-drawer${isDrawerOpen ? ' is-open' : ''}`}
        id="mobile-nav-drawer"
        aria-label="Menu Mobile"
        aria-hidden={!isDrawerOpen}
      >
        <div className="mobile-nav-header">
          <span className="mobile-nav-brand">{t.menuTitle}</span>
          <button
            className="mobile-nav-close"
            type="button"
            aria-label="Tutup Menu"
            onClick={closeDrawer}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="mobile-nav-links" aria-label="Navigasi Mobile">
          <Link
            href="/products"
            className={`mobile-nav-link${isProductsActive ? ' is-active' : ''}`}
            onClick={closeDrawer}
          >
            {t.navProducts}
          </Link>
          <Link href="/#about" className="mobile-nav-link" onClick={closeDrawer}>
            {t.navAbout}
          </Link>
          <a href="#contact" className="mobile-nav-link" onClick={closeDrawer}>
            {t.navContact}
          </a>
        </nav>

        <div className="mobile-nav-lang">
          <span className="mobile-nav-label">{t.langLabel}</span>
          <div className="mobile-lang-switch" role="group" aria-label="Pilihan Bahasa">
            <button
              type="button"
              className={`mobile-lang-btn${lang === 'id' ? ' is-selected' : ''}`}
              onClick={() => setLang('id')}
            >
              Indonesia
            </button>
            <button
              type="button"
              className={`mobile-lang-btn${lang === 'en' ? ' is-selected' : ''}`}
              onClick={() => setLang('en')}
            >
              English
            </button>
          </div>
        </div>

        <div className="mobile-nav-footer">
          <p className="mobile-nav-cs-title">{t.csTitle}</p>
          <p>{t.csHours}</p>
          <p>
            <a href="tel:+62813323893999">0813 3238 93999</a>
          </p>
        </div>
      </aside>
    </>
  );
}

