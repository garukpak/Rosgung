export type LangCode = 'id' | 'en';

export interface TranslationDict {
  langDisplay: string;
  langLabel: string;
  menuTitle: string;
  navProducts: string;
  navAbout: string;
  navContact: string;
  userOrderHistory: string;
  userChangePassword: string;
  userAddressList: string;
  userLogout: string;
  logoutConfirm: string;
  searchPlaceholder: string;
  searchClose: string;
  searchEmpty: string;
  searchResultPrefix: string;
  resetSearch: string;
  pack50: string;
  categoryHeading: string;
  catHosti: string;
  catCommunion: string;
  catGrande: string;
  catOthers: string;
  quoteText: string;
  quoteRef: string;
  footerProducts: string;
  footerCommunion: string;
  footerHosti: string;
  footerOthers: string;
  footerHowToOrder: string;
  csTitle: string;
  csHours: string;
  pdpStatusLabel: string;
  pdpQtyLabel: string;
  pdpAddToCart: string;
  pdpBuyNow: string;
  pdpDescHeading: string;
  pdpDetailHeading: string;
  pdpExtraLabel: string;
  pdpExtraNote: string;
  cartModalTitle: string;
  cartModalViewCart: string;
  cartModalBackProducts: string;
  cartPageTitle: string;
  cartColProduct: string;
  cartColQty: string;
  cartColSubtotal: string;
  cartStatusPrefix: string;
  cartRemoveItem: string;
  cartEmptyText: string;
  cartStartShopping: string;
  cartTotalWeight: string;
  cartProtectionTitle: string;
  cartProtectionDesc1: string;
  cartProtectionDesc2: string;
  cartSummaryTitle: string;
  cartOrderCount: string;
  cartProtectionLabel: string;
  cartProductionEst: string;
  cartEstPreOrder: string;
  cartEstReady: string;
  cartNextBtn: string;
  cartCheckoutToast: string;
  // Order Detail / Shipping
  orderSummaryTitle: string;
  orderGroupTitle: string;
  orderTotalItems: string;
  orderTotalWeightLabel: string;
  orderProductionTitle: string;
  orderReadyDateLabel: string;
  orderExcludeShipping: string;
  yesLabel: string;
  noLabel: string;
  shippingDetailTitle: string;
  areaDki: string;
  areaOutsideDki: string;
  addressHeading: string;
  changeBtn: string;
  additionalInfoLabel: string;
  selectShippingHeading: string;
  etaLabel: string;
  proceedPaymentBtn: string;
  selectAddressModalTitle: string;
  // Checkout / Payment
  checkoutTitle: string;
  paymentMethodHeading: string;
  seeAllLabel: string;
  showLessLabel: string;
  paymentDetailsHeading: string;
  totalOrderPriceLabel: string;
  totalShippingLabel: string;
  totalInsuranceLabel: string;
  paymentServiceFeeLabel: string;
  appServiceFeeLabel: string;
  ppnLabel: string;
  totalBillLabel: string;
  termsPrefix: string;
  termsLink: string;
  payNowBtn: string;
  paymentSuccessTitle: string;
  paymentSuccessDesc: string;
  paymentOrderNumber: string;
  backToHomeBtn: string;
  // Order Success Page
  orderSuccessTitle: string;
  orderSuccessLine1Prefix: string;
  orderSuccessLine1Suffix: string;
  orderSuccessLine2: string;
  orderInvoiceLabel: string;
  orderCopiedToast: string;
  orderEmailNotice: string;
  orderProfileNotice: string;
  checkOrderStatusBtn: string;
  checkOrderStatusToast: string;
  // Order History Page
  historyPageTitle: string;
  historyTabAll: string;
  historyTabProcessing: string;
  historyTabShipped: string;
  historyTabCompleted: string;
  historyStatusProcessing: string;
  historyStatusShipped: string;
  historyStatusCompleted: string;
  historyViewDetail: string;
  historyHideDetail: string;
  historyBuyAgain: string;
  historyBuyAgainToast: string;
  historyEmptyText: string;
  historyShippingAddress: string;
  historyTrackingLabel: string;
  historyStepPaid: string;
  historyStepProcess: string;
  historyStepShipped: string;
  historyStepCompleted: string;
  // Notifications
  notifTitle: string;
  notifPageTitle: string;
  notifMarkAllRead: string;
  notifMarkAsRead: string;
  notifReadMore: string;
  notifTabAll: string;
  notifTabUnread: string;
  notifTabRead: string;
  notifEmpty: string;
  notifViewOrder: string;
  notifMarkedAllToast: string;
  // Change Password
  cpPageTitle: string;
  cpSubtitle: string;
  cpCurrentLabel: string;
  cpNewLabel: string;
  cpConfirmLabel: string;
  cpHintLength: string;
  cpHintUpper: string;
  cpHintNumber: string;
  cpSaveBtn: string;
  cpCancelBtn: string;
  cpErrRequired: string;
  cpErrTooShort: string;
  cpErrSameAsOld: string;
  cpErrMismatch: string;
  cpSuccessTitle: string;
  cpSuccessToast: string;
  // Address List & Add New Address
  addrPageTitle: string;
  addrAddNewBtn: string;
  addrPrimaryBadge: string;
  addrSetPrimaryBtn: string;
  addrEditBtn: string;
  addrDeleteBtn: string;
  addrDeleteConfirm: string;
  addrModalAddTitle: string;
  addrModalEditTitle: string;
  addrLabelField: string;
  addrLabelPlaceholder: string;
  addrAreaField: string;
  addrStreetField: string;
  addrStreetPlaceholder: string;
  addrPhoneField: string;
  addrPhonePlaceholder: string;
  addrNoteField: string;
  addrNotePlaceholder: string;
  addrSetPrimaryCheck: string;
  addrSaveBtn: string;
  addrErrRequired: string;
  addrAddedToast: string;
  addrUpdatedToast: string;
  addrDeletedToast: string;
  addrPrimaryToast: string;
  // Login Page
  loginWelcome: string;
  loginTagline: string;
  loginCardTitle: string;
  loginEmailLabel: string;
  loginEmailPlaceholder: string;
  loginPasswordLabel: string;
  loginPasswordPlaceholder: string;
  loginRememberMe: string;
  loginForgotPassword: string;
  loginSubmitBtn: string;
  loginCreateAccountBtn: string;
  loginErrEmpty: string;
  loginErrEmail: string;
  loginForgotToast: string;
  loginCreateToast: string;
}

