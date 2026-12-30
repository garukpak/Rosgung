'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Preloader } from './Preloader';
import { PageTransition } from './PageTransition';
import { Header } from './Header';
import { SearchPanel } from './SearchPanel';
import { MobileDrawer } from './MobileDrawer';
import { Footer } from './Footer';
import { AddToCartModal } from './AddToCartModal';
import { Toast } from './Toast';

const AUTH_ROUTES = ['/login', '/register', '/forgot-password'];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_ROUTES.includes(pathname);

  return (
    <>
      <Preloader />
      {!isAuthPage && <PageTransition />}
      {!isAuthPage && <Header />}
      {!isAuthPage && <SearchPanel />}
      {!isAuthPage && <MobileDrawer />}
      {children}
      {!isAuthPage && <Footer />}
      {!isAuthPage && <AddToCartModal />}
      <Toast />
    </>
  );
}
