'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { NotificationType } from '@/data/notifications';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

type NotifFilter = 'all' | 'unread' | 'read';

function NotifIcon({ type }: { type: NotificationType }) {
  switch (type) {
    case 'payment':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      );
    case 'production':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'shipping':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      );
    case 'completed':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
  }
}

export default function NotificationsPage() {
  const {
    lang,
    t,
    notifications,
    unreadNotifCount,
    markNotificationRead,
    markAllNotificationsRead,
    showToast,
  } = useStore();

  const [filter, setFilter] = useState<NotifFilter>('all');

  const readCount = notifications.length - unreadNotifCount;

  const filteredList = useMemo(() => {
    if (filter === 'unread') return notifications.filter((n) => !n.isRead);
    if (filter === 'read') return notifications.filter((n) => n.isRead);
    return notifications;
  }, [notifications, filter]);

  const tabs: { key: NotifFilter; label: string; count: number }[] = [
    { key: 'all', label: t.notifTabAll, count: notifications.length },
    { key: 'unread', label: t.notifTabUnread, count: unreadNotifCount },
    { key: 'read', label: t.notifTabRead, count: readCount },
  ];

  return (
    <main className="container notif-page-main">
      <RevealSection className="notif-page-header">
        <div className="history-header-row notif-page-title-group">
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
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <h1 className="cart-heading">{t.notifPageTitle}</h1>
        </div>

        {unreadNotifCount > 0 && (
          <button
            type="button"
            className="notif-page-mark-all"
            onClick={() => {
              markAllNotificationsRead();
              showToast(t.notifMarkedAllToast);
            }}
          >
            {t.notifMarkAllRead}
          </button>
        )}
      </RevealSection>

      {/* Tabs Filter */}
      <RevealSection as="nav" className="category-tabs-nav history-tabs-nav" ariaLabel="Filter Notifikasi">
        <div className="category-tabs" role="tablist">
          {tabs.map((tab) => {
            const isSelected = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`category-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setFilter(tab.key)}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
      </RevealSection>

      {/* Daftar Lengkap Notifikasi */}
      <RevealSection className="notif-page-list" delay={1}>
        {filteredList.length === 0 ? (
          <div className="cart-empty-state">
            <p>{t.notifEmpty}</p>
          </div>
        ) : (
          filteredList.map((notif) => {
            const title = lang === 'en' ? notif.titleEn : notif.titleId;
            const message = lang === 'en' ? notif.messageEn : notif.messageId;
            const time = lang === 'en' ? notif.timeEn : notif.timeId;

            return (
              <article
                key={notif.id}
                className={`notif-page-card${!notif.isRead ? ' is-unread' : ''}`}
              >
                <div className={`notif-type-icon notif-page-icon type-${notif.type}`}>
                  <NotifIcon type={notif.type} />
                </div>

                <div className="notif-page-card-body">
                  <div className="notif-page-card-top">
                    <h2 className="notif-page-card-title">
                      {title}
                      {!notif.isRead && <span className="notif-dot" aria-hidden="true" />}
                    </h2>
                    <span className="notif-page-time">{time}</span>
                  </div>
                  <p className="notif-page-message">{message}</p>
                  <div className="notif-page-card-actions">
                    <Link
                      href="/order-history"
                      className="notif-page-action-link"
                      onClick={() => {
                        if (!notif.isRead) markNotificationRead(notif.id);
                      }}
                    >
                      {t.notifViewOrder} (#{notif.orderId})
                    </Link>
                    {!notif.isRead && (
                      <button
                        type="button"
                        className="notif-page-mark-btn"
                        onClick={() => markNotificationRead(notif.id)}
                      >
                        {t.notifMarkAsRead}
                      </button>
                    )}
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

