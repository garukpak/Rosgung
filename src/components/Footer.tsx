'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { RevealSection } from './RevealSection';

export function Footer() {
  const { t } = useStore();

  return (
    <RevealSection as="footer" id="contact" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <span className="footer-title">{t.footerProducts}</span>
          <ul>
            <li>
              <Link href="/products?category=perjamuan-kudus">{t.footerCommunion}</Link>
            </li>
            <li>
              <Link href="/products?category=hosti">{t.footerHosti}</Link>
            </li>
            <li>
              <Link href="/products?category=lainnya">{t.footerOthers}</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <ul>
            <li>
              <a href="#">{t.footerHowToOrder}</a>
            </li>
            <li>
              <a href="#">FAQ</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
          </ul>
        </div>

        <div className="footer-col cs-details">
          <div className="cs-group">
            <span className="footer-title">{t.csTitle}</span>
            <p>{t.csHours}</p>
          </div>
          <div className="cs-contact">
            <p>
              <a href="tel:+62813323893999">0813 3238 93999</a>
            </p>
            <p>
              <a href="mailto:support@rsgsm.com">support@rsgsm.com</a>
            </p>
          </div>
        </div>

        <div className="footer-col">
          <p className="copyright-text">Copyright &copy; 2027 PT Rosgung Sukses Makmur</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="#" aria-label="WhatsApp">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

