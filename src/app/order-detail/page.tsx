'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatRp, formatWeight, PROTECTION_FEE } from '@/data/products';
import { DEFAULT_ADDRESSES, SHIPPING_OPTIONS } from '@/data/checkout';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

export default function OrderDetailPage() {
  const router = useRouter();
  const {
    t,
    cartItems,
    extraProtection,
    deliveryArea,
    setDeliveryArea,
    selectedAddress,
    setSelectedAddressId,
    selectedShipping,
    setSelectedShippingId,
  } = useStore();

  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  const summary = useMemo(() => {
    let totalItems = 0;
    let totalWeightKg = 0;
    let itemsTotal = 0;

    cartItems.forEach((item) => {
      totalItems += item.quantity;
      totalWeightKg += (item.weightKg || 0.1) * item.quantity;
      itemsTotal += item.unitPrice * item.quantity;
    });

    const protectionFee = cartItems.length > 0 && extraProtection ? PROTECTION_FEE : 0;

    return {
      orderCount: cartItems.length,
      totalItems,
      totalWeightKg,
      protectionFee,
      subtotal: itemsTotal + protectionFee,
    };
  }, [cartItems, extraProtection]);

  const availableShippings = useMemo(
    () => SHIPPING_OPTIONS.filter((opt) => opt.area === 'all' || opt.area === deliveryArea),
    [deliveryArea]
  );

  const featuredShipping = availableShippings.find((s) => s.featured);
  const gridShippings = availableShippings.filter((s) => !s.featured);

  return (
    <main className="container order-detail-main">
      {/* 1. Ringkasan Pesanan Box */}
      <RevealSection className="order-summary-box" ariaLabelledBy="order-summary-title">
        <h1 className="order-summary-title" id="order-summary-title">
          {t.orderSummaryTitle}
        </h1>

        <div className="order-summary-grid">
          {/* Kolom 1: Pesanan */}
          <div className="order-summary-col">
            <h2 className="order-col-heading">{t.orderGroupTitle}</h2>
            <div className="order-kv-row">
              <span>{t.cartOrderCount}</span>
              <span>{summary.orderCount}</span>
            </div>
            <div className="order-kv-row">
              <span>{t.cartProtectionLabel}</span>
              <span>
                {extraProtection ? t.yesLabel : t.noLabel} / {formatRp(summary.protectionFee)}
              </span>
            </div>
          </div>

          {/* Kolom 2: Jumlah Barang, Berat Total & Subtotal */}
          <div className="order-summary-col order-summary-col-mid">
            <div className="order-kv-colon-row">
              <span>{t.orderTotalItems}</span>
              <span className="order-colon">:</span>
              <span className="order-val-right">{summary.totalItems}</span>
            </div>
            <div className="order-kv-colon-row">
              <span>{t.orderTotalWeightLabel}</span>
              <span className="order-colon">:</span>
              <span className="order-val-right">{formatWeight(summary.totalWeightKg)}</span>
            </div>
            <div className="order-kv-colon-row order-kv-subtotal">
              <span>{t.cartColSubtotal}</span>
              <span className="order-colon">:</span>
              <span className="order-val-right">{formatRp(summary.subtotal)}</span>
            </div>
          </div>

          {/* Kolom 3: Waktu Produksi */}
          <div className="order-summary-col">
            <h2 className="order-col-heading">{t.orderProductionTitle}</h2>
            <div className="order-kv-row">
              <span>{t.orderReadyDateLabel}</span>
              <strong>29 Oktober 2027</strong>
            </div>
            <p className="order-muted-note">{t.orderExcludeShipping}</p>
          </div>
        </div>
      </RevealSection>

      {/* 2. Detail Pengiriman */}
      <RevealSection className="shipping-detail-section" ariaLabelledBy="shipping-detail-title" delay={1}>
        <h2 className="shipping-detail-title" id="shipping-detail-title">
          {t.shippingDetailTitle}
        </h2>

        {/* Tab Area Pengiriman */}
        <div className="shipping-area-tabs" role="tablist" aria-label="Area Pengiriman">
          <button
            type="button"
            role="tab"
            aria-selected={deliveryArea === 'dki'}
            className={`shipping-area-tab${deliveryArea === 'dki' ? ' is-active' : ''}`}
            onClick={() => setDeliveryArea('dki')}
          >
            {t.areaDki}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={deliveryArea === 'luar-dki'}
            className={`shipping-area-tab${deliveryArea === 'luar-dki' ? ' is-active' : ''}`}
            onClick={() => setDeliveryArea('luar-dki')}
          >
            {t.areaOutsideDki}
          </button>
        </div>

        {/* Alamat dan Info Pengiriman */}
        <div className="shipping-address-block">
          <div className="shipping-block-header">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <h3>{t.addressHeading}</h3>
          </div>

          <div className="shipping-address-body">
            <div className="shipping-address-copy">
              <p className="shipping-address-street">{selectedAddress.street}</p>
              <p className="shipping-address-phone">{selectedAddress.phone}</p>
              <p className="shipping-address-note">
                <strong>{t.additionalInfoLabel}</strong> {selectedAddress.note}
              </p>
            </div>
            <button
              type="button"
              className="shipping-change-btn"
              onClick={() => setIsAddressModalOpen(true)}
            >
              {t.changeBtn}
            </button>
          </div>
        </div>

        {/* Pilih Metode Pengiriman */}
        <div className="shipping-methods-block">
          <div className="shipping-block-header">
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="1" y="3" width="15" height="13" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <h3>{t.selectShippingHeading}</h3>
          </div>

          {/* Baris Featured (Premium Shipment + Catatan Jabodetabek) */}
          {featuredShipping && (
            <div className="shipping-featured-row">
              <label
                className={`shipping-option-card${
                  selectedShipping.id === featuredShipping.id ? ' is-selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name="shipping-method"
                  className="shipping-radio-input"
                  checked={selectedShipping.id === featuredShipping.id}
                  onChange={() => setSelectedShippingId(featuredShipping.id)}
                />
                <span className="shipping-radio-dot" aria-hidden="true" />
                <span className="shipping-option-meta">
                  <span className="shipping-option-name">{featuredShipping.name}</span>
                  <span className="shipping-option-eta-label">{t.etaLabel}</span>
                </span>
                <span className="shipping-option-right">
                  <span className="shipping-option-fee">{formatRp(featuredShipping.fee)}</span>
                  <span className="shipping-option-eta-date">{featuredShipping.eta}</span>
                </span>
              </label>

              {featuredShipping.note && (
                <p className="shipping-featured-note">{featuredShipping.note}</p>
              )}
            </div>
          )}

          {/* Grid 2 Kolom Metode Pengiriman */}
          <div className="shipping-methods-grid">
            {gridShippings.map((option) => {
              const isSelected = selectedShipping.id === option.id;
              return (
                <label
                  key={option.id}
                  className={`shipping-option-card${isSelected ? ' is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="shipping-method"
                    className="shipping-radio-input"
                    checked={isSelected}
                    onChange={() => setSelectedShippingId(option.id)}
                  />
                  <span className="shipping-radio-dot" aria-hidden="true" />
                  <span className="shipping-option-meta">
                    <span className="shipping-option-name">{option.name}</span>
                    <span className="shipping-option-eta-label">{t.etaLabel}</span>
                  </span>
                  <span className="shipping-option-right">
                    <span className="shipping-option-fee">{formatRp(option.fee)}</span>
                    <span className="shipping-option-eta-date">{option.eta}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Tombol Lanjutkan Pembayaran */}
        <div className="order-detail-cta-wrap">
          <button
            type="button"
            className="order-detail-cta"
            onClick={() => router.push('/checkout')}
          >
            {t.proceedPaymentBtn}
          </button>
        </div>
      </RevealSection>

      {/* Modal Pilih Alamat (saat klik Ganti) */}
      {isAddressModalOpen && (
        <div
          className="modal-backdrop is-visible"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddressModalOpen(false);
          }}
        >
          <div
            className="cart-modal address-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="address-modal-title"
          >
            <button
              type="button"
              className="cart-modal-close"
              aria-label="Tutup"
              onClick={() => setIsAddressModalOpen(false)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>

            <div className="address-modal-body">
              <h2 className="address-modal-title" id="address-modal-title">
                {t.selectAddressModalTitle}
              </h2>
              <div className="address-modal-list">
                {DEFAULT_ADDRESSES.map((addr) => {
                  const isCurrent = addr.id === selectedAddress.id;
                  return (
                    <button
                      key={addr.id}
                      type="button"
                      className={`address-option-item${isCurrent ? ' is-selected' : ''}`}
                      onClick={() => {
                        setSelectedAddressId(addr.id);
                        setIsAddressModalOpen(false);
                      }}
                    >
                      <span className="address-option-label">{addr.label}</span>
                      <span className="address-option-street">{addr.street}</span>
                      <span className="address-option-phone">{addr.phone}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="cart-modal-accent" aria-hidden="true" />
          </div>
        </div>
      )}
    </main>
  );
}

