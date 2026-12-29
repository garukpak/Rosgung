'use client';

import React, { useEffect, useState } from 'react';
import { BrandEmblem } from './BrandEmblem';

export function Preloader() {
  const [phase, setPhase] = useState<'visible' | 'hiding' | 'gone'>('visible');

  // Initial app entry preloader (runs once on first site visit)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReducedMotion ? 150 : 800;

    document.body.classList.add('is-loading');

    const hideTimer = setTimeout(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      setPhase('hiding');
    }, minDuration);

    const removeTimer = setTimeout(() => {
      setPhase('gone');
    }, minDuration + 550);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
      document.body.classList.remove('is-loading');
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      className={`page-preloader${phase === 'hiding' ? ' is-hidden' : ''}`}
      role="status"
      aria-label="Memuat halaman"
      aria-hidden={phase === 'hiding'}
    >
      <div className="preloader-inner">
        <div className="preloader-emblem" aria-hidden="true">
          <BrandEmblem size={54} gradientId="rosgungGoldPre" />
        </div>
        <p className="preloader-brand">PT ROSGUNG SUKSES MAKMUR</p>
        <div className="preloader-line" aria-hidden="true">
          <span className="preloader-line-fill" />
        </div>
      </div>
    </div>
  );
}
