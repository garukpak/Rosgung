'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

export default function OrderSuccessPage() {
  const { t, lastOrder, showToast } = useStore();
  const [copied, setCopied] = useState(false);

  async function handleCopyInvoice() {
    try {
      await navigator.clipboard.writeText(lastOrder.orderId);
    } catch {
      // Fallback untuk browser tanpa izin clipboard API
      const temp = document.createElement('textarea');
      temp.value = lastOrder.orderId;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopied(true);
    showToast(t.orderCopiedToast);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="container order-success-main">
      <RevealSection className="order-success-card">
        {/* Ikon Centang Belah Ketupat Hijau */}
        <div className="order-success-icon" aria-hidden="true">
          <svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            stroke="#3B8D4E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M35.5 28.5L24 40L8 24L24 8L30.5 14.5" />
            <path d="M18.5 23.5L23.5 28.5L39.5 12.5" />
          </svg>
        </div>

        <h1 className="order-success-title">{t.orderSuccessTitle}</h1>

        <p className="order-success-subtitle">
          {t.orderSuccessLine1Prefix} {lastOrder.paymentMethod} {t.orderSuccessLine1Suffix}
          <br />
          {t.orderSuccessLine2}
        </p>

        {/* Kotak Nomor Order / Invoice ID */}
        <div className="order-invoice-box">
          <span className="order-invoice-label">{t.orderInvoiceLabel}</span>
          <strong className="order-invoice-id">{lastOrder.orderId}</strong>

          <button
            type="button"
            className={`order-copy-btn${copied ? ' is-copied' : ''}`}
            onClick={handleCopyInvoice}
            aria-label="Salin Nomor Order"
            title="Salin Nomor Order"
          >
            {copied ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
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
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            )}
          </button>
        </div>

        <p className="order-success-email">
          {t.orderEmailNotice} <span>{lastOrder.email}</span>
        </p>
        <p className="order-success-note">{t.orderProfileNotice}</p>

        <div className="order-success-actions">
          <Link href="/order-history" className="order-success-btn order-success-btn-primary">
            {t.checkOrderStatusBtn}
          </Link>
          <Link href="/" className="order-success-btn order-success-btn-secondary">
            {t.backToHomeBtn}
          </Link>
        </div>
      </RevealSection>
    </main>
  );
}

