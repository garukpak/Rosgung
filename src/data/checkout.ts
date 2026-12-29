export type DeliveryArea = 'dki' | 'luar-dki';

export interface ShippingOption {
  id: string;
  name: string;
  mobileName?: string;
  fee: number;
  eta: string;
  note?: string;
  area: DeliveryArea | 'all';
  featured?: boolean;
}

export interface ShippingAddress {
  id: string;
  label: string;
  street: string;
  phone: string;
  note: string;
  area: DeliveryArea;
}

export interface PaymentMethod {
  id: string;
  name: string;
  balance?: string;
  serviceFee: number;
  badgeType: 'bca' | 'gopay' | 'ovo' | 'dana' | 'mandiri' | 'bni' | 'qris';
  isExtra?: boolean;
}

export const DEFAULT_ADDRESSES: ShippingAddress[] = [
  {
    id: 'addr-1',
    label: 'Gereja / Utama (Jakarta Barat)',
    street:
      'Jl. Lorem Ipsum dolor sit Amet 12 Blok C No 49, Kecamatan Sukamaju, Jakarta Barat, DKI Jakarta',
    phone: '081 2391 8427',
    note: 'Pagar kuning, mohon konfirmasi dengan sekuriti',
    area: 'dki',
  },
  {
    id: 'addr-2',
    label: 'Sekretariat (Jakarta Pusat)',
    street: 'Jl. Medan Merdeka Selatan No. 18, Gambir, Jakarta Pusat, DKI Jakarta',
    phone: '0812 8890 4421',
    note: 'Titip di resepsionis lantai 1',
    area: 'dki',
  },
  {
    id: 'addr-3',
    label: 'Cabang Bandung (Luar DKI)',
    street: 'Jl. Dago Pakar Raya No. 24, Cimenyan, Bandung, Jawa Barat',
    phone: '0813 2219 7701',
    note: 'Hubungi staf penerima sebelum tiba',
    area: 'luar-dki',
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'premium-shipment',
    name: 'Premium Shipment',
    mobileName: 'Shipment by Rosgung',
    fee: 350000,
    eta: '29 November 2027',
    note: 'Jasa pengiriman dari Rosgung khusus di wilayah Jabodetabek dengan standard premium dan garansi pengiriman',
    area: 'dki',
    featured: true,
  },
  {
    id: 'jnt',
    name: 'J&T',
    fee: 350000,
    eta: '29 November 2027',
    area: 'all',
  },
  {
    id: 'lalamove',
    name: 'Lala Move',
    fee: 350000,
    eta: '29 November 2027',
    area: 'dki',
  },
  {
    id: 'gosend',
    name: 'Go Sent',
    fee: 15000,
    eta: '29 November 2027',
    area: 'dki',
  },
  {
    id: 'paxel',
    name: 'Paxel',
    fee: 350000,
    eta: '29 November 2027',
    area: 'all',
  },
  {
    id: 'jne-cargo',
    name: 'JNE Trucking (Cargo)',
    fee: 280000,
    eta: '2 Desember 2027',
    area: 'luar-dki',
  },
  {
    id: 'sicepat-cargo',
    name: 'SiCepat Gokil',
    fee: 310000,
    eta: '1 Desember 2027',
    area: 'luar-dki',
  },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'bca-va',
    name: 'BCA Virtual Account',
    serviceFee: 39000,
    badgeType: 'bca',
  },
  {
    id: 'gopay',
    name: 'Gopay',
    balance: 'Saldo: Rp. 200.000.000',
    serviceFee: 15000,
    badgeType: 'gopay',
  },
  {
    id: 'ovo',
    name: 'OVO',
    balance: 'Saldo: Rp. 100.232',
    serviceFee: 15000,
    badgeType: 'ovo',
  },
  {
    id: 'dana',
    name: 'DANA',
    balance: 'Saldo: Rp. 123.123',
    serviceFee: 15000,
    badgeType: 'dana',
  },
  {
    id: 'mandiri-va',
    name: 'Mandiri Virtual Account',
    serviceFee: 39000,
    badgeType: 'mandiri',
    isExtra: true,
  },
  {
    id: 'bni-va',
    name: 'BNI Virtual Account',
    serviceFee: 39000,
    badgeType: 'bni',
    isExtra: true,
  },
  {
    id: 'qris',
    name: 'QRIS',
    serviceFee: 10000,
    badgeType: 'qris',
    isExtra: true,
  },
];

export const SHIPPING_INSURANCE_FEE = 3000;
export const APP_SERVICE_FEE = 1000;
export const PPN_RATE = 0.11;

