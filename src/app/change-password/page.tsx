'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from '@/components/RevealSection';

function EyeIcon({ visible }: { visible: boolean }) {
  if (visible) {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
        <line x1="1" y1="1" x2="23" y2="23" />
      </svg>
    );
  }
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function ChangePasswordPage() {
  const { t, showToast } = useStore();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const hasMinLength = newPassword.length >= 8;
  const hasMixedCase = /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword);
  const hasNumber = /\d/.test(newPassword);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMsg('');
    setIsSuccess(false);

    if (!currentPassword.trim() || !newPassword.trim() || !confirmPassword.trim()) {
      setErrorMsg(t.cpErrRequired);
      return;
    }
    if (newPassword.length < 8) {
      setErrorMsg(t.cpErrTooShort);
      return;
    }
    if (newPassword === currentPassword) {
      setErrorMsg(t.cpErrSameAsOld);
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg(t.cpErrMismatch);
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setIsSuccess(true);
    showToast(t.cpSuccessToast);
  }

  return (
    <main className="container account-main">
      <RevealSection className="account-narrow-wrap">
        <div className="history-header-row">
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
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <h1 className="cart-heading">{t.cpPageTitle}</h1>
        </div>

        <div className="account-card">
          <p className="account-card-subtitle">{t.cpSubtitle}</p>

          {errorMsg && (
            <div className="form-alert form-alert-error" role="alert">
              {errorMsg}
            </div>
          )}

          {isSuccess && (
            <div className="form-alert form-alert-success" role="status">
              {t.cpSuccessTitle}
            </div>
          )}

          <form className="account-form" onSubmit={handleSubmit} noValidate>
            {/* Current Password */}
            <div className="form-field">
              <label htmlFor="cp-current" className="form-label">
                {t.cpCurrentLabel}
              </label>
              <div className="password-input-wrap">
                <input
                  id="cp-current"
                  type={showCurrent ? 'text' : 'password'}
                  className="form-input"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowCurrent((v) => !v)}
                  aria-label="Toggle current password visibility"
                >
                  <EyeIcon visible={showCurrent} />
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="form-field">
              <label htmlFor="cp-new" className="form-label">
                {t.cpNewLabel}
              </label>
              <div className="password-input-wrap">
                <input
                  id="cp-new"
                  type={showNew ? 'text' : 'password'}
                  className="form-input"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowNew((v) => !v)}
                  aria-label="Toggle new password visibility"
                >
                  <EyeIcon visible={showNew} />
                </button>
              </div>

              <ul className="password-hints" aria-label="Syarat kata sandi">
                <li className={hasMinLength ? 'is-met' : undefined}>{t.cpHintLength}</li>
                <li className={hasMixedCase ? 'is-met' : undefined}>{t.cpHintUpper}</li>
                <li className={hasNumber ? 'is-met' : undefined}>{t.cpHintNumber}</li>
              </ul>
            </div>

            {/* Confirm New Password */}
            <div className="form-field">
              <label htmlFor="cp-confirm" className="form-label">
                {t.cpConfirmLabel}
              </label>
              <div className="password-input-wrap">
                <input
                  id="cp-confirm"
                  type={showConfirm ? 'text' : 'password'}
                  className="form-input"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowConfirm((v) => !v)}
                  aria-label="Toggle confirm password visibility"
                >
                  <EyeIcon visible={showConfirm} />
                </button>
              </div>
            </div>

            <div className="account-form-actions">
              <button type="submit" className="account-btn-primary">
                {t.cpSaveBtn}
              </button>
              <Link href="/" className="account-btn-secondary">
                {t.cpCancelBtn}
              </Link>
            </div>
          </form>
        </div>
      </RevealSection>
    </main>
  );
}

