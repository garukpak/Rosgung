'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  CartItem,
  DEFAULT_SAMPLE_CART_ITEMS,
  Product,
} from '@/data/products';
import {
  DEFAULT_ADDRESSES,
  DeliveryArea,
  PAYMENT_METHODS,
  PaymentMethod,
  SHIPPING_OPTIONS,
  ShippingAddress,
  ShippingOption,
} from '@/data/checkout';
import { DEFAULT_ORDER_HISTORY, OrderRecord } from '@/data/orders';
import { DEFAULT_NOTIFICATIONS, NotificationItem } from '@/data/notifications';
import { LangCode, TranslationDict, translations } from '@/data/translations';

const LANG_KEY = 'rosgung_lang';
const CART_ITEMS_KEY = 'rosgung_cart_items';
const CART_PROTECTION_KEY = 'rosgung_cart_protection';
const SHIPPING_ID_KEY = 'rosgung_shipping_id';
const ADDRESSES_KEY = 'rosgung_addresses';
const ADDRESS_ID_KEY = 'rosgung_address_id';
const PAYMENT_ID_KEY = 'rosgung_payment_id';
const LAST_ORDER_KEY = 'rosgung_last_order';
const ORDER_HISTORY_KEY = 'rosgung_order_history';
const NOTIFICATIONS_KEY = 'rosgung_notifications';

export interface CompletedOrder {
  orderId: string;
  paymentMethod: string;
  email: string;
}

const DEFAULT_COMPLETED_ORDER: CompletedOrder = {
  orderId: '123 1231 123',
  paymentMethod: 'BCA Virtual Account',
  email: 'nama@email.com',
};

interface StoreContextValue {
  lang: LangCode;
  t: TranslationDict;
  setLang: (lang: LangCode) => void;

  // Cart state
  cartItems: CartItem[];
  cartBadgeCount: number;
  extraProtection: boolean;
  setExtraProtection: (checked: boolean) => void;
  addToCart: (product: Product, quantity: number) => void;
  updateCartItemQty: (id: string, quantity: number) => void;
  removeCartItem: (id: string) => void;
  clearCart: () => void;

  // Shipping & Checkout state
  deliveryArea: DeliveryArea;
  setDeliveryArea: (area: DeliveryArea) => void;
  addresses: ShippingAddress[];
  selectedAddress: ShippingAddress;
  setSelectedAddressId: (id: string) => void;
  addAddress: (input: Omit<ShippingAddress, 'id'>, setAsPrimary?: boolean) => ShippingAddress;
  updateAddress: (id: string, input: Omit<ShippingAddress, 'id'>, setAsPrimary?: boolean) => void;
  deleteAddress: (id: string) => void;
  selectedShipping: ShippingOption;
  setSelectedShippingId: (id: string) => void;
  selectedPayment: PaymentMethod;
  setSelectedPaymentId: (id: string) => void;
  lastOrder: CompletedOrder;
  recordCompletedOrder: (order: CompletedOrder, fullRecord?: OrderRecord) => void;
  orderHistory: OrderRecord[];
  reorderItems: (items: CartItem[]) => void;

  // Notifications
  notifications: NotificationItem[];
  unreadNotifCount: number;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // UI overlays
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  isAddCartModalOpen: boolean;
  openAddCartModal: () => void;
  closeAddCartModal: () => void;

  // Toast
  toastMessage: string;
  isToastVisible: boolean;
  showToast: (message: string) => void;

  // Brand Loader Transition (e.g. Login -> Home)
  loaderPhase: 'idle' | 'entering' | 'visible' | 'hiding';
  triggerBrandLoader: (onMidpoint: () => void) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('id');
  const [cartItems, setCartItems] = useState<CartItem[]>(DEFAULT_SAMPLE_CART_ITEMS);
  const [hasSavedCart, setHasSavedCart] = useState(false);
  const [extraProtection, setExtraProtectionState] = useState(true);