export const translations: Record<LangCode, TranslationDict> = {
  id: {
    langDisplay: 'INDONESIA',
    langLabel: 'Bahasa',
    menuTitle: 'Menu',
    navProducts: 'PRODUCTS',
    navAbout: 'ABOUT',
    navContact: 'CONTACT',
    userOrderHistory: 'History Pembelian',
    userChangePassword: 'Change Password',
    userAddressList: 'Address List',
    userLogout: 'Logout',
    logoutConfirm: 'Apakah Anda yakin ingin keluar dari akun?',
    searchPlaceholder: 'Cari produk perjamuan kudus, hosti, minyak urapan...',
    searchClose: 'Tutup',
    searchEmpty: 'Produk tidak ditemukan untuk',
    searchResultPrefix: 'Menampilkan hasil pencarian untuk',
    resetSearch: 'Tampilkan Semua',
    pack50: 'Isi 50 pcs',
    categoryHeading: 'Kategori Produk',
    catHosti: 'Hosti',
    catCommunion: 'Perjamuan Kudus',
    catGrande: 'Sacramental Drink Grande',
    catOthers: 'Lainnya',
    quoteText:
      'Karena roti adalah satu, maka kita, sekalipun banyak, adalah satu tubuh, karena kita semua mendapat bagian dalam roti yang satu itu.',
    quoteRef: '1 Korintus 10:16-17',
    footerProducts: 'PRODUCTS',
    footerCommunion: 'PERJAMUAN KUDUS',
    footerHosti: 'HOSTI',
    footerOthers: 'LAIN-LAIN',
    footerHowToOrder: 'Cara berbelanja',
    csTitle: 'Layanan Pelanggan',
    csHours: 'Senin - Jumat 09.00 - 17.30 WIB',
    pdpStatusLabel: 'Status Produk',
    pdpQtyLabel: 'Jumlah',
    pdpAddToCart: 'Masukan Keranjang',
    pdpBuyNow: 'Beli Langsung',
    pdpDescHeading: 'DESKRIPSI PRODUK:',
    pdpDetailHeading: 'DETAIL PRODUK:',
    pdpExtraLabel: 'Informasi Tambahan & Pengiriman',
    pdpExtraNote:
      'Simpan di tempat sejuk dan kering, hindari paparan sinar matahari langsung. Pengiriman tersedia untuk area DKI Jakarta dan luar DKI dengan opsi proteksi kemasan ekstra.',
    cartModalTitle: 'Keranjang berhasil ditambahkan',
    cartModalViewCart: 'Lihat Keranjang',
    cartModalBackProducts: 'Kembali ke halaman Produk',
    cartPageTitle: 'KERANJANG BELANJA',
    cartColProduct: 'Barang / Produk',
    cartColQty: 'Jumlah',
    cartColSubtotal: 'Subtotal',
    cartStatusPrefix: 'Status Produk:',
    cartRemoveItem: 'Hapus',
    cartEmptyText: 'Keranjang belanja Anda masih kosong.',
    cartStartShopping: 'Lihat Produk',
    cartTotalWeight: 'Total Berat:',
    cartProtectionTitle: 'Tambah Proteksi Kemasan Extra',
    cartProtectionDesc1:
      'Bubble wrap, box khusus dan/atau packaging tambahan untuk keamanan pengiriman.',
    cartProtectionDesc2: 'Harga layanan ini mengacu pada berat pesanan anda.',
    cartSummaryTitle: 'RINGKASAN PESANAN',
    cartOrderCount: 'Jumlah Pesanan',
    cartProtectionLabel: 'Proteksi Kemasan Extra',
    cartProductionEst: 'Estimasi waktu produksi',
    cartEstPreOrder: '+5 hari kerja',
    cartEstReady: '1-2 hari kerja',
    cartNextBtn: 'Lanjut',
    cartCheckoutToast: 'Melanjutkan ke halaman pengiriman & pembayaran...',
    orderSummaryTitle: 'Ringkasan Pesanan',
    orderGroupTitle: 'Pesanan',
    orderTotalItems: 'Jumlah Barang',
    orderTotalWeightLabel: 'Berat Total Pesanan Anda',
    orderProductionTitle: 'Waktu Produksi Pesanan Anda',
    orderReadyDateLabel: 'Pesanan siap pada',
    orderExcludeShipping: 'Belum termasuk waktu pengiriman',
    yesLabel: 'Ya',
    noLabel: 'Tidak',
    shippingDetailTitle: 'Detail Pengiriman',
    areaDki: 'Area DKI Jakarta',
    areaOutsideDki: 'Luar DKI',
    addressHeading: 'Alamat dan Info Pengiriman',
    changeBtn: 'Ganti',
    additionalInfoLabel: 'Info Tambahan:',
    selectShippingHeading: 'Pilih Metode Pengiriman',
    etaLabel: 'Estimasi tiba',
    proceedPaymentBtn: 'Lanjutkan Pembayaran',
    selectAddressModalTitle: 'Pilih Alamat Pengiriman',
    checkoutTitle: 'Checkout',
    paymentMethodHeading: 'Metode Pembayaran',
    seeAllLabel: 'Lihat semua',
    showLessLabel: 'Tampilkan lebih sedikit',
    paymentDetailsHeading: 'Rincian Pembayaran',
    totalOrderPriceLabel: 'Total harga pesanan',
    totalShippingLabel: 'Total ongkos kirim',
    totalInsuranceLabel: 'Total asuransi pengiriman',
    paymentServiceFeeLabel: 'Biaya payment service',
    appServiceFeeLabel: 'Biaya jasa aplikasi',
    ppnLabel: 'PPN (11%)',
    totalBillLabel: 'Total Tagihan',
    termsPrefix: 'Dengan melanjutkan pembayaran, anda telah menyetujui',
    termsLink: 'syarat & ketentuan pengiriman.',
    payNowBtn: 'Bayar Sekarang',
    paymentSuccessTitle: 'Pesanan Berhasil Dibuat',
    paymentSuccessDesc:
      'Silakan selesaikan pembayaran sesuai metode yang dipilih. Instruksi pembayaran telah dikirim ke email Anda.',
    paymentOrderNumber: 'Nomor Pesanan',
    backToHomeBtn: 'Kembali ke Beranda',
    orderSuccessTitle: 'Pembayaran Diterima & Pesanan Tercatat',
    orderSuccessLine1Prefix: 'Transaksi Anda via',
    orderSuccessLine1Suffix: 'telah berhasil.',
    orderSuccessLine2:
      'Tim kami akan melakukan pengecekan pesanan sebelum order Anda masuk ke proses penyiapan/produksi pre-order.',
    orderInvoiceLabel: 'Nomor Order / Invoice ID',
    orderCopiedToast: 'Nomor Order berhasil disalin.',
    orderEmailNotice: 'Notifikasi telah dikirimkan ke email',
    orderProfileNotice:
      'Silahkan lihat status pesanan/histori pesanan anda pada dashboard profile akun.',
    checkOrderStatusBtn: 'Cek Status Pesanan',
    checkOrderStatusToast: 'Membuka status pesanan pada dashboard akun Anda...',
    historyPageTitle: 'HISTORI PEMBELIAN',
    historyTabAll: 'Semua',
    historyTabProcessing: 'Diproses',
    historyTabShipped: 'Dikirim',
    historyTabCompleted: 'Selesai',
    historyStatusProcessing: 'Diproses',
    historyStatusShipped: 'Dikirim',
    historyStatusCompleted: 'Selesai',
    historyViewDetail: 'Detail Pesanan',
    historyHideDetail: 'Tutup Detail',
    historyBuyAgain: 'Beli Lagi',
    historyBuyAgainToast: 'Produk ditambahkan kembali ke keranjang.',
    historyEmptyText: 'Belum ada pesanan pada status ini.',
    historyShippingAddress: 'Alamat Pengiriman',
    historyTrackingLabel: 'Nomor Resi',
    historyStepPaid: 'Pembayaran Diterima',
    historyStepProcess: 'Pengecekan & Produksi',
    historyStepShipped: 'Dalam Pengiriman',
    historyStepCompleted: 'Pesanan Selesai',
    notifTitle: 'Notifikasi',
    notifPageTitle: 'SEMUA NOTIFIKASI',
    notifMarkAllRead: 'Tandai semua dibaca',
    notifMarkAsRead: 'Tandai dibaca',
    notifReadMore: 'Lihat semua notifikasi',
    notifTabAll: 'Semua',
    notifTabUnread: 'Belum Dibaca',
    notifTabRead: 'Sudah Dibaca',
    notifEmpty: 'Tidak ada notifikasi pada kategori ini.',
    notifViewOrder: 'Lihat Pesanan',
    notifMarkedAllToast: 'Semua notifikasi ditandai sudah dibaca.',
    cpPageTitle: 'UBAH KATA SANDI',
    cpSubtitle: 'Perbarui kata sandi Anda secara berkala untuk menjaga keamanan akun.',
    cpCurrentLabel: 'Kata Sandi Saat Ini',
    cpNewLabel: 'Kata Sandi Baru',
    cpConfirmLabel: 'Konfirmasi Kata Sandi Baru',
    cpHintLength: 'Minimal 8 karakter',
    cpHintUpper: 'Mengandung huruf besar & kecil',
    cpHintNumber: 'Mengandung angka',
    cpSaveBtn: 'Simpan Kata Sandi',
    cpCancelBtn: 'Batal',
    cpErrRequired: 'Semua kolom kata sandi wajib diisi.',
    cpErrTooShort: 'Kata sandi baru minimal terdiri dari 8 karakter.',
    cpErrSameAsOld: 'Kata sandi baru tidak boleh sama dengan kata sandi saat ini.',
    cpErrMismatch: 'Konfirmasi kata sandi baru tidak cocok.',
    cpSuccessTitle: 'Kata sandi Anda berhasil diperbarui.',
    cpSuccessToast: 'Kata sandi berhasil diperbarui.',
    addrPageTitle: 'DAFTAR ALAMAT',
    addrAddNewBtn: 'Tambah Alamat Baru',
    addrPrimaryBadge: 'Alamat Utama',
    addrSetPrimaryBtn: 'Jadikan Utama',
    addrEditBtn: 'Ubah',
    addrDeleteBtn: 'Hapus',
    addrDeleteConfirm: 'Apakah Anda yakin ingin menghapus alamat ini?',
    addrModalAddTitle: 'Tambah Alamat Baru',
    addrModalEditTitle: 'Ubah Alamat',
    addrLabelField: 'Label Alamat',
    addrLabelPlaceholder: 'Contoh: Gereja, Rumah, Sekretariat',
    addrAreaField: 'Area Pengiriman',
    addrStreetField: 'Alamat Lengkap',
    addrStreetPlaceholder: 'Nama jalan, blok/nomor, kecamatan, kota, provinsi',
    addrPhoneField: 'Nomor Telepon / CP',
    addrPhonePlaceholder: 'Contoh: 0812 3456 7890',
    addrNoteField: 'Info Tambahan (Opsional)',
    addrNotePlaceholder: 'Contoh: Pagar kuning, konfirmasi dengan sekuriti',
    addrSetPrimaryCheck: 'Jadikan sebagai alamat utama pengiriman',
    addrSaveBtn: 'Simpan Alamat',
    addrErrRequired: 'Label alamat, alamat lengkap, dan nomor telepon wajib diisi.',
    addrAddedToast: 'Alamat baru berhasil ditambahkan.',
    addrUpdatedToast: 'Alamat berhasil diperbarui.',
    addrDeletedToast: 'Alamat berhasil dihapus.',
    addrPrimaryToast: 'Alamat utama pengiriman diperbarui.',
    loginWelcome: 'Selamat Datang di',
    loginTagline:
      'Terpercaya sejak 2010 khusus mendistribusikan produk - produk perjamuan kudus.',
    loginCardTitle: 'Log in ke dalam akun anda',
    loginEmailLabel: 'Alamat Email',
    loginEmailPlaceholder: 'Masukan alamat email anda',
    loginPasswordLabel: 'Kata Sandi / Password',
    loginPasswordPlaceholder: 'Masukan kata sandi',
    loginRememberMe: 'Ingat saya',
    loginForgotPassword: 'Lupa Password?',
    loginSubmitBtn: 'Masuk',
    loginCreateAccountBtn: 'Buat Akun',
    loginErrEmpty: 'Mohon masukan alamat email dan kata sandi Anda.',
    loginErrEmail: 'Format alamat email tidak valid.',
    loginForgotToast: 'Tautan reset kata sandi akan dikirim ke email Anda.',
    loginCreateToast: 'Halaman pendaftaran akun segera tersedia.',
  },
  en: {
    langDisplay: 'ENGLISH',
    langLabel: 'Language',
    menuTitle: 'Menu',
    navProducts: 'PRODUCTS',
    navAbout: 'ABOUT',
    navContact: 'CONTACT',
    userOrderHistory: 'Order History',
    userChangePassword: 'Change Password',
    userAddressList: 'Address List',
    userLogout: 'Logout',
    logoutConfirm: 'Are you sure you want to log out?',
    searchPlaceholder: 'Search sacramental drinks, wafers, anointing oil...',
    searchClose: 'Close',
    searchEmpty: 'No products found for',
    searchResultPrefix: 'Showing search results for',
    resetSearch: 'Show All',
    pack50: 'Pack of 50 pcs',
    categoryHeading: 'Product Categories',
    catHosti: 'Communion Wafers',
    catCommunion: 'Holy Communion',
    catGrande: 'Sacramental Drink Grande',
    catOthers: 'Others',
    quoteText:
      'Because there is one loaf, we, who are many, are one body, for we all share the one loaf.',
    quoteRef: '1 Corinthians 10:16-17',
    footerProducts: 'PRODUCTS',
    footerCommunion: 'HOLY COMMUNION',
    footerHosti: 'WAFERS',
    footerOthers: 'OTHERS',
    footerHowToOrder: 'How to Order',
    csTitle: 'Customer Service',
    csHours: 'Monday - Friday 09:00 - 17:30 WIB',
    pdpStatusLabel: 'Product Status',
    pdpQtyLabel: 'Quantity',
    pdpAddToCart: 'Add to Cart',
    pdpBuyNow: 'Buy Now',
    pdpDescHeading: 'PRODUCT DESCRIPTION:',
    pdpDetailHeading: 'PRODUCT DETAILS:',
    pdpExtraLabel: 'Additional & Shipping Info',
    pdpExtraNote:
      'Store in a cool, dry place away from direct sunlight. Delivery is available for Greater Jakarta (DKI Jakarta) and outside DKI with optional extra packaging protection.',
    cartModalTitle: 'Successfully added to cart',
    cartModalViewCart: 'View Cart',
    cartModalBackProducts: 'Back to Products',
    cartPageTitle: 'SHOPPING CART',
    cartColProduct: 'Item / Product',
    cartColQty: 'Quantity',
    cartColSubtotal: 'Subtotal',
    cartStatusPrefix: 'Product Status:',
    cartRemoveItem: 'Remove',
    cartEmptyText: 'Your shopping cart is currently empty.',
    cartStartShopping: 'Browse Products',
    cartTotalWeight: 'Total Weight:',
    cartProtectionTitle: 'Add Extra Packaging Protection',
    cartProtectionDesc1:
      'Bubble wrap, special box and/or extra packaging for safer delivery.',
    cartProtectionDesc2:
      'Service fee is calculated based on your total order weight.',
    cartSummaryTitle: 'ORDER SUMMARY',
    cartOrderCount: 'Total Orders',
    cartProtectionLabel: 'Extra Packaging Protection',
    cartProductionEst: 'Estimated production time',
    cartEstPreOrder: '+5 working days',
    cartEstReady: '1-2 working days',
    cartNextBtn: 'Continue',
    cartCheckoutToast: 'Proceeding to shipping & payment...',
    orderSummaryTitle: 'Order Summary',
    orderGroupTitle: 'Order',
    orderTotalItems: 'Total Items',
    orderTotalWeightLabel: 'Total Order Weight',
    orderProductionTitle: 'Order Production Time',
    orderReadyDateLabel: 'Order ready on',
    orderExcludeShipping: 'Excluding delivery time',
    yesLabel: 'Yes',
    noLabel: 'No',
    shippingDetailTitle: 'Shipping Details',
    areaDki: 'DKI Jakarta Area',
    areaOutsideDki: 'Outside DKI',
    addressHeading: 'Shipping Address & Info',
    changeBtn: 'Change',
    additionalInfoLabel: 'Additional Info:',
    selectShippingHeading: 'Select Shipping Method',
    etaLabel: 'Estimated arrival',
    proceedPaymentBtn: 'Proceed to Payment',
    selectAddressModalTitle: 'Select Shipping Address',
    checkoutTitle: 'Checkout',
    paymentMethodHeading: 'Payment Method',
    seeAllLabel: 'See all',
    showLessLabel: 'Show less',
    paymentDetailsHeading: 'Payment Details',
    totalOrderPriceLabel: 'Total order price',
    totalShippingLabel: 'Total shipping cost',
    totalInsuranceLabel: 'Shipping insurance',
    paymentServiceFeeLabel: 'Payment service fee',
    appServiceFeeLabel: 'Application service fee',
    ppnLabel: 'VAT (11%)',
    totalBillLabel: 'Total Bill',
    termsPrefix: 'By proceeding with payment, you agree to our',
    termsLink: 'shipping terms & conditions.',
    payNowBtn: 'Pay Now',
    paymentSuccessTitle: 'Order Successfully Created',
    paymentSuccessDesc:
      'Please complete your payment using the selected method. Payment instructions have been sent to your email.',
    paymentOrderNumber: 'Order Number',
    backToHomeBtn: 'Back to Home',
    orderSuccessTitle: 'Payment Received & Order Recorded',
    orderSuccessLine1Prefix: 'Your transaction via',
    orderSuccessLine1Suffix: 'was successful.',
    orderSuccessLine2:
      'Our team will review your order before it enters the preparation/pre-order production process.',
    orderInvoiceLabel: 'Order Number / Invoice ID',
    orderCopiedToast: 'Order ID copied to clipboard.',
    orderEmailNotice: 'Notification has been sent to',
    orderProfileNotice:
      'Please check your order status/order history on your account profile dashboard.',
    checkOrderStatusBtn: 'Check Order Status',
    checkOrderStatusToast: 'Opening order status on your account dashboard...',
    historyPageTitle: 'ORDER HISTORY',
    historyTabAll: 'All',
    historyTabProcessing: 'Processing',
    historyTabShipped: 'Shipped',
    historyTabCompleted: 'Completed',
    historyStatusProcessing: 'Processing',
    historyStatusShipped: 'Shipped',
    historyStatusCompleted: 'Completed',
    historyViewDetail: 'Order Details',
    historyHideDetail: 'Hide Details',
    historyBuyAgain: 'Buy Again',
    historyBuyAgainToast: 'Items added back to your cart.',
    historyEmptyText: 'No orders found in this status.',
    historyShippingAddress: 'Shipping Address',
    historyTrackingLabel: 'Tracking Number',
    historyStepPaid: 'Payment Received',
    historyStepProcess: 'Review & Production',
    historyStepShipped: 'In Delivery',
    historyStepCompleted: 'Completed',
    notifTitle: 'Notifications',
    notifPageTitle: 'ALL NOTIFICATIONS',
    notifMarkAllRead: 'Mark all as read',
    notifMarkAsRead: 'Mark as read',
    notifReadMore: 'Read more',
    notifTabAll: 'All',
    notifTabUnread: 'Unread',
    notifTabRead: 'Read',
    notifEmpty: 'No notifications in this category.',
    notifViewOrder: 'View Order',
    notifMarkedAllToast: 'All notifications marked as read.',
    cpPageTitle: 'CHANGE PASSWORD',
    cpSubtitle: 'Update your password regularly to keep your account secure.',
    cpCurrentLabel: 'Current Password',
    cpNewLabel: 'New Password',
    cpConfirmLabel: 'Confirm New Password',
    cpHintLength: 'At least 8 characters',
    cpHintUpper: 'Contains uppercase & lowercase letters',
    cpHintNumber: 'Contains a number',
    cpSaveBtn: 'Save Password',
    cpCancelBtn: 'Cancel',
    cpErrRequired: 'All password fields are required.',
    cpErrTooShort: 'New password must be at least 8 characters long.',
    cpErrSameAsOld: 'New password must be different from your current password.',
    cpErrMismatch: 'Password confirmation does not match.',
    cpSuccessTitle: 'Your password has been updated successfully.',
    cpSuccessToast: 'Password updated successfully.',
    addrPageTitle: 'ADDRESS LIST',
    addrAddNewBtn: 'Add New Address',
    addrPrimaryBadge: 'Primary',
    addrSetPrimaryBtn: 'Set as Primary',
    addrEditBtn: 'Edit',
    addrDeleteBtn: 'Delete',
    addrDeleteConfirm: 'Are you sure you want to delete this address?',
    addrModalAddTitle: 'Add New Address',
    addrModalEditTitle: 'Edit Address',
    addrLabelField: 'Address Label',
    addrLabelPlaceholder: 'e.g., Church, Home, Office',
    addrAreaField: 'Delivery Area',
    addrStreetField: 'Full Address',
    addrStreetPlaceholder: 'Street name, block/number, district, city, province',
    addrPhoneField: 'Phone Number / Contact',
    addrPhonePlaceholder: 'e.g., 0812 3456 7890',
    addrNoteField: 'Additional Info (Optional)',
    addrNotePlaceholder: 'e.g., Yellow gate, please confirm with security',
    addrSetPrimaryCheck: 'Set as primary shipping address',
    addrSaveBtn: 'Save Address',
    addrErrRequired: 'Address label, full address, and phone number are required.',
    addrAddedToast: 'New address added successfully.',
    addrUpdatedToast: 'Address updated successfully.',
    addrDeletedToast: 'Address deleted successfully.',
    addrPrimaryToast: 'Primary shipping address updated.',
    loginWelcome: 'Welcome to',
    loginTagline:
      'Trusted since 2010 specializing in distributing holy communion products.',
    loginCardTitle: 'Log in to your account',
    loginEmailLabel: 'Email Address',
    loginEmailPlaceholder: 'Enter your email address',
    loginPasswordLabel: 'Password',
    loginPasswordPlaceholder: 'Enter your password',
    loginRememberMe: 'Remember me',
    loginForgotPassword: 'Forgot Password?',
    loginSubmitBtn: 'Sign In',
    loginCreateAccountBtn: 'Create Account',
    loginErrEmpty: 'Please enter your email address and password.',
    loginErrEmail: 'Please enter a valid email address.',
    loginForgotToast: 'Password reset link will be sent to your email.',
    loginCreateToast: 'Account registration page is coming soon.',
  },
};

