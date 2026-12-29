'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatRp, PROTECTION_FEE } from '@/data/products';
import {
  APP_SERVICE_FEE,
  PAYMENT_METHODS,
  PaymentMethod,
  PPN_RATE,
  SHIPPING_INSURANCE_FEE,
} from '@/data/checkout';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

function PaymentBadge({ type }: { type: PaymentMethod['badgeType'] }) {
  switch (type) {
    case 'bca':
      return (
        <span className="pay-badge pay-badge-bca" aria-hidden="true">
          <span className="pay-badge-bca-main">BCA</span>
          <span className="pay-badge-bca-sub">VIRTUAL ACCOUNT</span>
        </span>
      );
    case 'gopay':
      return (
        <span className="pay-badge pay-badge-gopay" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <rect x="3" y="5" width="18" height="14" rx="4" />
            <circle cx="16.5" cy="12" r="2" fill="#FFFFFF" />
          </svg>
        </span>
      );
    case 'ovo':
      return (
        <span className="pay-badge pay-badge-ovo" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#4C2A86" />
            <circle cx="12" cy="12" r="4.5" stroke="#FFFFFF" strokeWidth="2.4" />
          </svg>
        </span>
      );
    case 'dana':
      return (
        <span className="pay-badge pay-badge-dana" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" fill="#108EE9" />
            <path
              d="M7.5 10.5C9.5 9.2 14.5 9.2 16.5 10.5V13.8C14.5 15.1 9.5 15.1 7.5 13.8V10.5Z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
      );
    case 'mandiri':
      return (
        <span className="pay-badge pay-badge-bank" aria-hidden="true">
          MANDIRI
        </span>
      );
    case 'bni':
      return (
        <span className="pay-badge pay-badge-bank pay-badge-bni" aria-hidden="true">
          BNI
        </span>
      );
    case 'qris':
      return (
        <span className="pay-badge pay-badge-qris" aria-hidden="true">
          QRIS
        </span>
      );
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const {
    t,
    cartItems,
    extraProtection,
    selectedAddress,
    selectedShipping,
    selectedPayment,
    setSelectedPaymentId,
    recordCompletedOrder,
    clearCart,
  } = useStore();

  const [showAllMethods, setShowAllMethods] = useState(false);

  const visibleMethods = useMemo(
    () => (showAllMethods ? PAYMENT_METHODS : PAYMENT_METHODS.filter((m) => !m.isExtra)),
    [showAllMethods]
  );

  const billing = useMemo(() => {
    const itemsTotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const protectionFee = cartItems.length > 0 && extraProtection ? PROTECTION_FEE : 0;
    const orderSubtotal = itemsTotal + protectionFee;
    const shippingFee = cartItems.length > 0 ? selectedShipping.fee : 0;
    const insuranceFee = cartItems.length > 0 ? SHIPPING_INSURANCE_FEE : 0;
    const paymentServiceFee = cartItems.length > 0 ? selectedPayment.serviceFee : 0;
    const appServiceFee = cartItems.length > 0 ? APP_SERVICE_FEE : 0;
    const ppnFee = Math.round((paymentServiceFee + appServiceFee) * PPN_RATE);
    const grandTotal =
      orderSubtotal + shippingFee + insuranceFee + paymentServiceFee + appServiceFee + ppnFee;

    return {
      orderCount: cartItems.length,
      orderSubtotal,
      shippingFee,
      insuranceFee,
      paymentServiceFee,
      appServiceFee,
      ppnFee,
      grandTotal,
    };
  }, [cartItems, extraProtection, selectedShipping, selectedPayment]);

  function handlePayNow() {
    const p1 = String(Math.floor(100 + Math.random() * 900));
    const p2 = String(Math.floor(1000 + Math.random() * 9000));
    const p3 = String(Math.floor(100 + Math.random() * 900));
    const generatedId = `${p1} ${p2} ${p3}`;

    const today = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    recordCompletedOrder(
      {
        orderId: generatedId,
        paymentMethod: selectedPayment.name,
        email: 'nama@email.com',
      },
      {
        orderId: generatedId,
        createdAt: today,
        status: 'processing',
        paymentMethod: selectedPayment.name,
        shippingMethod: selectedShipping.name,
        shippingFee: billing.shippingFee,
        extraProtection,
        protectionFee: extraProtection ? PROTECTION_FEE : 0,
        addressText: selectedAddress.street,
        addressPhone: selectedAddress.phone,
        email: 'nama@email.com',
        estimatedReadyDate: '29 Oktober 2027',
        totalAmount: billing.grandTotal,
        items: cartItems.map((item) => ({ ...item })),
      }
    );
    clearCart();
    router.push('/order-success');
  }

  return (
    <main className="container checkout-main">
      <RevealSection className="checkout-header-row">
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
          <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
          <rect x="9" y="3" width="6" height="4" rx="1" />
          <path d="M9 14l2 2 4-4" />
        </svg>
        <h1 className="checkout-page-title">{t.checkoutTitle}</h1>
      </RevealSection>

      <RevealSection className="checkout-layout" delay={1}>
        {/* Kolom Kiri: Metode Pembayaran */}
        <section className="checkout-methods-col" aria-labelledby="payment-method-heading">
          <div className="checkout-methods-head">
            <h2 className="checkout-methods-title" id="payment-method-heading">
              {t.paymentMethodHeading}
            </h2>
            <button
              type="button"
              className="checkout-see-all-btn"
              onClick={() => setShowAllMethods((prev) => !prev)}
            >
              {showAllMethods ? t.showLessLabel : t.seeAllLabel}
            </button>
          </div>

          <div className="payment-methods-list" role="radiogroup" aria-label={t.paymentMethodHeading}>
            {visibleMethods.map((method) => {
              const isSelected = selectedPayment.id === method.id;
              return (
                <label
                  key={method.id}
                  className={`payment-method-row${isSelected ? ' is-selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="payment-method"
                    className="shipping-radio-input"
                    checked={isSelected}
                    onChange={() => setSelectedPaymentId(method.id)}
                  />
                  <span className="payment-method-left">
                    <PaymentBadge type={method.badgeType} />
                    <span className="payment-method-info">
                      <span className="payment-method-name">{method.name}</span>
                      {method.balance && (
                        <span className="payment-method-balance">{method.balance}</span>
                      )}
                    </span>
                  </span>
                  <span className="shipping-radio-dot" aria-hidden="true" />
                </label>
              );
            })}
          </div>
        </section>

        {/* Kolom Kanan: Rincian Pembayaran */}
        <aside className="checkout-summary-col" aria-labelledby="payment-details-heading">
          <h2 className="checkout-summary-title" id="payment-details-heading">
            {t.paymentDetailsHeading}
          </h2>

          <div className="checkout-breakdown">
            <div className="checkout-breakdown-row">
              <span>
                {t.totalOrderPriceLabel} ({billing.orderCount})
              </span>
              <span>{formatRp(billing.orderSubtotal)}</span>
            </div>
            <div className="checkout-breakdown-row">
              <span>{t.totalShippingLabel}</span>
              <span>{formatRp(billing.shippingFee)}</span>
            </div>
            <div className="checkout-breakdown-row">
              <span>{t.totalInsuranceLabel}</span>
              <span>{formatRp(billing.insuranceFee)}</span>
            </div>
            <div className="checkout-breakdown-row">
              <span>{t.paymentServiceFeeLabel}</span>
              <span>{formatRp(billing.paymentServiceFee)}</span>
            </div>
            <div className="checkout-breakdown-row">
              <span>{t.appServiceFeeLabel}</span>
              <span>{formatRp(billing.appServiceFee)}</span>
            </div>
            <div className="checkout-breakdown-row">
              <span>{t.ppnLabel}</span>
              <span>{formatRp(billing.ppnFee)}</span>
            </div>
          </div>

          <div className="checkout-total-row">
            <span>{t.totalBillLabel}</span>
            <strong>{formatRp(billing.grandTotal)}</strong>
          </div>

          <p className="checkout-terms">
            {t.termsPrefix}{' '}
            <a href="#terms" onClick={(e) => e.preventDefault()}>
              {t.termsLink}
            </a>
          </p>

          <button
            type="button"
            className="checkout-pay-btn"
            disabled={billing.orderCount === 0}
            onClick={handlePayNow}
          >
            {t.payNowBtn}
          </button>
        </aside>
      </RevealSection>
    </main>
  );
}

