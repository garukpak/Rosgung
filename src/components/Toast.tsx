'use client';

import React from 'react';
import { useStore } from '@/context/StoreContext';

export function Toast() {
  const { toastMessage, isToastVisible } = useStore();

  return (
    <div
      className={`site-toast${isToastVisible ? ' is-visible' : ''}`}
      role="status"
      aria-live="polite"
      hidden={!isToastVisible && !toastMessage}
    >
      {toastMessage}
    </div>
  );
}

