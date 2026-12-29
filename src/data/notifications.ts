export type NotificationType = 'payment' | 'production' | 'shipping' | 'completed';

export interface NotificationItem {
  id: string;
  orderId: string;
  type: NotificationType;
  titleId: string;
  titleEn: string;
  messageId: string;
  messageEn: string;
  timeId: string;
  timeEn: string;
  isRead: boolean;
}

export const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    orderId: '123 1231 123',
    type: 'payment',
    titleId: 'Pembayaran Diterima',
    titleEn: 'Payment Received',
    messageId:
      'Pembayaran pesanan #123 1231 123 (SACRAMENTAL DRINK BOX) via BCA Virtual Account telah diverifikasi.',
    messageEn:
      'Payment for order #123 1231 123 (SACRAMENTAL DRINK BOX) via BCA Virtual Account has been verified.',
    timeId: '10 menit lalu',
    timeEn: '10 mins ago',
    isRead: false,
  },
  {
    id: 'notif-2',
    orderId: '123 1231 123',
    type: 'production',
    titleId: 'Pesanan Masuk Antrean Produksi',
    titleEn: 'Order Entered Production Queue',
    messageId:
      'Pesanan Pre Order #123 1231 123 sedang disiapkan tim kami. Estimasi siap pada 29 Oktober 2027.',
    messageEn:
      'Pre-Order #123 1231 123 is being prepared by our team. Estimated ready date: 29 October 2027.',
    timeId: '2 jam lalu',
    timeEn: '2 hours ago',
    isRead: false,
  },
  {
    id: 'notif-3',
    orderId: '418 9052 314',
    type: 'shipping',
    titleId: 'Pesanan Sedang Dikirim',
    titleEn: 'Order In Delivery',
    messageId:
      'Pesanan #418 9052 314 telah diserahkan ke kurir Premium Shipment dengan nomor resi RSG-JKT-882910.',
    messageEn:
      'Order #418 9052 314 has been handed over to Premium Shipment with tracking number RSG-JKT-882910.',
    timeId: '18 Des 2026',
    timeEn: '18 Dec 2026',
    isRead: false,
  },
  {
    id: 'notif-4',
    orderId: '418 9052 314',
    type: 'production',
    titleId: 'Pengemasan Extra Selesai',
    titleEn: 'Extra Packaging Completed',
    messageId:
      'Pesanan #418 9052 314 telah dikemas dengan Proteksi Kemasan Extra dan siap diambil kurir.',
    messageEn:
      'Order #418 9052 314 has been packed with Extra Packaging Protection and is ready for courier pickup.',
    timeId: '17 Des 2026',
    timeEn: '17 Dec 2026',
    isRead: true,
  },
  {
    id: 'notif-5',
    orderId: '792 3310 885',
    type: 'completed',
    titleId: 'Pesanan Telah Diterima',
    titleEn: 'Order Delivered & Completed',
    messageId:
      'Pesanan #792 3310 885 (ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR) telah diterima di alamat tujuan.',
    messageEn:
      'Order #792 3310 885 (ANGGUR PERJAMUAN KUDUS - CANA BOTOL BESAR) has been delivered to your address.',
    timeId: '04 Des 2026',
    timeEn: '04 Dec 2026',
    isRead: true,
  },
  {
    id: 'notif-6',
    orderId: '792 3310 885',
    type: 'shipping',
    titleId: 'Kurir Menuju Lokasi Anda',
    titleEn: 'Courier On The Way',
    messageId:
      'Kurir Go Sent sedang mengantar pesanan #792 3310 885 ke alamat Jakarta Barat.',
    messageEn:
      'Go Sent courier is delivering order #792 3310 885 to your West Jakarta address.',
    timeId: '04 Des 2026',
    timeEn: '04 Dec 2026',
    isRead: true,
  },
  {
    id: 'notif-7',
    orderId: '792 3310 885',
    type: 'payment',
    titleId: 'Pembayaran OVO Berhasil',
    titleEn: 'OVO Payment Confirmed',
    messageId:
      'Transaksi pesanan #792 3310 885 melalui OVO sebesar Rp. 235.760 telah berhasil tercatat.',
    messageEn:
      'Transaction for order #792 3310 885 via OVO totaling Rp. 235.760 has been recorded.',
    timeId: '02 Des 2026',
    timeEn: '02 Dec 2026',
    isRead: true,
  },
];

