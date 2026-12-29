'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { formatIDR, formatRp } from '@/data/products';
import { OrderRecord, OrderStatus } from '@/data/orders';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

type StatusFilter = 'all' | OrderStatus;

const STATUS_STEP_INDEX: Record<OrderStatus, number> = {
  processing: 1,
  shipped: 2,
  completed: 3,
};

export default function OrderHistoryPage() {
  const router = useRouter();
  const { lang, t, orderHistory, reorderItems, showToast } = useStore();

  const [activeTab, setActiveTab] = useState<StatusFilter>('all');
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(
    orderHistory[0]?.orderId || null
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tabs: { key: StatusFilter; label: string }[] = [
    { key: 'all', label: t.historyTabAll },
    { key: 'processing', label: t.historyTabProcessing },
    { key: 'shipped', label: t.historyTabShipped },
    { key: 'completed', label: t.historyTabCompleted },
  ];

  const filteredOrders = useMemo(() => {
    if (activeTab === 'all') return orderHistory;
    return orderHistory.filter((o) => o.status === activeTab);
  }, [orderHistory, activeTab]);

  function getStatusLabel(status: OrderStatus): string {
    switch (status) {
      case 'processing':
        return t.historyStatusProcessing;
      case 'shipped':
        return t.historyStatusShipped;
      case 'completed':
        return t.historyStatusCompleted;
    }
  }

  async function handleCopyId(orderId: string) {
    try {
      await navigator.clipboard.writeText(orderId);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = orderId;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedId(orderId);
    showToast(t.orderCopiedToast);
    setTimeout(() => setCopiedId((curr) => (curr === orderId ? null : curr)), 1800);
  }

  function handleBuyAgain(order: OrderRecord) {
    reorderItems(order.items);
    showToast(t.historyBuyAgainToast);
    router.push('/cart');
  }

  const timelineSteps = [
    t.historyStepPaid,
    t.historyStepProcess,
    t.historyStepShipped,
    t.historyStepCompleted,
  ];

  return (
    <main className="container history-main">
      <RevealSection className="history-header-row">
        <Link href="/" className="cart-back-btn" aria-label={t.backToHomeBtn}>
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
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
        <h1 className="cart-heading">{t.historyPageTitle}</h1>
      </RevealSection>

      {/* Filter Tab Status */}
      <RevealSection as="nav" className="category-tabs-nav history-tabs-nav" ariaLabel="Filter Status Pesanan">
        <div className="category-tabs" role="tablist">
          {tabs.map((tab) => {
            const count =
              tab.key === 'all'
                ? orderHistory.length
                : orderHistory.filter((o) => o.status === tab.key).length;
            const isSelected = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`category-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      </RevealSection>

      {/* Daftar Pesanan */}
      <RevealSection className="history-list" delay={1}>
        {filteredOrders.length === 0 ? (
          <div className="cart-empty-state">
            <p>{t.historyEmptyText}</p>
            <Link href="/products" className="cart-continue-btn">
              {t.cartStartShopping}
            </Link>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const isExpanded = expandedOrderId === order.orderId;
            const currentStepIdx = STATUS_STEP_INDEX[order.status];

            return (
              <article key={order.orderId} className="history-card">
                {/* Top Bar: Invoice ID, Tanggal & Status */}
                <div className="history-card-top">
                  <div className="history-card-meta">
                    <div className="history-invoice-wrap">
                      <span className="history-invoice-prefix">{t.orderInvoiceLabel}:</span>
                      <strong className="history-invoice-num">{order.orderId}</strong>
                      <button
                        type="button"
                        className={`history-inline-copy${copiedId === order.orderId ? ' is-copied' : ''}`}
                        onClick={() => handleCopyId(order.orderId)}
                        aria-label="Salin Nomor Order"
                        title="Salin Nomor Order"
                      >
                        {copiedId === order.orderId ? (
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        ) : (
                          <svg
                            width="13"
                            height="13"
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
                    <span className="history-date">{order.createdAt}</span>
                  </div>

                  <span className={`history-status-badge status-${order.status}`}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>

                {/* Daftar Item */}
                <div className="history-items">
                  {order.items.map((item) => (
                    <div key={item.id} className="history-item-row">
                      <Link href={`/products/${item.slug}`} className="history-item-thumb">
                        <img src={item.image} alt={item.name} />
                      </Link>
                      <div className="history-item-info">
                        <Link href={`/products/${item.slug}`} className="history-item-name">
                          {item.name}
                        </Link>
                        <p className="history-item-sub">
                          {lang === 'en' ? t.pack50 : item.pack} &bull; {item.quantity} &times;{' '}
                          {formatIDR(item.unitPrice)}
                        </p>
                      </div>
                      <span className="history-item-price">
                        {formatIDR(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Detail Expandable: Timeline & Info Pengiriman */}
                {isExpanded && (
                  <div className="history-detail-panel">
                    {/* Timeline Progress */}
                    <div className="history-timeline" aria-label="Status Progres Pesanan">
                      {timelineSteps.map((stepLabel, idx) => {
                        const isDone = idx <= currentStepIdx;
                        const isCurrent = idx === currentStepIdx;
                        return (
                          <div
                            key={stepLabel}
                            className={`history-step${isDone ? ' is-done' : ''}${
                              isCurrent ? ' is-current' : ''
                            }`}
                          >
                            <span className="history-step-dot" aria-hidden="true" />
                            <span className="history-step-label">{stepLabel}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="history-detail-grid">
                      <div>
                        <p className="history-detail-label">{t.historyShippingAddress}</p>
                        <p className="history-detail-value">{order.addressText}</p>
                        <p className="history-detail-value">{order.addressPhone}</p>
                      </div>
                      <div className="history-detail-right">
                        <div className="history-detail-kv">
                          <span>{t.paymentMethodHeading}</span>
                          <span>{order.paymentMethod}</span>
                        </div>
                        <div className="history-detail-kv">
                          <span>{t.selectShippingHeading}</span>
                          <span>
                            {order.shippingMethod} ({formatRp(order.shippingFee)})
                          </span>
                        </div>
                        <div className="history-detail-kv">
                          <span>{t.cartProtectionLabel}</span>
                          <span>
                            {order.extraProtection ? t.yesLabel : t.noLabel} /{' '}
                            {formatRp(order.protectionFee)}
                          </span>
                        </div>
                        {order.trackingNumber && (
                          <div className="history-detail-kv">
                            <span>{t.historyTrackingLabel}</span>
                            <strong>{order.trackingNumber}</strong>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom Bar: Total & Tombol Aksi */}
                <div className="history-card-footer">
                  <div className="history-total-block">
                    <span className="history-total-label">
                      {order.paymentMethod} &bull; {order.shippingMethod}
                    </span>
                    <div className="history-total-value">
                      <span>{t.totalBillLabel}:</span>
                      <strong>{formatRp(order.totalAmount)}</strong>
                    </div>
                  </div>

                  <div className="history-card-actions">
                    <button
                      type="button"
                      className="history-btn history-btn-secondary"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedOrderId((curr) =>
                          curr === order.orderId ? null : order.orderId
                        )
                      }
                    >
                      {isExpanded ? t.historyHideDetail : t.historyViewDetail}
                    </button>
                    <button
                      type="button"
                      className="history-btn history-btn-primary"
                      onClick={() => handleBuyAgain(order)}
                    >
                      {t.historyBuyAgain}
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </RevealSection>
    </main>
  );
}

