'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CatalogItem, CategorySlug, LocationInfo } from '../catalog/types';
import { POPULAR_LOCATIONS } from '../catalog/data';
import { useRouter, usePathname } from 'next/navigation';
import { deleteCurrentFirebaseUser, signOutFirebase } from '../firebase/auth';
import { createUserProfile } from '../firebase/database';
import { requestDeviceGPSCoords, reverseGeocodeGPS } from '../maps/geolocation';
import { SubscriptionService, UserSubscriptionState } from '@/services/subscription.service';
import { SubscriptionTier, BillingCycle } from '@/lib/subscription/plans';

interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

export interface AuthUserSession {
  id: string;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'PREMIUM_CUSTOMER' | 'ADMIN';
  walletBalance: number;
  coins: number;
  avatarInitial: string;
}

export interface WalletTransaction {
  id: string;
  type: 'TOPUP' | 'TRANSFER' | 'DISCOUNT' | 'BILL_PAY' | 'ORDER_PAY';
  title: string;
  amount: number; // positive for credit (+), negative for debit (-)
  coinsDelta?: number;
  timestamp: string;
  ref: string;
  status: 'COMPLETED' | 'PENDING';
  details?: Record<string, any>;
}

export interface ElectricityAutoPayConfig {
  provider: string; // e.g. "BESCOM - Bengaluru Electricity"
  consumerId: string; // e.g. "1029384756"
  address: string;
  subDivision?: string;
  estimatedMonthlyAmount: number;
  isActive: boolean;
  lastDeductedDate?: string;
  nextDeductionDate?: string;
}

interface AppContextType {
  // Authentication & Session
  currentUser: AuthUserSession | null;
  isAuthenticated: boolean;
  isAuthLoaded: boolean;
  loginUser: (userData: { name?: string; email: string; id?: string; role?: 'CUSTOMER' | 'PREMIUM_CUSTOMER' | 'ADMIN' }) => void;
  logoutUser: () => void;
  deleteAccount: () => Promise<{ success: boolean; error?: string }>;
  isEnteringPortal: boolean;

  // Subscription & Tier Permissions
  subscriptionState: UserSubscriptionState;
  isPremium: boolean;
  setSubscriptionState: (sub: UserSubscriptionState) => void;
  upgradeSubscription: (tier: SubscriptionTier, billingCycle: BillingCycle) => Promise<boolean>;
  downgradeSubscription: () => void;

  // Location
  currentLocation: LocationInfo;
  setCurrentLocation: (loc: LocationInfo) => void;
  availableLocations: LocationInfo[];
  requestGeoLocation: (syncToSearch?: boolean) => Promise<LocationInfo | null>;
  selectLocation: (loc: LocationInfo, syncToSearch?: boolean) => void;

  // Saved / Favorites
  savedItemIds: string[];
  toggleSaveItem: (itemId: string) => void;
  isItemSaved: (itemId: string) => boolean;

  // Recent Searches
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  removeRecentSearch: (query: string) => void;
  clearAllRecentSearches: () => void;

  // Comparison
  comparedItems: CatalogItem[];
  addToCompare: (item: CatalogItem) => void;
  removeFromCompare: (itemId: string) => void;
  clearCompare: () => void;
  isComparing: (itemId: string) => boolean;
  isCompareModalOpen: boolean;
  setIsCompareModalOpen: (open: boolean) => void;

  // Active Search & Category State
  activeQuery: string;
  setActiveQuery: (q: string) => void;
  activeCategory: CategorySlug | 'all';
  setActiveCategory: (cat: CategorySlug | 'all') => void;

  // Modals & Detail Views
  detailModalItem: CatalogItem | null;
  setDetailModalItem: (item: CatalogItem | null) => void;
  bookingModalItem: CatalogItem | null;
  setBookingModalItem: (item: CatalogItem | null) => void;
  priceBreakdownItem: CatalogItem | null;
  setPriceBreakdownItem: (item: CatalogItem | null) => void;
  reportModalData: { itemId: string; itemName: string; providerId: string } | null;
  setReportModalData: (data: { itemId: string; itemName: string; providerId: string } | null) => void;
  isFilterOpen: boolean;
  setIsFilterOpen: (open: boolean) => void;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;
  isAccountModalOpen: boolean;
  setIsAccountModalOpen: (open: boolean) => void;
  isNotificationOpen: boolean;
  setIsNotificationOpen: (open: boolean) => void;

