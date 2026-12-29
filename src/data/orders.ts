import { CartItem } from './products';

export type OrderStatus = 'processing' | 'shipped' | 'completed';

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  status: OrderStatus;
  paymentMethod: string;
  shippingMethod: string;
  shippingFee: number;
  extraProtection: boolean;
  protectionFee: number;
  addressText: string;
  addressPhone: string;
  email: string;
  trackingNumber?: string;
  estimatedReadyDate: string;
  totalAmount: number;
  items: CartItem[];
}

export const DEFAULT_ORDER_HISTORY: OrderRecord[] = [
  {
    orderId: '123 1231 123',
    createdAt: '29 Desember 2026',
    status: 'processing',
    paymentMethod: 'BCA Virtual Account',
    shippingMethod: 'J&T',
    shippingFee: 350000,
    extraProtection: true,
    protectionFee: 130000,
    addressText:
      'Jl. Lorem Ipsum dolor sit Amet 12 Blok C No 49, Kecamatan Sukamaju, Jakarta Barat, DKI Jakarta',
    addressPhone: '081 2391 8427',
    email: 'nama@email.com',
    estimatedReadyDate: '29 Oktober 2027',
    totalAmount: 584400,
    items: [
      {
        id: 'hist-1a',
        slug: 'sacramental-drink-box',
        name: 'SACRAMENTAL DRINK BOX',
        image: '/images/Sample-Mid-Thmb-1.png',
        pack: 'Isi 50 pcs',
        status: 'Pre Order',
        unitPrice: 100000,
        weightKg: 0.1,
        quantity: 2,
      },
    ],
  },
  {
    orderId: '418 9052 314',
    createdAt: '18 Desember 2026',
    status: 'shipped',
    paymentMethod: 'Gopay',
    shippingMethod: 'Premium Shipment',
    shippingFee: 350000,
    extraProtection: true,
    protectionFee: 130000,
    addressText: 'Jl. Medan Merdeka Selatan No. 18, Gambir, Jakarta Pusat, DKI Jakarta',
    addressPhone: '0812 8890 4421',
    email: 'nama@email.com',
    trackingNumber: 'RSG-JKT-882910',
    estimatedReadyDate: '22 Desember 2026',
    totalAmount: 900760,
    items: [
      {
        id: 'hist-2a',
        slug: 'sacramental-drink-box-intl',
        name: 'SACRAMENTAL DRINK BOX - INTL',
        image: '/images/Sample-Mid-Thmb-2.png',
        pack: 'Isi 50 pcs',
        status: 'Ready Stock',
        unitPrice: 100000,
        weightKg: 0.1,
        quantity: 3,
      },
      {
        id: 'hist-2b',
        slug: 'scented-anointing-oil',
        name: '1 PACK SCENTED ANOINTING OIL',
        image: '/images/Sample-Mid-Thmb-3.png',
        pack: 'Isi 50 pcs',
        status: 'Ready Stock',
        unitPrice: 100000,
        weightKg: 0.15,
        quantity: 1,
      },
    ],
  },
  {
    orderId: '792 3310 885',
    createdAt: '02 Desember 2026',
    status: 'completed',
    paymentMethod: 'OVO',
    shippingMethod: 'Go Sent',
    shippingFee: 15000,
    extraProtection: false,
    protectionFee: 0,
    addressText:
      'Jl. Lorem Ipsum dolor sit Amet 12 Blok C No 49, Kecamatan Sukamaju, Jakarta Barat, DKI Jakarta',
    addressPhone: '081 2391 8427',
    email: 'nama@email.com',
    trackingNumber: 'GS-20261202-9912',
    estimatedReadyDate: '04 Desember 2026',
    totalAmount: 235760,
    items: [
      {
        id: 'hist-3a',
        slug: 'anggur-perjamuan-kudus-cana',
        name: 'ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR',
        image: '/images/Sample-Mid-Thmb-4.png',
        pack: 'Isi 50 pcs',
        status: 'Ready Stock',
        unitPrice: 100000,
        weightKg: 1,
        quantity: 2,
      },
    ],
  },
];

