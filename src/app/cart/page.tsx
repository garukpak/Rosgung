'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  formatIDR,
  formatRp,
  formatWeight,
  PROTECTION_FEE,
} from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

export default function CartPage() {
  const router = useRouter();
  const {
    lang,
    t,
    cartItems,
    extraProtection,
    setExtraProtection,
    updateCartItemQty,
    removeCartItem,
  } = useStore();

  const summary = useMemo(() => {
    const hasItems = cartItems.length > 0;
    let itemsTotal = 0;
    let totalWeightKg = 0;
    let hasPreOrder = false;

    cartItems.forEach((item) => {
      itemsTotal += item.unitPrice * item.quantity;
      totalWeightKg += (item.weightKg || 0.1) * item.quantity;
      if (item.status.toLowerCase().includes('pre order')) {
        hasPreOrder = true;
      }
    });

    const protectionFee = hasItems && extraProtection ? PROTECTION_FEE : 0;
    return {
      hasItems,
      itemsTotal,
      totalWeightKg,
      hasPreOrder,
      protectionFee,
      grandSubtotal: itemsTotal + protectionFee,
    };
  }, [cartItems, extraProtection]);

  return (
    <main className="container cart-main">
      <RevealSection className="cart-layout">
        {/* Kolom Kiri: Daftar Barang & Proteksi Kemasan */}
        <div className="cart-left">
          <div className="cart-heading-row">
            <Link href="/products" className="cart-back-btn" aria-label="Kembali ke Produk">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </Link>
            <svg
              className="cart-heading-icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            <h1 className="cart-heading">{t.cartPageTitle}</h1>
          </div>

          {summary.hasItems ? (
            <>
              <div className="cart-table-head" aria-hidden="true">
                <span>{t.cartColProduct}</span>
                <span className="cart-col-center">{t.cartColQty}</span>
                <span className="cart-col-right">{t.cartColSubtotal}</span>
              </div>

              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <article key={item.id} className="cart-item">
                    <div className="cart-item-product">
                      <Link href={`/products/${item.slug}`} className="cart-item-thumb">
                        <img src={item.image} alt={item.name} />
                      </Link>
                      <div className="cart-item-info">
                        <Link href={`/products/${item.slug}`} className="cart-item-name">
                          {item.name}
                        </Link>
                        <div className="cart-item-meta">
                          <p>{lang === 'en' ? t.pack50 : item.pack}</p>
                          <p>
                            {t.cartStatusPrefix} {item.status}
                          </p>
                          <button
                            type="button"
                            className="cart-item-remove"
                            onClick={() => removeCartItem(item.id)}
                          >
                            {t.cartRemoveItem}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="cart-item-qty">
                      <div className="pdp-qty-control">
                        <button
                          type="button"
                          className="pdp-qty-btn"
                          aria-label="Kurangi jumlah"
                          onClick={() => updateCartItemQty(item.id, item.quantity - 1)}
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
                          className="pdp-qty-input"
                          value={item.quantity}
                          min={1}
                          max={999}
                          inputMode="numeric"
                          aria-label={`Jumlah ${item.name}`}
                          onChange={(e) =>
                            updateCartItemQty(item.id, parseInt(e.target.value, 10))
                          }
                        />
                        <button
                          type="button"
                          className="pdp-qty-btn"
                          aria-label="Tambah jumlah"
                          onClick={() => updateCartItemQty(item.id, item.quantity + 1)}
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

                    <div className="cart-item-subtotal">
                      {formatIDR(item.unitPrice * item.quantity)}
                    </div>
                  </article>
                ))}
              </div>

              <div className="cart-extras">
                <div className="cart-weight-row">
                  <span>{t.cartTotalWeight}</span>
                  <strong>{formatWeight(summary.totalWeightKg)}</strong>
                </div>

                <label className="cart-protection-box" htmlFor="cart-protection-checkbox">
                  <input
                    type="checkbox"
                    id="cart-protection-checkbox"
                    className="cart-protection-input"
                    checked={extraProtection}
                    onChange={(e) => setExtraProtection(e.target.checked)}
                  />
                  <span className="cart-radio-indicator" aria-hidden="true" />
                  <span className="cart-protection-copy">
                    <span className="cart-protection-title">{t.cartProtectionTitle}</span>
                    <span className="cart-protection-desc">{t.cartProtectionDesc1}</span>
                    <span className="cart-protection-desc">{t.cartProtectionDesc2}</span>
                  </span>
                  <span className="cart-protection-price">{formatRp(PROTECTION_FEE)}</span>
                </label>
              </div>
            </>
          ) : (
            <div className="cart-empty-state">
              <p>{t.cartEmptyText}</p>
              <Link href="/products" className="cart-continue-btn">
                {t.cartStartShopping}
              </Link>
            </div>
          )}
        </div>

        {/* Kolom Kanan: Ringkasan Pesanan */}
        <aside className="cart-summary" aria-labelledby="cart-summary-heading">
          <h2 className="cart-summary-heading" id="cart-summary-heading">
            {t.cartSummaryTitle}
          </h2>

          <div className="cart-summary-group">
            <div className="cart-summary-row">
              <span>{t.cartOrderCount}</span>
              <span>{cartItems.length}</span>
            </div>
            <div className="cart-summary-row">
              <span>{t.cartProtectionLabel}</span>
              <span>{formatRp(summary.protectionFee)}</span>
            </div>
          </div>

          <div className="cart-summary-group">
            <div className="cart-summary-row cart-summary-subtotal">
              <span>{t.cartColSubtotal}</span>
              <span>{formatRp(summary.grandSubtotal)}</span>
            </div>
          </div>

          <div className="cart-summary-group">
            <div className="cart-summary-row">
              <span>{t.cartProductionEst}</span>
              <span>
                {summary.hasItems
                  ? summary.hasPreOrder
                    ? t.cartEstPreOrder
                    : t.cartEstReady
                  : '-'}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="cart-next-btn"
            disabled={!summary.hasItems}
            onClick={() => router.push('/order-detail')}
          >
            {t.cartNextBtn}
          </button>
        </aside>
      </RevealSection>
    </main>
  );
}

