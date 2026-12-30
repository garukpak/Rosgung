'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { BrandEmblem } from '@/components/BrandEmblem';

export default function LoginPage() {
  const router = useRouter();
  const { t, triggerBrandLoader, showToast } = useStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password.trim()) {
      setErrorMsg(t.loginErrEmpty);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(t.loginErrEmail);
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      if (rememberMe) {
        localStorage.setItem('rosgung_remember_email', trimmedEmail);
      } else {
        localStorage.removeItem('rosgung_remember_email');
      }
    } catch {
      // Ignore storage errors
    }

    triggerBrandLoader(() => {
      router.push('/');
    });
  }

  return (
    <main className="login-page">
      <div className="login-shell">
        {/* Kolom Kiri: Logo + Sambutan + Showcase Produk dalam satu aliran flex agar tidak pernah bertabrakan */}
        <section className="login-hero" aria-label="Sambutan PT Rosgung Sukses Makmur">
          <div className="login-brand-row">
            <div className="login-logo">
              <BrandEmblem size={84} />
            </div>
            <div className="login-welcome-copy">
              <h1 className="login-welcome-title">{t.loginWelcome}</h1>
              <p className="login-company-name">Rosgung Sukses Makmur</p>
              <p className="login-tagline">{t.loginTagline}</p>
            </div>
          </div>

          <div className="login-products-showcase" aria-hidden="true">
            <img
              src="/images/login-products.png"
              alt="Produk Perjamuan Kudus PT Rosgung Sukses Makmur"
              className="login-products-img"
            />
          </div>
        </section>

        {/* Kolom Kanan: Kartu Form Login */}
        <section className="login-card" aria-labelledby="login-card-heading">
          <h2 className="login-card-title" id="login-card-heading">
            {t.loginCardTitle}
          </h2>

          {errorMsg && (
            <div className="form-alert form-alert-error login-alert" role="alert">
              {errorMsg}
            </div>
          )}

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <div className="login-field">
              <label htmlFor="login-email" className="login-label">
                {t.loginEmailLabel}
              </label>
              <input
                id="login-email"
                type="email"
                className="login-input"
                placeholder={t.loginEmailPlaceholder}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                autoComplete="email"
              />
            </div>

            <div className="login-field">
              <label htmlFor="login-password" className="login-label">
                {t.loginPasswordLabel}
              </label>
              <div className="password-input-wrap">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="login-input"
                  placeholder={t.loginPasswordPlaceholder}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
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
                  ) : (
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
                  )}
                </button>
              </div>
            </div>

            <div className="login-options-row">
              <label className="login-remember" htmlFor="login-remember-check">
                <input
                  id="login-remember-check"
                  type="checkbox"
                  className="cart-protection-input"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="cart-radio-indicator" aria-hidden="true" />
                <span>{t.loginRememberMe}</span>
              </label>

              <button
                type="button"
                className="login-forgot-btn"
                onClick={() => showToast(t.loginForgotToast)}
              >
                {t.loginForgotPassword}
              </button>
            </div>

            <div className="login-actions">
              <button type="submit" className="login-btn-primary" disabled={isSubmitting}>
                {t.loginSubmitBtn}
              </button>
              <button
                type="button"
                className="login-btn-secondary"
                onClick={() => showToast(t.loginCreateToast)}
              >
                {t.loginCreateAccountBtn}
              </button>
            </div>
          </form>

          <p className="login-copyright">Copyright &copy; 2027 PT Rosgung Sukses Makmur</p>
        </section>
      </div>
    </main>
  );
}
