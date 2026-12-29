'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { t, addToCart, openAddCartModal } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isFadingImg, setIsFadingImg] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);

  const activeImage = product.images[activeImageIdx] || product.images[0];

  function sanitizeQty(val: number): number {
    if (Number.isNaN(val) || val < 1) return 1;
    if (val > 999) return 999;
    return Math.floor(val);
  }

  function handleThumbClick(idx: number) {
    if (!product.images[idx] || idx === activeImageIdx) return;
    setIsFadingImg(true);
    setTimeout(() => {
      setActiveImageIdx(idx);
      setIsFadingImg(false);
    }, 130);
  }

  function handleAddToCart() {
    const cleanQty = sanitizeQty(quantity);
    setQuantity(cleanQty);
    addToCart(product, cleanQty);
    openAddCartModal();
  }

  function handleBuyNow() {
    const cleanQty = sanitizeQty(quantity);
    setQuantity(cleanQty);
    addToCart(product, cleanQty);
    router.push('/cart');
  }

  return (
    <main className="container pdp-main">
      <RevealSection className="pdp-layout">
        {/* Kolom Kiri: Gambar Utama + 3 Thumbnail Samping */}
        <div className="pdp-gallery">
          <div className="pdp-main-image">
            <img
              src={activeImage}
              alt={product.name}
              className={isFadingImg ? 'is-fading' : undefined}
            />
          </div>
          <div className="pdp-thumbs" role="list" aria-label="Galeri Foto Produk">
            {[0, 1, 2].map((idx) => {
              const imgSrc = product.images[idx];
              const isEmpty = !imgSrc;
              const isActive = !isEmpty && idx === activeImageIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  className={`pdp-thumb-btn${isActive ? ' is-active' : ''}${
                    isEmpty ? ' is-empty' : ''
                  }`}
                  aria-label={`Foto Produk ${idx + 1}`}
                  onClick={() => handleThumbClick(idx)}
                  disabled={isEmpty}
                >
                  {imgSrc && <img src={imgSrc} alt={`${product.name} ${idx + 1}`} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Kolom Kanan: Info, Jumlah, Tombol Aksi, Deskripsi & Detail */}
        <div className="pdp-info">
          <h1 className="pdp-title">{product.name}</h1>
          <p className="pdp-price">{product.price}</p>

          <div className="pdp-status-block">
            <span className="pdp-field-label">{t.pdpStatusLabel}</span>
            <p className="pdp-status-value">{product.status}</p>
          </div>

          <div className="pdp-qty-row">
            <label htmlFor="pdp-qty-input" className="pdp-qty-label">
              {t.pdpQtyLabel}
            </label>
            <div className="pdp-qty-control">
              <button
                type="button"
                className="pdp-qty-btn"
                aria-label="Kurangi jumlah"
                onClick={() => setQuantity((q) => sanitizeQty(q - 1))}
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="2" y1="6" x2="10" y2="6" />
                </svg>
              </button>
              <input
                type="number"
                id="pdp-qty-input"
                className="pdp-qty-input"
                value={quantity}
                min={1}
                max={999}
                inputMode="numeric"
                aria-label="Jumlah pesanan"
                onChange={(e) => setQuantity(sanitizeQty(parseInt(e.target.value, 10)))}
              />
              <button
                type="button"
                className="pdp-qty-btn"
                aria-label="Tambah jumlah"
                onClick={() => setQuantity((q) => sanitizeQty(q + 1))}
              >
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <line x1="6" y1="2" x2="6" y2="10" />
                  <line x1="2" y1="6" x2="10" y2="6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="pdp-actions">
            <button type="button" className="pdp-btn pdp-btn-cart" onClick={handleAddToCart}>
              {t.pdpAddToCart}
            </button>
            <button type="button" className="pdp-btn pdp-btn-buy" onClick={handleBuyNow}>
              {t.pdpBuyNow}
            </button>
          </div>

          <div className="pdp-section">
            <h2 className="pdp-section-heading">{t.pdpDescHeading}</h2>
            <p className="pdp-desc-text">{product.description}</p>
          </div>

          <div className="pdp-section">
            <h2 className="pdp-section-heading">{t.pdpDetailHeading}</h2>
            <ul className="pdp-detail-list">
              {product.details.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ul>
            <p className="pdp-origin">{product.origin}</p>
          </div>

          <div className="pdp-accordion">
            <button
              type="button"
              className="pdp-accordion-trigger"
              aria-expanded={isAccordionOpen}
              aria-controls="pdp-extra-content"
              onClick={() => setIsAccordionOpen((prev) => !prev)}
            >
              <span className="sr-only">{t.pdpExtraLabel}</span>
              <svg
                className="pdp-accordion-caret"
                width="9"
                height="6"
                viewBox="0 0 10 6"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M0 0.5L5 5.5L10 0.5H0Z" />
              </svg>
            </button>
            {isAccordionOpen && (
              <div className="pdp-accordion-body" id="pdp-extra-content">
                <p>{t.pdpExtraNote}</p>
              </div>
            )}
          </div>
        </div>
      </RevealSection>
    </main>
  );
}