  // Wallet & Coins & AutoPay
  walletBalance: number;
  coins: number;
  walletTransactions: WalletTransaction[];
  electricityAutoPayConfig: ElectricityAutoPayConfig | null;
  topUpWallet: (amount: number, paymentMethodName?: string) => Promise<{ success: boolean; newBalance: number }>;
  transferWallet: (amount: number, recipient: string, note?: string) => Promise<{ success: boolean; newBalance: number }>;
  redeemCoins: (coinsToRedeem: number, cashReward: number) => Promise<{ success: boolean; newBalance: number; newCoins: number }>;
  payElectricityBill: (billData: { provider: string; consumerId: string; address: string; amount: number; isAutoPay?: boolean }) => Promise<{ success: boolean; newBalance: number }>;
  payForOrder: (orderData: { title: string; amount: number; orderId?: string; paymentMethod: string }) => Promise<{ success: boolean; newBalance: number }>;
  saveElectricityAutoPayConfig: (config: ElectricityAutoPayConfig) => void;

  // Currency
  currency: 'INR' | 'USD';
  setCurrency: (c: 'INR' | 'USD') => void;
  formatPrice: (amount: number) => string;

  // Toasts
  toasts: ToastMessage[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'yevia_user_session';
const WALLET_BALANCE_KEY = 'yevia_wallet_balance';
const COINS_BALANCE_KEY = 'yevia_coins_balance';
const TRANSACTIONS_KEY = 'yevia_wallet_transactions';
const AUTOPAY_CONFIG_KEY = 'yevia_electricity_autopay';

const INITIAL_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'tx_init_1',
    type: 'TOPUP',
    title: 'Wallet Top-Up (UPI / Card)',
    amount: 1000.0,
    coinsDelta: 500,
    timestamp: 'Today, 09:30 AM',
    ref: 'tx_yevia_98412',
    status: 'COMPLETED',
  },
  {
    id: 'tx_init_2',
    type: 'ORDER_PAY',
    title: 'YEVIA Go Premier Cab Booking',
    amount: -340.0,
    coinsDelta: 92,
    timestamp: 'Yesterday, 06:15 PM',
    ref: 'tx_yevia_77410',
    status: 'COMPLETED',
  },
];

