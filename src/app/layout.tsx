import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { Preloader } from '@/components/Preloader';
import { PageTransition } from '@/components/PageTransition';
import { Header } from '@/components/Header';
import { SearchPanel } from '@/components/SearchPanel';
import { MobileDrawer } from '@/components/MobileDrawer';
import { Footer } from '@/components/Footer';
import { AddToCartModal } from '@/components/AddToCartModal';
import { Toast } from '@/components/Toast';

export const metadata: Metadata = {
  title: 'PT Rosgung Sukses Makmur - Sacramental Drink & Kebutuhan Liturgi',
  description:
    'PT Rosgung Sukses Makmur - Penyedia Sacramental Drink, Hosti, Perjamuan Kudus, dan kebutuhan liturgi berkualitas.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>
          <Preloader />
          <PageTransition />
          <Header />
          <SearchPanel />
          <MobileDrawer />
          {children}
          <Footer />
          <AddToCartModal />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}

