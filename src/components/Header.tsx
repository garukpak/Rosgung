'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { NotificationType } from '@/data/notifications';
import { useStore } from '@/context/StoreContext';
import { BrandEmblem } from './BrandEmblem';

function NotifTypeIcon({ type }: { type: NotificationType }) {
  switch (type) {
    case 'payment':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="2" />
          <line x1="2" y1="10" x2="22" y2="10" />
        </svg>
      );
    case 'production':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      );
    case 'shipping':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="1" y="3" width="15" height="13" />
          <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      );
    case 'completed':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
  }
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    lang,
    t,
    setLang,
    cartBadgeCount,
    notifications,
    unreadNotifCount,
    markNotificationRead,
    markAllNotificationsRead,
    isSearchOpen,
    openSearch,
    closeSearch,
    isDrawerOpen,
    openDrawer,
    showToast,
  } = useStore();

  const [openMenu, setOpenMenu] = useState<'lang' | 'notif' | 'user' | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  // Close dropdowns on route change
  useEffect(() => {
    setOpenMenu(null);
  }, [pathname]);

  // Close dropdowns on outside click or ESC
  useEffect(() => {
    function handleDocClick(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpenMenu(null);
    }
    document.addEventListener('click', handleDocClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isProductsActive = pathname === '/products' || pathname.startsWith('/products/');
  const isCartActive = pathname === '/cart';
  const isNotifActive = pathname === '/notifications';
  const previewNotifications = notifications.slice(0, 4);

  function handleLogout() {
    setOpenMenu(null);
    if (window.confirm(t.logoutConfirm)) {
      showToast(lang === 'en' ? 'You have been logged out.' : 'Anda telah keluar dari akun.');
    }
  }

  return (
    <>
      <div className="top-accent" />
      <header className="site-header" ref={headerRef}>
        <div className="header-left">
          <button
            className="menu-toggle"
            type="button"
            aria-label="Buka Menu Navigasi"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => {
              setOpenMenu(null);
              openDrawer();
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="5" y1="6" x2="19" y2="6" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <line x1="5" y1="18" x2="19" y2="18" />
            </svg>
          </button>

          <nav className="nav-left" aria-label="Navigasi Utama">
            {/* Dropdown Bahasa */}
            <div className={`dropdown lang-dropdown${openMenu === 'lang' ? ' is-open' : ''}`}>
              <button
                className="lang-selector"
                type="button"
                aria-haspopup="listbox"
                aria-expanded={openMenu === 'lang'}
                aria-label="Pilih Bahasa"
                onClick={(e) => {
                  e.stopPropagation();
                  closeSearch();
                  setOpenMenu((prev) => (prev === 'lang' ? null : 'lang'));
                }}
              >
                <span>{t.langDisplay}</span>
                <svg
                  className="lang-chevron"
                  width="10"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M0 0.5L5 5.5L10 0.5H0Z" />
                </svg>
              </button>
              <ul className="dropdown-menu lang-menu" role="listbox" aria-label="Pilihan Bahasa">
                <li>
                  <button
                    type="button"
                    className={`dropdown-item${lang === 'id' ? ' is-selected' : ''}`}
                    role="option"
                    aria-selected={lang === 'id'}
                    onClick={() => {
                      setLang('id');
                      setOpenMenu(null);
                    }}
                  >
                    <span>Indonesia</span>
                    <svg
                      className="dropdown-check"
                      width="14"
                      height="14"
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
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className={`dropdown-item${lang === 'en' ? ' is-selected' : ''}`}
                    role="option"
                    aria-selected={lang === 'en'}
                    onClick={() => {
                      setLang('en');
                      setOpenMenu(null);
                    }}
                  >
                    <span>English</span>
                    <svg
                      className="dropdown-check"
                      width="14"
                      height="14"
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
                  </button>
                </li>
              </ul>
            </div>

            <Link
              href="/products"
              className={isProductsActive ? 'is-active' : undefined}
              aria-current={isProductsActive ? 'page' : undefined}
            >
              {t.navProducts}
            </Link>
            <Link href="/#about">{t.navAbout}</Link>
            <a href="#contact">{t.navContact}</a>
          </nav>
        </div>

        <Link href="/" className="brand-logo" aria-label="Beranda PT Rosgung Sukses Makmur">
          <div className="logo-emblem">
            <BrandEmblem size={46} gradientId="rosgungGoldHeader" />
          </div>
        </Link>

        <div className="nav-right">
          <button
            className="icon-btn search-toggle"
            type="button"
            aria-label="Cari Produk"
            aria-expanded={isSearchOpen}
            aria-controls="site-search-panel"
            onClick={() => {
              setOpenMenu(null);
              if (isSearchOpen) closeSearch();
              else openSearch();
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
          </button>

          {/* Notification Icon & Dropdown */}
          <div className={`dropdown notif-dropdown${openMenu === 'notif' ? ' is-open' : ''}`}>
            <button
              className={`icon-btn notif-btn${isNotifActive || openMenu === 'notif' ? ' is-active' : ''}`}
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'notif'}
              aria-label={t.notifTitle}
              onClick={(e) => {
                e.stopPropagation();
                closeSearch();
                setOpenMenu((prev) => (prev === 'notif' ? null : 'notif'));
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unreadNotifCount > 0 && (
                <span className="cart-badge">
                  {unreadNotifCount > 99 ? '99+' : unreadNotifCount}
                </span>
              )}
            </button>

            <div className="dropdown-menu notif-menu" role="menu" aria-label={t.notifTitle}>
              <div className="notif-menu-header">
                <div className="notif-menu-title-wrap">
                  <span className="notif-menu-title">{t.notifTitle}</span>
                  {unreadNotifCount > 0 && (
                    <span className="notif-unread-pill">{unreadNotifCount}</span>
                  )}
                </div>
                {unreadNotifCount > 0 && (
                  <button
                    type="button"
                    className="notif-mark-all-btn"
                    onClick={() => {
                      markAllNotificationsRead();
                      showToast(t.notifMarkedAllToast);
                    }}
                  >
                    {t.notifMarkAllRead}
                  </button>
                )}
              </div>

              <div className="notif-menu-list">
                {previewNotifications.map((notif) => {
                  const title = lang === 'en' ? notif.titleEn : notif.titleId;
                  const message = lang === 'en' ? notif.messageEn : notif.messageId;
                  const time = lang === 'en' ? notif.timeEn : notif.timeId;

                  return (
                    <div
                      key={notif.id}
                      className={`notif-item${!notif.isRead ? ' is-unread' : ''}`}
                    >
                      <button
                        type="button"
                        className="notif-item-main"
                        onClick={() => {
                          if (!notif.isRead) markNotificationRead(notif.id);
                          setOpenMenu(null);
                          router.push('/order-history');
                        }}
                      >
                        <span className={`notif-type-icon type-${notif.type}`}>
                          <NotifTypeIcon type={notif.type} />
                        </span>
                        <span className="notif-item-copy">
                          <span className="notif-item-title-row">
                            <span className="notif-item-title">{title}</span>
                            {!notif.isRead && <span className="notif-dot" aria-hidden="true" />}
                          </span>
                          <span className="notif-item-desc">{message}</span>
                          <span className="notif-item-time">{time}</span>
                        </span>
                      </button>
                      {!notif.isRead && (
                        <button
                          type="button"
                          className="notif-item-mark-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            markNotificationRead(notif.id);
                          }}
                        >
                          {t.notifMarkAsRead}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="notif-menu-footer">
                <Link
                  href="/notifications"
                  className="notif-read-more-link"
                  onClick={() => setOpenMenu(null)}
                >
                  <span>{t.notifReadMore}</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/cart"
            className={`icon-btn cart-btn${isCartActive ? ' is-active' : ''}`}
            aria-label="Keranjang Belanja"
            aria-current={isCartActive ? 'page' : undefined}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7V5a3 3 0 0 1 6 0v2" />
            </svg>
            {cartBadgeCount > 0 && (
              <span className="cart-badge">{cartBadgeCount > 99 ? '99+' : cartBadgeCount}</span>
            )}
          </Link>

          {/* User Avatar & Dropdown */}
          <div className={`dropdown user-dropdown${openMenu === 'user' ? ' is-open' : ''}`}>
            <button
              className="avatar-placeholder"
              type="button"
              aria-haspopup="menu"
              aria-expanded={openMenu === 'user'}
              aria-label="Menu Profil Pengguna"
              onClick={(e) => {
                e.stopPropagation();
                closeSearch();
                setOpenMenu((prev) => (prev === 'user' ? null : 'user'));
              }}
            >
              <img src="/images/user-avatar.jpg" alt="Foto Profil Pengguna" className="avatar-img" />
            </button>
            <div className="dropdown-menu user-menu" role="menu" aria-label="Menu Akun Pengguna">
              <Link
                href="/order-history"
                className="dropdown-item"
                role="menuitem"
                onClick={() => setOpenMenu(null)}
              >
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
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="17" x2="13" y2="17" />
                </svg>
                <span>{t.userOrderHistory}</span>
              </Link>
              <Link
                href="/change-password"
                className="dropdown-item"
                role="menuitem"
                onClick={() => setOpenMenu(null)}
              >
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
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>{t.userChangePassword}</span>
              </Link>
              <Link
                href="/address-list"
                className="dropdown-item"
                role="menuitem"
                onClick={() => setOpenMenu(null)}
              >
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
                <span>{t.userAddressList}</span>
              </Link>
              <div className="dropdown-divider" role="separator" />
              <button
                type="button"
                className="dropdown-item dropdown-item-danger"
                role="menuitem"
                onClick={handleLogout}
              >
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
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>{t.userLogout}</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