  const [deliveryArea, setDeliveryAreaState] = useState<DeliveryArea>('dki');
  const [addresses, setAddressesState] = useState<ShippingAddress[]>(DEFAULT_ADDRESSES);
  const [selectedAddressId, setSelectedAddressIdState] = useState<string>(DEFAULT_ADDRESSES[0].id);
  const [selectedShippingId, setSelectedShippingIdState] = useState<string>('jnt');
  const [selectedPaymentId, setSelectedPaymentIdState] = useState<string>(PAYMENT_METHODS[0].id);
  const [lastOrder, setLastOrderState] = useState<CompletedOrder>(DEFAULT_COMPLETED_ORDER);
  const [orderHistory, setOrderHistoryState] = useState<OrderRecord[]>(DEFAULT_ORDER_HISTORY);
  const [notifications, setNotificationsState] = useState<NotificationItem[]>(DEFAULT_NOTIFICATIONS);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isAddCartModalOpen, setIsAddCartModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [loaderPhase, setLoaderPhase] = useState<'idle' | 'entering' | 'visible' | 'hiding'>('idle');
  const loaderTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  // Hydrate persisted preferences from localStorage on client
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem(LANG_KEY) as LangCode | null;
      if (savedLang && savedLang in translations) {
        setLangState(savedLang);
      }

      const rawCart = localStorage.getItem(CART_ITEMS_KEY);
      if (rawCart !== null) {
        const parsed = JSON.parse(rawCart);
        if (Array.isArray(parsed)) {
          setCartItems(parsed);
          setHasSavedCart(true);
        }
      }

      const savedProtection = localStorage.getItem(CART_PROTECTION_KEY);
      if (savedProtection !== null) {
        setExtraProtectionState(savedProtection === 'true');
      }

      const savedShipping = localStorage.getItem(SHIPPING_ID_KEY);
      if (savedShipping && SHIPPING_OPTIONS.some((s) => s.id === savedShipping)) {
        setSelectedShippingIdState(savedShipping);
      }

      const rawAddresses = localStorage.getItem(ADDRESSES_KEY);
      let loadedAddresses = DEFAULT_ADDRESSES;
      if (rawAddresses) {
        const parsedAddresses = JSON.parse(rawAddresses);
        if (Array.isArray(parsedAddresses) && parsedAddresses.length > 0) {
          loadedAddresses = parsedAddresses;
          setAddressesState(parsedAddresses);
        }
      }

      const savedAddress = localStorage.getItem(ADDRESS_ID_KEY);
      if (savedAddress && loadedAddresses.some((a) => a.id === savedAddress)) {
        setSelectedAddressIdState(savedAddress);
      }

      const savedPayment = localStorage.getItem(PAYMENT_ID_KEY);
      if (savedPayment && PAYMENT_METHODS.some((p) => p.id === savedPayment)) {
        setSelectedPaymentIdState(savedPayment);
      }

      const rawLastOrder = localStorage.getItem(LAST_ORDER_KEY);
      if (rawLastOrder) {
        const parsedOrder = JSON.parse(rawLastOrder) as Partial<CompletedOrder>;
        if (parsedOrder.orderId && parsedOrder.paymentMethod) {
          setLastOrderState({
            orderId: parsedOrder.orderId,
            paymentMethod: parsedOrder.paymentMethod,
            email: parsedOrder.email || DEFAULT_COMPLETED_ORDER.email,
          });
        }
      }

      const rawHistory = localStorage.getItem(ORDER_HISTORY_KEY);
      if (rawHistory) {
        const parsedHistory = JSON.parse(rawHistory);
        if (Array.isArray(parsedHistory) && parsedHistory.length > 0) {
          setOrderHistoryState(parsedHistory);
        }
      }

