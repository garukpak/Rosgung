export type CategorySlug =
  | 'hosti'
  | 'perjamuan-kudus'
  | 'sacramental-drink-grande'
  | 'lainnya';

export interface Product {
  slug: string;
  name: string;
  price: string;
  unitPrice: number;
  weightKg: number;
  pack: string;
  status: 'Pre Order' | 'Ready Stock';
  images: string[];
  categories: CategorySlug[];
  description: string;
  details: string[];
  origin: string;
}

export interface CatalogItem {
  id: string;
  slug: string;
  name: string;
  image: string;
  pack: string;
  price: string;
  status: 'Pre Order' | 'Ready Stock';
  categories: CategorySlug[];
}

export interface CartItem {
  id: string;
  slug: string;
  name: string;
  image: string;
  pack: string;
  status: 'Pre Order' | 'Ready Stock';
  unitPrice: number;
  weightKg: number;
  quantity: number;
}

export const PROTECTION_FEE = 130000;

export const PRODUCTS: Product[] = [
  {
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX',
    price: 'IDR 100.000',
    unitPrice: 100000,
    weightKg: 0.1,
    pack: 'Isi 50 pcs',
    status: 'Pre Order',
    images: ['/images/Sample-Mid-Thmb-1.png'],
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
    description:
      'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam, quis nostrud exerci tation ullamcorper suscipit lobortis nisl ut aliquip ex ea commodo con',
    details: [
      'Isi 50 pcs @ Hosti ayat + Anggur perjamuan',
      'Dimensi box: 22 x 30 x 9 cm',
      'Berat per box: 100 gr',
      'Pre Order Product',
    ],
    origin: 'Made in Indonesia',
  },
  {
    slug: 'sacramental-drink-box-intl',
    name: 'SACRAMENTAL DRINK BOX - INTL',
    price: 'IDR 100.000',
    unitPrice: 100000,
    weightKg: 0.1,
    pack: 'Isi 50 pcs',
    status: 'Ready Stock',
    images: ['/images/Sample-Mid-Thmb-2.png'],
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
    description:
      'Kemasan edisi internasional berisi 50 cup perjamuan kudus siap saji yang higienis dan praktis untuk pelayanan gereja serta persekutuan.',
    details: [
      'Isi 50 pcs @ Hosti + Anggur perjamuan edisi internasional',
      'Dimensi box: 22 x 30 x 9 cm',
      'Berat per box: 100 gr',
      'Ready Stock Product',
    ],
    origin: 'Made in Indonesia',
  },
  {
    slug: 'scented-anointing-oil',
    name: '1 PACK SCENTED ANOINTING OIL',
    price: 'IDR 100.000',
    unitPrice: 100000,
    weightKg: 0.15,
    pack: 'Isi 50 pcs',
    status: 'Ready Stock',
    images: ['/images/Sample-Mid-Thmb-3.png'],
    categories: ['hosti', 'lainnya'],
    description:
      'Minyak urapan beraroma lembut berkualitas tinggi yang dikemas secara higienis dalam botol praktis untuk kebutuhan pelayanan doa dan liturgi.',
    details: [
      '1 Pack berisi varian botol minyak urapan beraroma',
      'Kemasan botol kaca tersegel rapi',
      'Berat per pack: 150 gr',
      'Ready Stock Product',
    ],
    origin: 'Made in Indonesia',
  },
  {
    slug: 'anggur-perjamuan-kudus-cana',
    name: 'ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR',
    price: 'IDR 100.000',
    unitPrice: 100000,
    weightKg: 1,
    pack: 'Isi 50 pcs',
    status: 'Ready Stock',
    images: ['/images/Sample-Mid-Thmb-4.png'],
    categories: ['hosti', 'perjamuan-kudus'],
    description:
      'Anggur perjamuan kudus Cana dalam kemasan botol besar khusus untuk upacara gerejawi dengan cita rasa anggur alami berkualitas.',
    details: [
      'Kemasan botol besar khusus pelayanan perjamuan kudus',
      'Tersegel higienis & siap saji',
      'Netto: 1 Liter',
      'Ready Stock Product',
    ],
    origin: 'Made in Indonesia',
  },
];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, p])
);

