'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  MarketplaceRole,
  UserProfile,
  StoredAccount,
  AccountSuggestion,
  MarketplaceProduct,
  CartItem,
  Order,
  OrderStatus,
  MarketNotification,
  IoTSensorNode,
  SmartIrrigationZone,
  IoTAlertItem,
  CropCalendarEntry,
  HarvestReminderEntry,
  DeliveryAddress,
} from '../types/marketplace';
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_IOT_NODES,
  INITIAL_IOT_ALERTS,
  CROP_CALENDAR_DATA,
  INITIAL_HARVEST_REMINDERS,
} from '../data/marketplaceSeedData';

// Simple deterministic client-side password hashing (SHA-256 hex digest).
// Used only to verify credentials locally; never exposes the plaintext.
async function hashPassword(password: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    try {
      const enc = new TextEncoder().encode(password);
      const digest = await window.crypto.subtle.digest('SHA-256', enc);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      // fall through to fallback
    }
  }
  // Fallback simple hash (deterministic, not cryptographically secure but ok for local use)
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return `local-${Math.abs(hash).toString(16)}`;
}

interface MarketplaceContextType {
  user: UserProfile | null;
  role: MarketplaceRole;
  products: MarketplaceProduct[];
  cart: CartItem[];
  orders: Order[];
  wishlist: string[];
  notifications: MarketNotification[];
  iotNodes: IoTSensorNode[];
  iotAlerts: IoTAlertItem[];
  cropCalendar: CropCalendarEntry[];
  harvestReminders: HarvestReminderEntry[];
  irrigationZone: SmartIrrigationZone;
  savedAddresses: DeliveryAddress[];
  currentLocation: string;
  setCurrentLocation: (loc: string) => void;
  // Auth & Roles
  login: (emailOrPhone: string, password: string, roleChoice?: MarketplaceRole, rememberMe?: boolean) => Promise<UserProfile | null>;
  register: (userData: Partial<UserProfile> & { password: string }) => Promise<UserProfile | null>;
  setRole: (role: MarketplaceRole) => void;
  logout: () => void;
  getRegisteredAccounts: () => StoredAccount[];
  getAccountSuggestions: () => AccountSuggestion[];
  restoreSession: () => Promise<UserProfile | null>;
  // Cart Actions
  addToCart: (product: MarketplaceProduct, quantity?: number) => void;
  updateCartQty: (productId: string, delta: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartTotal: number;
  cartItemsCount: number;
  // Wishlist
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  // Orders
  placeOrder: (details: {
    address: DeliveryAddress;
    methodId: 'standard' | 'express' | 'pickup';
    paymentMethod: any;
    discount?: number;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  // Farmer Operations
  addProduct: (product: Omit<MarketplaceProduct, 'id' | 'createdAt' | 'soldQty' | 'reservedQty' | 'reviewsCount'>) => void;
  updateProductStock: (productId: string, availableQty: number) => void;
  deleteProduct: (productId: string) => void;
  togglePump: () => void;
  addHarvestReminder: (rem: Omit<HarvestReminderEntry, 'id' | 'status'>) => void;
  // Notifications
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  deleteNotification: (id: string) => void;
  unreadNotificationsCount: number;
}

const DEFAULT_USER: UserProfile = {
  id: 'user-default-01',
  name: 'Aakash Verma',
  email: 'aakash.verma@agrimarket.in',
  phone: '+91 98450 12345',
  role: 'BUYER',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  state: 'Karnataka',
  district: 'Bengaluru Urban',
  villageOrCity: 'Bengaluru',
  pincode: '560103',
  isVerified: true,
  farmName: 'Verma Agritech Estate',
  farmSizeAcres: 14.5,
  farmingType: 'Precision',
  cropsGrown: ['Tomato', 'Onion', 'Wheat', 'Carrot'],
  createdAt: '2026-01-15T00:00:00Z',
};

const DEFAULT_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'addr-1',
    fullName: 'Aakash Verma',
    phone: '+91 98450 12345',
    alternatePhone: '+91 80234 56789',
    addressLine: 'Flat 402, Green Glen Heights, Outer Ring Road, Bellandur',
    villageOrCity: 'Bengaluru',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    pincode: '560103',
    isDefault: true,
  },
  {
    id: 'addr-2',
    fullName: 'Aakash Verma (Office)',
    phone: '+91 98450 12345',
    addressLine: 'Tower 4, AgroTech Hub, Manyata Tech Park, Nagavara',
    villageOrCity: 'Bengaluru',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    pincode: '560045',
    isDefault: false,
  },
];

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return digits;
}

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [role, setRoleState] = useState<MarketplaceRole>('BUYER');
  const [products, setProducts] = useState<MarketplaceProduct[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [wishlist, setWishlist] = useState<string[]>(['prod-tomato-01', 'prod-mango-08']);
  const [notifications, setNotifications] = useState<MarketNotification[]>(INITIAL_NOTIFICATIONS);
  const [iotNodes] = useState<IoTSensorNode[]>(INITIAL_IOT_NODES);
  const [iotAlerts] = useState<IoTAlertItem[]>(INITIAL_IOT_ALERTS);
  const [cropCalendar] = useState<CropCalendarEntry[]>(CROP_CALENDAR_DATA);
  const [harvestReminders, setHarvestReminders] = useState<HarvestReminderEntry[]>(INITIAL_HARVEST_REMINDERS);
  const [savedAddresses] = useState<DeliveryAddress[]>(DEFAULT_ADDRESSES);
  const [currentLocation, setCurrentLocation] = useState<string>('Bengaluru, Karnataka');

  const [irrigationZone, setIrrigationZone] = useState<SmartIrrigationZone>({
    isAutoEnabled: true,
    isPumpRunning: false,
    currentSoilMoisture: 62,
    targetMoistureThreshold: 65,
    lastWateredTime: 'Yesterday, 06:30 PM',
    nextScheduledWatering: 'Today, 05:00 PM (Scheduled)',
    waterSavedTodayLiters: 18500,
  });

  // Load persisted state from localStorage on client mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const savedRole = localStorage.getItem('sam_role') as MarketplaceRole | null;
      if (savedRole) setRoleState(savedRole);

      const savedCart = localStorage.getItem('sam_cart');
      if (savedCart) setCart(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem('sam_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

      const savedOrders = localStorage.getItem('sam_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));

      const savedProducts = localStorage.getItem('sam_products');
      if (savedProducts) setProducts(JSON.parse(savedProducts));

      const savedUser = localStorage.getItem('sam_user') || sessionStorage.getItem('sam_user');
      const savedLoginVerified = localStorage.getItem('sam_login_verified') || sessionStorage.getItem('sam_login_verified');
      if (savedUser && savedLoginVerified === 'true') setUser(JSON.parse(savedUser));
    } catch (e) {
      console.warn('Could not read from localStorage', e);
    }
  }, []);

  // Save cart changes
  const updateCartAndPersist = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('sam_cart', JSON.stringify(newCart));
    } catch (e) {}
  };

  const setRole = (newRole: MarketplaceRole) => {
    setRoleState(newRole);
    if (user) {
      const updatedUser = { ...user, role: newRole };
      setUser(updatedUser);
      try {
        const persistentAuth =
          localStorage.getItem('sam_login_verified') === 'true' ||
          sessionStorage.getItem('sam_login_verified') === 'true';
        const storage = persistentAuth ? localStorage : sessionStorage;
        storage.setItem('sam_user', JSON.stringify(updatedUser));
        storage.setItem('sam_role', newRole);
      } catch (e) {}
    }
    try {
      const persistentAuth =
        localStorage.getItem('sam_login_verified') === 'true' ||
        sessionStorage.getItem('sam_login_verified') === 'true';
      const storage = persistentAuth ? localStorage : sessionStorage;
      storage.setItem('sam_role', newRole);
    } catch (e) {}
  };

  const login = async (emailOrPhone: string, password: string, roleChoice: MarketplaceRole = 'BUYER', rememberMe = true): Promise<UserProfile | null> => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem('sam_accounts');
      const accounts: StoredAccount[] = raw ? JSON.parse(raw) : [];
      const normalizedIdentifier = emailOrPhone.trim();
      const normalizedEmail = normalizedIdentifier.toLowerCase();
      const normalizedPhone = normalizePhone(normalizedIdentifier);
      const isPhone = /^\+?[\d\s()-]{7,}$/.test(normalizedIdentifier);
      const account = accounts.find(
        (a) =>
          a.email.toLowerCase() === normalizedEmail ||
          (isPhone && normalizePhone(a.phone) === normalizedPhone)
      );
      if (!account) return null;
      const inputHash = await hashPassword(password);
      if (inputHash !== account.passwordHash) return null;

      const loggedUser: UserProfile = {
        id: account.id,
        name: account.name,
        email: account.email,
        phone: account.phone,
        role: roleChoice,
        avatarUrl: account.avatarUrl,
        state: account.state,
        district: account.district,
        villageOrCity: account.villageOrCity,
        pincode: account.pincode,
        isVerified: true,
        createdAt: account.createdAt,
      };
      const storage = rememberMe ? localStorage : sessionStorage;
      const otherStorage = rememberMe ? sessionStorage : localStorage;
      setUser(loggedUser);
      setRoleState(roleChoice);
      try {
        otherStorage.removeItem('sam_user');
        otherStorage.removeItem('sam_role');
        otherStorage.removeItem('sam_login_verified');
        storage.setItem('sam_user', JSON.stringify(loggedUser));
        storage.setItem('sam_role', roleChoice);
        storage.setItem('sam_login_verified', 'true');
      } catch (e) {}
      return loggedUser;
    } catch (e) {
      console.warn('Login failed', e);
      return null;
    }
  };

  const register = async (userData: Partial<UserProfile> & { password: string }): Promise<UserProfile | null> => {
    if (typeof window === 'undefined') return null;
    const { password, ...rest } = userData;
    if (!password || password.length < 6) return null;
    try {
      const raw = localStorage.getItem('sam_accounts');
      const accounts: StoredAccount[] = raw ? JSON.parse(raw) : [];
      const email = (rest.email || '').trim().toLowerCase();
      const phone = normalizePhone(rest.phone || '');
      if (!email && !phone) return null;
      // Prevent duplicate accounts
      const duplicate = accounts.find(
        (a) => (email && a.email.toLowerCase() === email) || (phone && normalizePhone(a.phone) === phone)
      );
      if (duplicate) return null;

      const passwordHash = await hashPassword(password);
      const newUser: UserProfile = {
        ...DEFAULT_USER,
        ...rest,
        id: `user-${Date.now()}`,
        isVerified: true,
        role: 'BUYER',
        createdAt: new Date().toISOString(),
      };

      const account: StoredAccount = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        avatarUrl: newUser.avatarUrl,
        state: newUser.state,
        district: newUser.district,
        villageOrCity: newUser.villageOrCity,
        pincode: newUser.pincode,
        passwordHash,
        createdAt: newUser.createdAt,
      };
      accounts.unshift(account);
      try {
        localStorage.setItem('sam_accounts', JSON.stringify(accounts));
        localStorage.setItem('sam_user', JSON.stringify(newUser));
        localStorage.setItem('sam_role', 'BUYER');
      } catch (e) {}
      setUser(newUser);
      setRoleState('BUYER');
      return newUser;
    } catch (e) {
      console.warn('Registration failed', e);
      return null;
    }
  };

  const getRegisteredAccounts = (): StoredAccount[] => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem('sam_accounts');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  };

  const getAccountSuggestions = (): AccountSuggestion[] => {
    return getRegisteredAccounts()
      .map((account) => ({
        id: account.id,
        name: account.name,
        identifier: account.email || account.phone || '',
        email: account.email || '',
        phone: account.phone || '',
        avatarUrl: account.avatarUrl,
      }))
      .filter((account) => account.identifier);
  };

  const restoreSession = useCallback(async (): Promise<UserProfile | null> => {
    if (typeof window === 'undefined') return null;
    try {
      const response = await fetch('/api/auth/session', {
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!response.ok) return null;
      const data = (await response.json()) as { user?: UserProfile | null };
      if (!data.user) return null;

      setUser(data.user);
      setRoleState(data.user.role || 'BUYER');
      try {
        localStorage.setItem('sam_user', JSON.stringify(data.user));
        localStorage.setItem('sam_role', data.user.role || 'BUYER');
      } catch (e) {}
      return data.user;
    } catch (e) {
      console.warn('Session restore failed', e);
      return null;
    }
  }, []);

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('sam_user');
    } catch (e) {}
  };

  const addToCart = (product: MarketplaceProduct, quantity = 1) => {
    const existingIndex = cart.findIndex((item) => item.productId === product.id);
    let newCart: CartItem[];
    if (existingIndex > -1) {
      newCart = cart.map((item, idx) =>
        idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
      );
    } else {
      newCart = [
        ...cart,
        {
          id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
          productId: product.id,
          product,
          quantity,
          addedAt: new Date().toISOString(),
        },
      ];
    }
    updateCartAndPersist(newCart);
  };

  const updateCartQty = (productId: string, delta: number) => {
    const newCart = cart
      .map((item) => {
        if (item.productId === productId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];
    updateCartAndPersist(newCart);
  };

  const removeFromCart = (productId: string) => {
    const newCart = cart.filter((item) => item.productId !== productId);
    updateCartAndPersist(newCart);
  };

  const clearCart = () => {
    updateCartAndPersist([]);
  };

  const toggleWishlist = (productId: string) => {
    let next: string[];
    if (wishlist.includes(productId)) {
      next = wishlist.filter((id) => id !== productId);
    } else {
      next = [...wishlist, productId];
    }
    setWishlist(next);
    try {
      localStorage.setItem('sam_wishlist', JSON.stringify(next));
    } catch (e) {}
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const placeOrder = ({
    address,
    methodId,
    paymentMethod,
    discount = 0,
  }: {
    address: DeliveryAddress;
    methodId: 'standard' | 'express' | 'pickup';
    paymentMethod: any;
    discount?: number;
  }): Order => {
    const fee = methodId === 'express' ? 80 : methodId === 'pickup' ? 0 : 40;
    const subtotal = cartTotal;
    const total = Math.max(0, subtotal + fee - discount);
    const orderNum = `SAM-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      invoiceNumber: `INV-2026-${Math.floor(10000 + Math.random() * 90000)}`,
      createdAt: new Date().toISOString(),
      buyerId: user?.id || 'buyer-demo',
      buyerName: address.fullName,
      buyerPhone: address.phone,
      deliveryAddress: address,
      deliveryMethod: {
        id: methodId,
        title:
          methodId === 'express'
            ? 'Express Next-Day Delivery'
            : methodId === 'pickup'
            ? 'Direct Farm Gate Pickup'
            : 'Standard AgriExpress Delivery',
        description: 'Delivered in smart temperature-controlled containers',
        fee,
        estimateDays: methodId === 'express' ? 'Tomorrow Morning' : '2-3 Business Days',
      },
      items: cart.map((item) => ({
        productId: item.productId,
        productName: item.product.name,
        productImage: item.product.images[0],
        unit: item.product.unit,
        unitPrice: item.product.price,
        quantity: item.quantity,
        totalPrice: item.product.price * item.quantity,
        farmerId: item.product.farmerId,
        farmerName: item.product.farmerName,
      })),
      subtotal,
      deliveryFee: fee,
      discount,
      tax: 0,
      totalAmount: total,
      paymentMethod,
      paymentStatus: 'PAID',
      orderStatus: 'ORDER_PLACED',
      courierPartner: 'AgroLogistics Direct',
      trackingSteps: [
        {
          title: 'Order Placed',
          description: 'Payment verified and logged on digital farm ledger',
          timestamp: 'Just now',
          isCompleted: true,
          isCurrent: true,
        },
        {
          title: 'Order Confirmed',
          description: 'Farmer acknowledged product preparation',
          timestamp: 'Pending',
          isCompleted: false,
          isCurrent: false,
        },
        {
          title: 'Packed at Farm',
          description: 'Quality graded and packaged in breathable crates',
          timestamp: 'Pending',
          isCompleted: false,
          isCurrent: false,
        },
        {
          title: 'Picked Up by Courier',
          description: 'En-route to consolidation center',
          timestamp: 'Pending',
          isCompleted: false,
          isCurrent: false,
        },
        {
          title: 'Shipped',
          description: 'In transit to your district',
          timestamp: 'Pending',
          isCompleted: false,
          isCurrent: false,
        },
        {
          title: 'Out for Delivery',
          description: 'Local delivery partner is bringing your fresh harvest',
          timestamp: 'Pending',
          isCompleted: false,
          isCurrent: false,
        },
        {
          title: 'Delivered',
          description: 'Delivered to your doorstep with digital invoice',
          timestamp: 'Pending',
          isCompleted: false,
          isCurrent: false,
        },
      ],
    };

    // Update product stock
    const updatedProducts = products.map((p) => {
      const cartMatch = cart.find((c) => c.productId === p.id);
      if (cartMatch) {
        const remaining = Math.max(0, p.availableQty - cartMatch.quantity);
        return {
          ...p,
          availableQty: remaining,
          soldQty: p.soldQty + cartMatch.quantity,
          status: remaining === 0 ? ('OUT_OF_STOCK' as const) : remaining < 50 ? ('LOW_STOCK' as const) : p.status,
        };
      }
      return p;
    });

    setProducts(updatedProducts);
    try {
      localStorage.setItem('sam_products', JSON.stringify(updatedProducts));
    } catch (e) {}

    // Add to orders
    const nextOrders = [newOrder, ...orders];
    setOrders(nextOrders);
    try {
      localStorage.setItem('sam_orders', JSON.stringify(nextOrders));
    } catch (e) {}

    // Empty cart
    clearCart();

    // Create Notification
    const newNotif: MarketNotification = {
      id: `notif-${Date.now()}`,
      category: 'Orders',
      title: `Order Placed Successfully! #${orderNum}`,
      message: `Your harvest order of ₹${total} is now being prepared by local farmers.`,
      timestamp: 'Just now',
      isRead: false,
      linkUrl: `/buyer/orders/${newOrder.id}/track`,
      priority: 'HIGH',
    };
    setNotifications((prev) => [newNotif, ...prev]);

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = orders.map((ord) => {
      if (ord.id === orderId) {
        return { ...ord, orderStatus: status };
      }
      return ord;
    });
    setOrders(updated);
    try {
      localStorage.setItem('sam_orders', JSON.stringify(updated));
    } catch (e) {}
  };

  const addProduct = (
    item: Omit<MarketplaceProduct, 'id' | 'createdAt' | 'soldQty' | 'reservedQty' | 'reviewsCount'>
  ) => {
    const newProd: MarketplaceProduct = {
      ...item,
      id: `prod-${Date.now()}`,
      soldQty: 0,
      reservedQty: 0,
      reviewsCount: 0,
      createdAt: new Date().toISOString(),
    };
    const nextList = [newProd, ...products];
    setProducts(nextList);
    try {
      localStorage.setItem('sam_products', JSON.stringify(nextList));
    } catch (e) {}

    // Alert notification
    const newNotif: MarketNotification = {
      id: `notif-${Date.now()}`,
      category: 'Market',
      title: `Product Listed: ${newProd.name}`,
      message: `Successfully listed ${newProd.availableQty} ${newProd.unit} at ₹${newProd.price}/${newProd.unit}.`,
      timestamp: 'Just now',
      isRead: false,
      linkUrl: '/farmer/products',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const updateProductStock = (productId: string, availableQty: number) => {
    const updated = products.map((p) => {
      if (p.id === productId) {
        return {
          ...p,
          availableQty,
          status: availableQty === 0 ? ('OUT_OF_STOCK' as const) : availableQty < 50 ? ('LOW_STOCK' as const) : ('IN_STOCK' as const),
        };
      }
      return p;
    });
    setProducts(updated);
    try {
      localStorage.setItem('sam_products', JSON.stringify(updated));
    } catch (e) {}
  };

  const deleteProduct = (productId: string) => {
    const nextList = products.filter((p) => p.id !== productId);
    setProducts(nextList);
    try {
      localStorage.setItem('sam_products', JSON.stringify(nextList));
    } catch (e) {}
  };

  const togglePump = () => {
    setIrrigationZone((prev) => {
      const nextRunning = !prev.isPumpRunning;
      return {
        ...prev,
        isPumpRunning: nextRunning,
        lastWateredTime: nextRunning ? 'Running now...' : 'Just stopped',
      };
    });
  };

  const addHarvestReminder = (rem: Omit<HarvestReminderEntry, 'id' | 'status'>) => {
    const newReminder: HarvestReminderEntry = {
      ...rem,
      id: `rem-${Date.now()}`,
      status: 'PENDING',
    };
    setHarvestReminders((prev) => [newReminder, ...prev]);

    // Push notification
    const newNotif: MarketNotification = {
      id: `notif-${Date.now()}`,
      category: 'System',
      title: `Harvest Reminder Set: ${rem.cropName}`,
      message: `Scheduled reminder on ${rem.reminderDate} for expected harvest on ${rem.expectedHarvestDate}.`,
      timestamp: 'Just now',
      isRead: false,
      linkUrl: '/farmer/harvest-reminder',
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadNotificationsCount = notifications.filter((n) => !n.isRead).length;

  return (
    <MarketplaceContext.Provider
      value={{
        user,
        role,
        products,
        cart,
        orders,
        wishlist,
        notifications,
        iotNodes,
        iotAlerts,
        cropCalendar,
        harvestReminders,
        irrigationZone,
        savedAddresses,
        currentLocation,
        setCurrentLocation,
        login,
        register,
        setRole,
        logout,
        getRegisteredAccounts,
        getAccountSuggestions,
        restoreSession,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartTotal,
        cartItemsCount,
        toggleWishlist,
        isWishlisted,
        placeOrder,
        updateOrderStatus,
        addProduct,
        updateProductStock,
        deleteProduct,
        togglePump,
        addHarvestReminder,
        markNotificationAsRead,
        markAllNotificationsRead,
        deleteNotification,
        unreadNotificationsCount,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error('useMarketplace must be used within a MarketplaceProvider');
  }
  return context;
}