      const rawNotifs = localStorage.getItem(NOTIFICATIONS_KEY);
      if (rawNotifs) {
        const parsedNotifs = JSON.parse(rawNotifs);
        if (Array.isArray(parsedNotifs) && parsedNotifs.length > 0) {
          setNotificationsState(parsedNotifs);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Sync <html lang="">
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Body scroll lock when drawer or modal is open
  useEffect(() => {
    document.body.classList.toggle('nav-open', isDrawerOpen);
    document.body.classList.toggle('modal-open', isAddCartModalOpen);
    return () => {
      document.body.classList.remove('nav-open', 'modal-open');
    };
  }, [isDrawerOpen, isAddCartModalOpen]);

  const setLang = useCallback((nextLang: LangCode) => {
    setLangState(nextLang);
    try {
      localStorage.setItem(LANG_KEY, nextLang);
    } catch {
      // Ignore
    }
  }, []);

  const persistCart = useCallback((nextItems: CartItem[]) => {
    setCartItems(nextItems);
    setHasSavedCart(true);
    try {
      localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(nextItems));
    } catch {
      // Ignore
    }
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity: number) => {
      const cleanQty = Math.max(1, Math.min(999, Math.floor(quantity) || 1));
      setCartItems((prev) => {
        const base = hasSavedCart ? prev : [];
        const existingIndex = base.findIndex((item) => item.slug === product.slug);
        let next: CartItem[];
        if (existingIndex >= 0) {
          next = base.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: Math.min(999, item.quantity + cleanQty) }
              : item
          );
        } else {
          next = [
            ...base,
            {
              id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              slug: product.slug,
              name: product.name,
              image: product.images[0] || '/images/Sample-Mid-Thmb-1.png',
              pack: product.pack,
              status: product.status,
              unitPrice: product.unitPrice,
              weightKg: product.weightKg,
              quantity: cleanQty,
            },
          ];
        }
        setHasSavedCart(true);
        try {
          localStorage.setItem(CART_ITEMS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    },
    [hasSavedCart]
  );

  const updateCartItemQty = useCallback(
    (id: string, quantity: number) => {
      const cleanQty = Math.max(1, Math.min(999, Math.floor(quantity) || 1));
      const next = cartItems.map((item) =>
        item.id === id ? { ...item, quantity: cleanQty } : item
      );
      persistCart(next);
    },
    [cartItems, persistCart]
  );

  const removeCartItem = useCallback(
    (id: string) => {
      const next = cartItems.filter((item) => item.id !== id);
      persistCart(next);
    },
    [cartItems, persistCart]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  const setDeliveryArea = useCallback((area: DeliveryArea) => {
    setDeliveryAreaState(area);
    const available = SHIPPING_OPTIONS.filter((s) => s.area === 'all' || s.area === area);
    setSelectedShippingIdState((currentId) => {
      if (available.some((s) => s.id === currentId)) return currentId;
      const fallback = available[0]?.id || 'jnt';
      try {
        localStorage.setItem(SHIPPING_ID_KEY, fallback);
      } catch {
        // Ignore
      }
      return fallback;
    });
  }, []);

  const setSelectedAddressId = useCallback(
    (id: string) => {
      setSelectedAddressIdState(id);
      const addr = addresses.find((a) => a.id === id);
      if (addr) {
        setDeliveryArea(addr.area);
      }
      try {
        localStorage.setItem(ADDRESS_ID_KEY, id);
      } catch {
        // Ignore
      }
    },
    [addresses, setDeliveryArea]
  );

  const addAddress = useCallback(
    (input: Omit<ShippingAddress, 'id'>, setAsPrimary = false): ShippingAddress => {
      const created: ShippingAddress = {
        ...input,
        id: `addr-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      };
      setAddressesState((prev) => {
        const next = [created, ...prev];
        try {
          localStorage.setItem(ADDRESSES_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
      if (setAsPrimary) {
        setSelectedAddressIdState(created.id);
        setDeliveryArea(created.area);
        try {
          localStorage.setItem(ADDRESS_ID_KEY, created.id);
        } catch {
          // Ignore
        }
      }
      return created;
    },
    [setDeliveryArea]
  );

  const updateAddress = useCallback(
    (id: string, input: Omit<ShippingAddress, 'id'>, setAsPrimary = false) => {
      setAddressesState((prev) => {
        const next = prev.map((a) => (a.id === id ? { ...input, id } : a));
        try {
          localStorage.setItem(ADDRESSES_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
      if (setAsPrimary || id === selectedAddressId) {
        setSelectedAddressIdState(id);
        setDeliveryArea(input.area);
        try {
          localStorage.setItem(ADDRESS_ID_KEY, id);
        } catch {
          // Ignore
        }
      }
    },
    [selectedAddressId, setDeliveryArea]
  );

  const deleteAddress = useCallback(
    (id: string) => {
      setAddressesState((prev) => {
        if (prev.length <= 1) return prev;
        const next = prev.filter((a) => a.id !== id);
        try {
          localStorage.setItem(ADDRESSES_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        if (id === selectedAddressId && next[0]) {
          setSelectedAddressIdState(next[0].id);
          setDeliveryArea(next[0].area);
          try {
            localStorage.setItem(ADDRESS_ID_KEY, next[0].id);
          } catch {
            // Ignore
          }
        }
        return next;
      });
    },
    [selectedAddressId, setDeliveryArea]
  );

  const setSelectedShippingId = useCallback((id: string) => {
    setSelectedShippingIdState(id);
    try {
      localStorage.setItem(SHIPPING_ID_KEY, id);
    } catch {
      // Ignore
    }
  }, []);

  const setSelectedPaymentId = useCallback((id: string) => {
    setSelectedPaymentIdState(id);
    try {
      localStorage.setItem(PAYMENT_ID_KEY, id);
    } catch {
      // Ignore
    }
  }, []);

  const recordCompletedOrder = useCallback((order: CompletedOrder, fullRecord?: OrderRecord) => {
    setLastOrderState(order);
    try {
      localStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
    } catch {
      // Ignore
    }
    if (fullRecord) {
      setOrderHistoryState((prev) => {
        const next = [fullRecord, ...prev];
        try {
          localStorage.setItem(ORDER_HISTORY_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });

      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        orderId: fullRecord.orderId,
        type: 'payment',
        titleId: 'Pembayaran Diterima & Pesanan Tercatat',
        titleEn: 'Payment Received & Order Recorded',
        messageId: `Pesanan #${fullRecord.orderId} via ${fullRecord.paymentMethod} berhasil dicatat dan sedang dicek tim kami.`,
        messageEn: `Order #${fullRecord.orderId} via ${fullRecord.paymentMethod} has been recorded and is being reviewed by our team.`,
        timeId: 'Baru saja',
        timeEn: 'Just now',
        isRead: false,
      };

      setNotificationsState((prev) => {
        const next = [newNotif, ...prev];
        try {
          localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
        } catch {
          // Ignore
        }
        return next;
      });
    }
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setNotificationsState((prev) => {
      const next = prev.map((n) => (n.id === id ? { ...n, isRead: true } : n));
      try {
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotificationsState((prev) => {
      const next = prev.map((n) => ({ ...n, isRead: true }));
      try {
        localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const unreadNotifCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  const reorderItems = useCallback(
    (items: CartItem[]) => {
      const cloned = items.map((item, idx) => ({
        ...item,
        id: `reorder-${Date.now()}-${idx}`,
      }));
      persistCart(cloned);
    },
    [persistCart]
  );

  const selectedAddress = useMemo(
    () => addresses.find((a) => a.id === selectedAddressId) || addresses[0] || DEFAULT_ADDRESSES[0],
    [addresses, selectedAddressId]
  );

  const selectedShipping = useMemo(
    () => SHIPPING_OPTIONS.find((s) => s.id === selectedShippingId) || SHIPPING_OPTIONS[1],
    [selectedShippingId]
  );

  const selectedPayment = useMemo(
    () => PAYMENT_METHODS.find((p) => p.id === selectedPaymentId) || PAYMENT_METHODS[0],
    [selectedPaymentId]
  );

  const setExtraProtection = useCallback((checked: boolean) => {
    setExtraProtectionState(checked);
    try {
      localStorage.setItem(CART_PROTECTION_KEY, String(checked));
    } catch {
      // Ignore
    }
  }, []);

  const openSearch = useCallback(() => {
    setIsDrawerOpen(false);
    setIsAddCartModalOpen(false);
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openDrawer = useCallback(() => {
    setIsSearchOpen(false);
    setIsAddCartModalOpen(false);
    setIsDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const openAddCartModal = useCallback(() => {
    setIsSearchOpen(false);
    setIsDrawerOpen(false);
    setIsAddCartModalOpen(true);
  }, []);

  const closeAddCartModal = useCallback(() => setIsAddCartModalOpen(false), []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setIsToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setIsToastVisible(false);
    }, 2600);
  }, []);

  const triggerBrandLoader = useCallback((onMidpoint: () => void) => {
    loaderTimersRef.current.forEach((id) => clearTimeout(id));
    loaderTimersRef.current = [];

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      onMidpoint();
      return;
    }

    document.body.classList.add('is-loading');
    setLoaderPhase('entering');

    const t1 = setTimeout(() => {
      setLoaderPhase('visible');
    }, 20);

    const t2 = setTimeout(() => {
      onMidpoint();
    }, 420);

    const t3 = setTimeout(() => {
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      setLoaderPhase('hiding');
    }, 1050);

    const t4 = setTimeout(() => {
      setLoaderPhase('idle');
    }, 1620);

    loaderTimersRef.current = [t1, t2, t3, t4];
  }, []);

  // Global ESC key closes open overlays
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsSearchOpen(false);
        setIsDrawerOpen(false);
        setIsAddCartModalOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const value = useMemo<StoreContextValue>(
    () => ({
      lang,
      t: translations[lang],
      setLang,
      cartItems,
      cartBadgeCount: hasSavedCart ? cartItems.length : 0,
      extraProtection,
      setExtraProtection,
      addToCart,
      updateCartItemQty,
      removeCartItem,
      clearCart,
      deliveryArea,
      setDeliveryArea,
      addresses,
      selectedAddress,
      setSelectedAddressId,
      addAddress,
      updateAddress,
      deleteAddress,
      selectedShipping,
      setSelectedShippingId,
      selectedPayment,
      setSelectedPaymentId,
      lastOrder,
      recordCompletedOrder,
      orderHistory,
      reorderItems,
      notifications,
      unreadNotifCount,
      markNotificationRead,
      markAllNotificationsRead,
      isSearchOpen,
      openSearch,
      closeSearch,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      isAddCartModalOpen,
      openAddCartModal,
      closeAddCartModal,
      toastMessage,
      isToastVisible,
      showToast,
      loaderPhase,
      triggerBrandLoader,
    }),
    [
      lang,
      setLang,
      cartItems,
      hasSavedCart,
      extraProtection,
      setExtraProtection,
      addToCart,
      updateCartItemQty,
      removeCartItem,
      clearCart,
      deliveryArea,
      setDeliveryArea,
      addresses,
      selectedAddress,
      setSelectedAddressId,
      addAddress,
      updateAddress,
      deleteAddress,
      selectedShipping,
      setSelectedShippingId,
      selectedPayment,
      setSelectedPaymentId,
      lastOrder,
      recordCompletedOrder,
      orderHistory,
      reorderItems,
      notifications,
      unreadNotifCount,
      markNotificationRead,
      markAllNotificationsRead,
      isSearchOpen,
      openSearch,
      closeSearch,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      isAddCartModalOpen,
      openAddCartModal,
      closeAddCartModal,
      toastMessage,
      isToastVisible,
      showToast,
      loaderPhase,
      triggerBrandLoader,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}