export const CATALOG_ITEMS: CatalogItem[] = [
  // Baris 1
  {
    id: 'cat-1',
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX',
    image: '/images/Sample-Mid-Thmb-1.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Pre Order',
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
  },
  {
    id: 'cat-2',
    slug: 'sacramental-drink-box-intl',
    name: 'SACRAMENTAL DRINK BOX - INTL',
    image: '/images/Sample-Mid-Thmb-2.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
  },
  {
    id: 'cat-3',
    slug: 'scented-anointing-oil',
    name: '1 PACK SCENTED ANOINTING OIL',
    image: '/images/Sample-Mid-Thmb-3.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'lainnya'],
  },
  {
    id: 'cat-4',
    slug: 'anggur-perjamuan-kudus-cana',
    name: 'ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR',
    image: '/images/Sample-Mid-Thmb-4.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus'],
  },
  // Baris 2 (mengikuti urutan gambar PDF desain halaman Products)
  {
    id: 'cat-5',
    slug: 'scented-anointing-oil',
    name: 'SACRAMENTAL DRINK BOX',
    image: '/images/Sample-Mid-Thmb-3.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Pre Order',
    categories: ['hosti', 'lainnya'],
  },
  {
    id: 'cat-6',
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX - INTL',
    image: '/images/Sample-Mid-Thmb-1.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
  },
  {
    id: 'cat-7',
    slug: 'anggur-perjamuan-kudus-cana',
    name: '1 PACK SCENTED ANOINTING OIL',
    image: '/images/Sample-Mid-Thmb-4.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus'],
  },
  {
    id: 'cat-8',
    slug: 'sacramental-drink-box-intl',
    name: 'ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR',
    image: '/images/Sample-Mid-Thmb-2.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
  },
  // Baris 3
  {
    id: 'cat-9',
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX',
    image: '/images/Sample-Mid-Thmb-1.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Pre Order',
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
  },
  {
    id: 'cat-10',
    slug: 'sacramental-drink-box-intl',
    name: 'SACRAMENTAL DRINK BOX - INTL',
    image: '/images/Sample-Mid-Thmb-2.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus', 'sacramental-drink-grande'],
  },
  {
    id: 'cat-11',
    slug: 'scented-anointing-oil',
    name: '1 PACK SCENTED ANOINTING OIL',
    image: '/images/Sample-Mid-Thmb-3.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'lainnya'],
  },
  {
    id: 'cat-12',
    slug: 'anggur-perjamuan-kudus-cana',
    name: 'ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR',
    image: '/images/Sample-Mid-Thmb-4.png',
    pack: 'Isi 50 pcs',
    price: 'IDR 100.000',
    status: 'Ready Stock',
    categories: ['hosti', 'perjamuan-kudus'],
  },
];

export const DEFAULT_SAMPLE_CART_ITEMS: CartItem[] = [
  {
    id: 'sample-1',
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX LOREM IPSUM',
    image: '/images/Sample-Mid-Thmb-1.png',
    pack: 'Isi 50 pcs',
    status: 'Pre Order',
    unitPrice: 100000,
    weightKg: 0.1,
    quantity: 999,
  },
  {
    id: 'sample-2',
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX',
    image: '/images/Sample-Mid-Thmb-1.png',
    pack: 'Isi 50 pcs',
    status: 'Pre Order',
    unitPrice: 100000,
    weightKg: 0.1,
    quantity: 999,
  },
  {
    id: 'sample-3',
    slug: 'sacramental-drink-box',
    name: 'SACRAMENTAL DRINK BOX',
    image: '/images/Sample-Mid-Thmb-1.png',
    pack: 'Isi 50 pcs',
    status: 'Pre Order',
    unitPrice: 100000,
    weightKg: 0.1,
    quantity: 999,
  },
];

export function formatNumberID(num: number): string {
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatIDR(amount: number): string {
  return `IDR ${formatNumberID(amount)}`;
}

export function formatRp(amount: number): string {
  return `Rp. ${formatNumberID(amount)}`;
}

export function formatWeight(totalKg: number): string {
  const rounded = Math.round(totalKg * 10) / 10;
  const display = Number.isInteger(rounded)
    ? String(rounded)
    : rounded.toFixed(1).replace('.', ',');
  return `${display} kg`;
}

