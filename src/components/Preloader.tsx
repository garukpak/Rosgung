'use client';

import React, { useEffect, useState } from 'react';
import { useStore } from '@/context/StoreContext';
import { BrandEmblem } from './BrandEmblem';

export function Preloader() {
  const { loaderPhase } = useStore();
  const [initialPhase, setInitialPhase] = useState<'visible' | 'hiding' | 'gone'>('visible');

  // Initial app entry preloader (runs once on first site visit)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minDuration = prefersReducedMotion ? 150 : 800;

    document.body.classList.add('is-loading');

    const hideTimer = setTimeout(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      setInitialPhase('hiding');
    }, minDuration);

    const removeTimer = setTimeout(() => {
      setInitialPhase('gone');
    }, minDuration + 550);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
      document.body.classList.remove('is-loading');
    };
  }, []);

  const isProgrammaticActive = loaderPhase !== 'idle';
  const shouldRender = initialPhase !== 'gone' || isProgrammaticActive;

  if (!shouldRender) return null;

  const isHidden = isProgrammaticActive
    ? loaderPhase === 'entering' || loaderPhase === 'hiding'
    : initialPhase === 'hiding';

  const isEntering = isProgrammaticActive && loaderPhase === 'entering';

  return (
    <div
      className={`page-preloader${isHidden ? ' is-hidden' : ''}${
        isEntering ? ' is-entering-from-below' : ''
      }`}
      role="status"
      aria-label="Memuat halaman"
      aria-hidden={isHidden}
    >
      <div className="preloader-inner">
        <div className="preloader-emblem" aria-hidden="true">
          <BrandEmblem size={48} />
        </div>
        <p className="preloader-brand">PT ROSGUNG SUKSES MAKMUR</p>
        <div className="preloader-line" aria-hidden="true">
          <span
            key={isProgrammaticActive ? 'prog' : 'init'}
            className="preloader-line-fill"
          />
        </div>
      </div>
    </div>
  );
}
