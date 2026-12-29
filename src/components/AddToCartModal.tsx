'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';

export function AddToCartModal() {
  const { t, isAddCartModalOpen, closeAddCartModal } = useStore();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (isAddCartModalOpen) {
      const timer = setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAddCartModalOpen]);

  if (!isAddCartModalOpen) return null;

  return (
    <div
      className="modal-backdrop is-visible"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAddCartModal();
      }}
    >
      <div
        className="cart-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-cart-modal-title"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="cart-modal-close"
          onClick={closeAddCartModal}
          aria-label="Tutup Popup"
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

        <div className="cart-modal-body">
          <h2 className="cart-modal-title" id="add-cart-modal-title">
            {t.cartModalTitle}
          </h2>
          <div className="cart-modal-actions">
            <Link
              href="/cart"
              className="cart-modal-btn cart-modal-btn-primary"
              onClick={closeAddCartModal}
            >
              {t.cartModalViewCart}
            </Link>
            <Link
              href="/products"
              className="cart-modal-btn cart-modal-btn-secondary"
              onClick={closeAddCartModal}
            >
              {t.cartModalBackProducts}
            </Link>
          </div>
        </div>

        <div className="cart-modal-accent" aria-hidden="true" />
      </div>
    </div>
  );
}