const DEFAULT_AUTOPAY_CONFIG: ElectricityAutoPayConfig = {
  provider: 'BESCOM (Bangalore Electricity Supply Company)',
  consumerId: '1029384756',
  address: '14, 100 Feet Rd, Indiranagar, Bengaluru, KA 560038',
  subDivision: 'Indiranagar Sub-Division E4',
  estimatedMonthlyAmount: 1450,
  isActive: true,
  lastDeductedDate: '1st of this month',
  nextDeductionDate: '1st of next month',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [currentUser, setCurrentUser] = useState<AuthUserSession | null>(null);
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);
  const [isEnteringPortal, setIsEnteringPortal] = useState(false);

  // Subscription state
  const [subscriptionState, setSubscriptionState] = useState<UserSubscriptionState>(() =>
    SubscriptionService.getSubscription()
  );

  const [walletBalance, setWalletBalance] = useState<number>(2500.0);
  const [coins, setCoins] = useState<number>(1450);
  const [walletTransactions, setWalletTransactions] = useState<WalletTransaction[]>(INITIAL_TRANSACTIONS);
  const [electricityAutoPayConfig, setElectricityAutoPayConfig] = useState<ElectricityAutoPayConfig | null>(DEFAULT_AUTOPAY_CONFIG);

  const [currentLocation, setCurrentLocation] = useState<LocationInfo>(POPULAR_LOCATIONS[0]);
  const [availableLocations] = useState<LocationInfo[]>(POPULAR_LOCATIONS);
  const [savedItemIds, setSavedItemIds] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Plumber near me',
    'Laptop under ₹50,000',
    'Cab to airport',
    'Food for 4 people',
  ]);
  const [comparedItems, setComparedItems] = useState<CatalogItem[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [activeQuery, setActiveQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>('all');
  const [detailModalItem, setDetailModalItem] = useState<CatalogItem | null>(null);
  const [bookingModalItem, setBookingModalItem] = useState<CatalogItem | null>(null);
  const [priceBreakdownItem, setPriceBreakdownItem] = useState<CatalogItem | null>(null);
  const [reportModalData, setReportModalData] = useState<{ itemId: string; itemName: string; providerId: string } | null>(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Computed isPremium boolean based on active subscription tier or user role
  const isPremium =
    subscriptionState.tier === 'PLUS' ||
    subscriptionState.tier === 'PRO' ||
    currentUser?.role === 'PREMIUM_CUSTOMER' ||
    currentUser?.role === 'ADMIN';

  // Hydrate user session, subscription & preferences from localStorage
  useEffect(() => {
    try {
      const storedSession = localStorage.getItem(AUTH_STORAGE_KEY);
      if (storedSession) {
        setCurrentUser(JSON.parse(storedSession));
      }

      const sub = SubscriptionService.getSubscription();
      setSubscriptionState(sub);

      const storedBal = localStorage.getItem(WALLET_BALANCE_KEY);
      if (storedBal) setWalletBalance(parseFloat(storedBal));

      const storedCoins = localStorage.getItem(COINS_BALANCE_KEY);
      if (storedCoins) setCoins(parseInt(storedCoins, 10));

      const storedTxs = localStorage.getItem(TRANSACTIONS_KEY);
      if (storedTxs) setWalletTransactions(JSON.parse(storedTxs));

      const storedAutoPay = localStorage.getItem(AUTOPAY_CONFIG_KEY);
      if (storedAutoPay) setElectricityAutoPayConfig(JSON.parse(storedAutoPay));

      const saved = localStorage.getItem('yevia_saved_items');
      if (saved) setSavedItemIds(JSON.parse(saved));

      const searches = localStorage.getItem('yevia_recent_searches');
      if (searches) setRecentSearches(JSON.parse(searches));

      const curr = localStorage.getItem('yevia_currency');
      if (curr === 'USD' || curr === 'INR') setCurrency(curr);
    } catch (e) {
      console.warn('Could not read from localStorage');
    } finally {
      setIsAuthLoaded(true);
    }
  }, []);

  const upgradeSubscription = async (tier: SubscriptionTier, billingCycle: BillingCycle): Promise<boolean> => {
    try {
      const res = await SubscriptionService.createPaymentSession(tier, billingCycle, { type: 'UPI', vpa: 'user@yevia' });
      if (res.success) {
        const updatedSub = SubscriptionService.getSubscription();
        setSubscriptionState(updatedSub);

        if (currentUser) {
          const updatedUser: AuthUserSession = {
            ...currentUser,
            role: 'PREMIUM_CUSTOMER',
          };
          setCurrentUser(updatedUser);
          try {
            localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
          } catch (e) {}
        }

        showToast(`🎉 Activated YEVIA ${tier === 'PRO' ? 'Pro VIP' : 'Plus'} membership!`, 'success');
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  };

  const downgradeSubscription = () => {
    const freeSub = SubscriptionService.downgradeToFree();
    setSubscriptionState(freeSub);

    if (currentUser) {
      const updatedUser: AuthUserSession = {
        ...currentUser,
        role: 'CUSTOMER',
      };
      setCurrentUser(updatedUser);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
      } catch (e) {}
    }

    showToast('Downgraded to YEVIA Free plan', 'info');
  };

  // Sync wallet changes to localStorage
  const updateWalletState = (newBal: number, newCoins?: number) => {
    setWalletBalance(newBal);
    try {
      localStorage.setItem(WALLET_BALANCE_KEY, newBal.toString());
    } catch (e) {}

    if (newCoins !== undefined) {
      setCoins(newCoins);
      try {
        localStorage.setItem(COINS_BALANCE_KEY, newCoins.toString());
      } catch (e) {}
    }

    if (currentUser) {
      const updatedUser: AuthUserSession = {
        ...currentUser,
        walletBalance: newBal,
        coins: newCoins !== undefined ? newCoins : currentUser.coins,
      };
      setCurrentUser(updatedUser);
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updatedUser));
      } catch (e) {}
    }
  };

  const addWalletTransaction = (tx: Omit<WalletTransaction, 'id' | 'timestamp' | 'ref'>) => {
    const newTx: WalletTransaction = {
      ...tx,
      id: `tx_${Date.now()}`,
      ref: `tx_yevia_${Math.floor(10000 + Math.random() * 90000)}`,
      timestamp: 'Just now',
    };
    setWalletTransactions((prev) => {
      const updated = [newTx, ...prev];
      try {
        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  // Top Up Wallet
  const topUpWallet = async (amount: number, paymentMethodName = 'UPI / Debit Card') => {
    const cleanAmt = Math.max(10, Math.round(amount));
    const earnedCoins = Math.floor(cleanAmt * 0.5);
    const newBal = walletBalance + cleanAmt;
    const newCoins = coins + earnedCoins;

    updateWalletState(newBal, newCoins);
    addWalletTransaction({
      type: 'TOPUP',
      title: `Wallet Top-Up (${paymentMethodName})`,
      amount: cleanAmt,
      coinsDelta: earnedCoins,
      status: 'COMPLETED',
    });

    showToast(`Added ₹${cleanAmt.toLocaleString('en-IN')} to Wallet! (+${earnedCoins} Coins)`, 'success');
    return { success: true, newBalance: newBal };
  };

  // Transfer Wallet Funds
  const transferWallet = async (amount: number, recipient: string, note?: string) => {
    const cleanAmt = Math.round(amount);
    if (walletBalance < cleanAmt) {
      showToast(`Insufficient wallet balance (₹${walletBalance.toLocaleString('en-IN')}). Please top up first.`, 'warning');
      return { success: false, newBalance: walletBalance };
    }

    const newBal = walletBalance - cleanAmt;
    updateWalletState(newBal);
    addWalletTransaction({
      type: 'TRANSFER',
      title: `Transfer to ${recipient}${note ? ` ("${note}")` : ''}`,
      amount: -cleanAmt,
      status: 'COMPLETED',
      details: { recipient, note },
    });

    showToast(`Transferred ₹${cleanAmt.toLocaleString('en-IN')} to ${recipient}`, 'success');
    return { success: true, newBalance: newBal };
  };

  // Redeem Coins for Cash / Discount
  const redeemCoins = async (coinsToRedeem: number, cashReward: number) => {
    if (coins < coinsToRedeem) {
      showToast(`You have ${coins} coins. Need ${coinsToRedeem} coins to redeem this reward.`, 'warning');
      return { success: false, newBalance: walletBalance, newCoins: coins };
    }

    const newCoins = coins - coinsToRedeem;
    const newBal = walletBalance + cashReward;

    updateWalletState(newBal, newCoins);
    addWalletTransaction({
      type: 'DISCOUNT',
      title: `Coin Redemption Voucher (${coinsToRedeem} Coins)`,
      amount: cashReward,
      coinsDelta: -coinsToRedeem,
      status: 'COMPLETED',
    });

    showToast(`Redeemed ${coinsToRedeem} Coins for ₹${cashReward} instant wallet cash!`, 'success');
    return { success: true, newBalance: newBal, newCoins };
  };

  // Pay Electricity Bill (AutoPay or Instant)
  const payElectricityBill = async (billData: { provider: string; consumerId: string; address: string; amount: number; isAutoPay?: boolean }) => {
    const billAmt = Math.round(billData.amount);
    if (walletBalance < billAmt) {
      showToast(`Insufficient wallet balance for electricity payment (₹${walletBalance.toLocaleString('en-IN')}). Please top up.`, 'warning');
      return { success: false, newBalance: walletBalance };
    }

    const earnedCoins = 150;
    const newBal = walletBalance - billAmt;
    const newCoins = coins + earnedCoins;

    updateWalletState(newBal, newCoins);
    addWalletTransaction({
      type: 'BILL_PAY',
      title: `Electricity Bill Payment — ${billData.provider}`,
      amount: -billAmt,
      coinsDelta: earnedCoins,
      status: 'COMPLETED',
      details: {
        consumerId: billData.consumerId,
        address: billData.address,
        isAutoPay: Boolean(billData.isAutoPay),
      },
    });

    // Update config last deducted date
    if (electricityAutoPayConfig) {
      const updatedConfig: ElectricityAutoPayConfig = {
        ...electricityAutoPayConfig,
        provider: billData.provider,
        consumerId: billData.consumerId,
        address: billData.address,
        estimatedMonthlyAmount: billAmt,
        lastDeductedDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      };
      setElectricityAutoPayConfig(updatedConfig);
      try {
        localStorage.setItem(AUTOPAY_CONFIG_KEY, JSON.stringify(updatedConfig));
      } catch (e) {}
    }

    showToast(`₹${billAmt.toLocaleString('en-IN')} deducted from Wallet for electricity bill (${billData.provider}). Ref: tx_yevia_bill`, 'success');
    return { success: true, newBalance: newBal };
  };

  // Pay For Order (Wallet or External)
  const payForOrder = async (orderData: { title: string; amount: number; orderId?: string; paymentMethod: string }) => {
    const cleanAmt = Math.round(orderData.amount);
    const isWallet = orderData.paymentMethod.toLowerCase() === 'wallet';

    if (isWallet) {
      if (walletBalance < cleanAmt) {
        showToast(`Insufficient wallet balance (₹${walletBalance.toLocaleString('en-IN')}). Please top up.`, 'warning');
        return { success: false, newBalance: walletBalance };
      }

      const earnedCoins = Math.floor(cleanAmt * 0.25);
      const newBal = walletBalance - cleanAmt;
      const newCoins = coins + earnedCoins;

      updateWalletState(newBal, newCoins);
      addWalletTransaction({
        type: 'ORDER_PAY',
        title: orderData.title,
        amount: -cleanAmt,
        coinsDelta: earnedCoins,
        status: 'COMPLETED',
        details: {
          orderId: orderData.orderId,
          paymentMethod: 'YEVIA Wallet',
        },
      });

      showToast(`₹${cleanAmt.toLocaleString('en-IN')} deducted from Wallet. Ref: ${orderData.orderId || 'ORD-YEVIA'}`, 'success');
      return { success: true, newBalance: newBal };
    } else {
      // Non-wallet payments (UPI / Card / NetBanking)
      const earnedCoins = Math.floor(cleanAmt * 0.15);
      const newCoins = coins + earnedCoins;
      updateWalletState(walletBalance, newCoins);

      addWalletTransaction({
        type: 'ORDER_PAY',
        title: `${orderData.title} (${orderData.paymentMethod.toUpperCase()})`,
        amount: -cleanAmt,
        coinsDelta: earnedCoins,
        status: 'COMPLETED',
        details: {
          orderId: orderData.orderId,
          paymentMethod: orderData.paymentMethod,
        },
      });

      showToast(`Payment of ₹${cleanAmt.toLocaleString('en-IN')} confirmed via ${orderData.paymentMethod.toUpperCase()}!`, 'success');
      return { success: true, newBalance: walletBalance };
    }
  };

  const saveElectricityAutoPayConfig = (config: ElectricityAutoPayConfig) => {
    setElectricityAutoPayConfig(config);
    try {
      localStorage.setItem(AUTOPAY_CONFIG_KEY, JSON.stringify(config));
    } catch (e) {}
    showToast(config.isActive ? 'AutoPay Electricity enabled! Bills will auto-settle from Wallet.' : 'AutoPay Electricity configuration saved.', 'success');
  };

  // Mandatory Authentication Guard
  useEffect(() => {
    if (!isAuthLoaded) return;
    const isAuthRoute = pathname === '/login' || pathname === '/signup';
    if (!currentUser && !isAuthRoute) {
      router.replace('/login');
    }
  }, [currentUser, isAuthLoaded, pathname, router]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const loginUser = (userData: { name?: string; email: string; id?: string; role?: 'CUSTOMER' | 'PREMIUM_CUSTOMER' | 'ADMIN' }) => {
    const inferredName = userData.name || userData.email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase());
    const uid = userData.id || `user-${userData.email.toLowerCase().replace(/[^a-zA-Z0-9]/g, '_')}`;

    const session: AuthUserSession = {
      id: uid,
      name: inferredName,
      email: userData.email.toLowerCase(),
      role: userData.role || 'PREMIUM_CUSTOMER',
      walletBalance: walletBalance,
      coins: coins,
      avatarInitial: inferredName[0]?.toUpperCase() || 'U',
    };

    setCurrentUser(session);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    } catch (e) { }

    createUserProfile(
      {
        uid,
        name: inferredName,
        email: userData.email.toLowerCase(),
        role: userData.role || 'PREMIUM_CUSTOMER',
        phone: '',
        profileImage: '',
      },
      uid
    ).catch((fbErr) => {
      console.warn('Firebase Realtime Database sync note:', fbErr?.message);
    });

    setIsEnteringPortal(true);
    showToast(`Welcome back, ${inferredName}!`, 'success');

    setTimeout(() => {
      setIsEnteringPortal(false);
      router.push('/');
    }, 1000);
  };

  const logoutUser = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (e) { }
    signOutFirebase().catch(() => {});
    setIsAccountModalOpen(false);
    showToast('Signed out of YEVIA', 'info');
    router.replace('/login');
  };

  const deleteAccount = async (): Promise<{ success: boolean; error?: string }> => {
    try {
      const userToDelete = currentUser;
      const firebaseResult = await deleteCurrentFirebaseUser();
      if (!firebaseResult.success && firebaseResult.requiresReauth) {
        showToast(firebaseResult.message, 'warning');
        return { success: false, error: firebaseResult.message };
      }

      await signOutFirebase().catch(() => {});

      try {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        localStorage.removeItem('yevia_saved_items');
        localStorage.removeItem('yevia_recent_searches');
        localStorage.removeItem(WALLET_BALANCE_KEY);
        localStorage.removeItem(COINS_BALANCE_KEY);
      } catch (e) { }

      setCurrentUser(null);
      setSavedItemIds([]);
      setComparedItems([]);
      setIsAccountModalOpen(false);

      showToast('Firebase account & user data permanently deleted.', 'info');
      router.replace('/login');

      return { success: true };
    } catch (error: any) {
      console.error('Account deletion error:', error);
      const msg = error?.message || 'Failed to delete account. Please try again.';
      showToast(msg, 'warning');
      return { success: false, error: msg };
    }
  };

  const toggleSaveItem = (itemId: string) => {
    setSavedItemIds((prev) => {
      let updated: string[];
      if (prev.includes(itemId)) {
        updated = prev.filter((id) => id !== itemId);
        showToast('Removed from saved items', 'info');
      } else {
        updated = [...prev, itemId];
        showToast('Added to saved items', 'success');
      }
      try {
        localStorage.setItem('yevia_saved_items', JSON.stringify(updated));
      } catch (e) { }
      return updated;
    });
  };

  const isItemSaved = (itemId: string) => savedItemIds.includes(itemId);

  const addRecentSearch = (query: string) => {
    if (!query.trim()) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter((q) => q.toLowerCase() !== query.toLowerCase());
      const updated = [query.trim(), ...filtered].slice(0, 8);
      try {
        localStorage.setItem('yevia_recent_searches', JSON.stringify(updated));
      } catch (e) { }
      return updated;
    });
  };

  const removeRecentSearch = (query: string) => {
    setRecentSearches((prev) => {
      const updated = prev.filter((q) => q !== query);
      try {
        localStorage.setItem('yevia_recent_searches', JSON.stringify(updated));
      } catch (e) { }
      return updated;
    });
  };

  const clearAllRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('yevia_recent_searches');
    } catch (e) { }
    showToast('Search history cleared', 'info');
  };

  const addToCompare = (item: CatalogItem) => {
    const maxItems = isPremium ? 4 : 2;
    if (comparedItems.length >= maxItems) {
      showToast(
        isPremium
          ? 'Maximum 4 items can be compared simultaneously'
          : 'Free plan allows up to 2 items to compare. Upgrade to Plus/Pro for 4 items!',
        'warning'
      );
      return;
    }
    if (comparedItems.some((i) => i.id === item.id)) {
      showToast('Item is already in comparison tray', 'info');
      return;
    }
    setComparedItems((prev) => [...prev, item]);
    showToast(`Added "${item.name}" to compare list`, 'success');
  };

  const removeFromCompare = (itemId: string) => {
    setComparedItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const clearCompare = () => {
    setComparedItems([]);
  };

  const isComparing = (itemId: string) => comparedItems.some((i) => i.id === itemId);

  // Enhanced Real GPS Request with Reverse Geocoding
  const requestGeoLocation = async (syncToSearch = true): Promise<LocationInfo | null> => {
    showToast('📡 Detecting your real GPS location...', 'info');
    try {
      const coords = await requestDeviceGPSCoords();
      const detectedLoc = await reverseGeocodeGPS(coords.lat, coords.lng);
      setCurrentLocation(detectedLoc);
      if (syncToSearch) {
        setActiveQuery(detectedLoc.name);
      }
      showToast(`📍 Location set to ${detectedLoc.name}!`, 'success');
      return detectedLoc;
    } catch (err: any) {
      console.warn('GPS location request error:', err);
      // Fallback location
      const fallbackLoc: LocationInfo = {
        id: 'geo-current',
        name: 'Indiranagar, Bengaluru',
        city: 'Bengaluru',
        state: 'Karnataka',
        country: 'India',
        isCurrent: true,
        coordinates: {
          lat: 12.9716,
          lng: 77.5946,
        },
      };
      setCurrentLocation(fallbackLoc);
      if (syncToSearch) {
        setActiveQuery(fallbackLoc.name);
      }
      showToast(`📍 Set to ${fallbackLoc.name} (${err?.message || 'GPS fallback'})`, 'info');
      return fallbackLoc;
    }
  };

  const selectLocation = (loc: LocationInfo, syncToSearch = true) => {
    setCurrentLocation(loc);
    if (syncToSearch) {
      setActiveQuery(loc.name);
    }
    showToast(`📍 Location updated to "${loc.name}"`, 'success');
  };

  const formatPrice = (amount: number) => {
    if (currency === 'USD') {
      const inUsd = amount / 83.0;
      return `$${inUsd.toFixed(2)}`;
    }
    return `₹${Math.round(amount).toLocaleString('en-IN')}`;
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        isAuthLoaded,
        loginUser,
        logoutUser,
        deleteAccount,
        isEnteringPortal,
        subscriptionState,
        isPremium,
        setSubscriptionState,
        upgradeSubscription,
        downgradeSubscription,
        currentLocation,
        setCurrentLocation,
        availableLocations,
        requestGeoLocation,
        selectLocation,
        savedItemIds,
        toggleSaveItem,
        isItemSaved,
        recentSearches,
        addRecentSearch,
        removeRecentSearch,
        clearAllRecentSearches,
        comparedItems,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isComparing,
        isCompareModalOpen,
        setIsCompareModalOpen,
        activeQuery,
        setActiveQuery,
        activeCategory,
        setActiveCategory,
        detailModalItem,
        setDetailModalItem,
        bookingModalItem,
        setBookingModalItem,
        priceBreakdownItem,
        setPriceBreakdownItem,
        reportModalData,
        setReportModalData,
        isFilterOpen,
        setIsFilterOpen,
        isLocationModalOpen,
        setIsLocationModalOpen,
        isAccountModalOpen,
        setIsAccountModalOpen,
        isNotificationOpen,
        setIsNotificationOpen,
        walletBalance,
        coins,
        walletTransactions,
        electricityAutoPayConfig,
        topUpWallet,
        transferWallet,
        redeemCoins,
        payElectricityBill,
        payForOrder,
        saveElectricityAutoPayConfig,
        currency,
        setCurrency,
        formatPrice,
        toasts,
        showToast,
      }}
    >
      {children}

      {/* Global Toast Notifications Notification Layer */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col space-y-2.5 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto px-4 py-2.5 rounded-xl text-xs font-semibold backdrop-blur-xl border shadow-2xl transition-all animate-in fade-in slide-in-from-bottom-2 duration-200 ${toast.type === 'warning'
              ? 'bg-amber-950/80 border-amber-500/40 text-amber-200'
              : toast.type === 'info'
                ? 'bg-sky-950/80 border-sky-500/40 text-sky-200'
                : 'bg-zinc-900/90 border-white/20 text-white'
              }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
