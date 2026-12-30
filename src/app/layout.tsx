import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import { AppShell } from '@/components/AppShell';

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
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
