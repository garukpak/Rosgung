'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export function PageTransition() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);
  const [progressKey, setProgressKey] = useState(0);
  const [showProgress, setShowProgress] = useState(false);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    setProgressKey((k) => k + 1);
    setShowProgress(true);

    const timer = setTimeout(() => {
      setShowProgress(false);
    }, 520);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!showProgress) return null;

  return (
    <div key={progressKey} className="route-progress-bar" aria-hidden="true">
      <span className="route-progress-fill" />
    </div>
  );
}
