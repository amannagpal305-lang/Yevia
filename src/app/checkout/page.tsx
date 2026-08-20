'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Clock,
  Wallet,
  CreditCard,
  Smartphone,
  Building,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Tag,
  Gift,
  Coins,
  ChevronRight,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { useApp } from '@/lib/context/AppContext';
import { CatalogService } from '@/lib/catalog/service';
import { CatalogItem } from '@/lib/catalog/types';
import { PaymentAnimationModal } from '@/components/checkout/PaymentAnimationModal';
import { createOrder } from '@/lib/firebase/database';
import { RequestService } from '@/services/request.service';
import { NotificationService } from '@/services/notification.service';

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const itemIdParam = searchParams.get('itemId');

  const {
    currentLocation,
    requestGeoLocation,
    walletBalance,
    coins,
    isPremium,
    formatPrice,
    showToast,
    currentUser,
    payForOrder,
  } = useApp();

  const [item, setItem] = useState<CatalogItem | null>(null);

  // Address State
  const [addressType, setAddressType] = useState<'home' | 'work' | 'other'>('home');
  const [flatNo, setFlatNo] = useState('Flat 402, Palm View Heights');
  const [streetAddress, setStreetAddress] = useState('12th Main Road, 100 Feet Road');
  const [landmark, setLandmark] = useState('Near Sony Center');
  const [city, setCity] = useState(currentLocation.city || 'Bengaluru');
  const [isLocatingGPS, setIsLocatingGPS] = useState(false);

  // Schedule State
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM - 12:00 PM');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'upi' | 'card' | 'netbanking'>('wallet');
  const [upiId, setUpiId] = useState('user@okhdfcbank');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');

  // Coupon / Discount State
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  useEffect(() => {
    const nameParam = searchParams.get('name');
    const priceParam = searchParams.get('price');
    const categoryParam = searchParams.get('category');
    const imageParam = searchParams.get('image');

    if (itemIdParam) {
      const found = CatalogService.getItemById(itemIdParam);
      if (found) {
        setItem(found);
        return;
      }
    }

    if (nameParam && priceParam) {
      setItem({
        id: itemIdParam || `svc-${Date.now()}`,
        slug: nameParam.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: nameParam,
        category: (categoryParam as any) || 'home-services',
        categoryName: categoryParam ? categoryParam.replace('-', ' ').toUpperCase() : 'SERVICES',
        type: 'service',
        shortDescription: `Professional ${nameParam} service with verified background check.`,
        fullDescription: `Instant on-demand ${nameParam} dispatched to your verified GPS address with satisfaction guarantee.`,
        price: Number(priceParam) || 499,
        currency: 'INR',
        priceUnit: 'fixed',
        rating: 4.9,
        reviewCount: 312,
        distanceKm: 2.1,
        estimatedTime: '< 20 mins',
        availability: 'Available Now',
        images: [imageParam || 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80'],
        features: ['Instant Dispatch', '100% Satisfaction Guarantee', 'YEVIA Protected Settle'],
        tags: [categoryParam || 'services', 'verified', 'instant'],
        reviews: [],
        provider: {
          id: 'p-1',
          name: 'YEVIA Verified Network',
          logo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
          rating: 4.9,
          reviewCount: 312,
          isVerified: true,
          city: currentLocation.city || 'Bengaluru',
          area: currentLocation.name || 'Central',
          responseRate: '99%',
          completedCount: 650,
        },
      });
      return;
    }

    // Default fallback service item
    const allItems = CatalogService.search({ query: '', category: 'all', sortBy: 'recommended' }).items;
    setItem(allItems[0] || null);
  }, [itemIdParam, searchParams, currentLocation]);

  const handleGPSAutofill = async () => {
    setIsLocatingGPS(true);
    try {
      const loc = await requestGeoLocation(false);
      if (loc) {
        setStreetAddress(loc.name);
        setCity(loc.city);
      }
    } finally {
      setIsLocatingGPS(false);
    }
  };

  if (!item) {
    return (
      <div className="py-20 text-center text-yevia-gray-400">
        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <span>Loading Checkout Details...</span>
      </div>
    );
  }

  // Price Calculations
  const basePrice = item.price;
  const memberDiscount = isPremium ? Math.round(basePrice * 0.15) : 0;
  const gstAmount = Math.round((basePrice - memberDiscount) * 0.18);
  const totalPayable = Math.max(0, basePrice - memberDiscount - appliedDiscount + gstAmount);
  const rewardCoins = Math.floor(totalPayable * 0.25);
  const fullAddress = `${flatNo}, ${streetAddress}, ${landmark}, ${city}`;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'YEVIA100') {
      setAppliedDiscount(100);
      showToast('Applied voucher: ₹100 instant discount!', 'success');
    } else if (couponCode.toUpperCase() === 'FIRSTVIP') {
      setAppliedDiscount(250);
      showToast('VIP Promo applied: ₹250 discount!', 'success');
    } else {
      showToast('Invalid coupon code. Try "YEVIA100" or "FIRSTVIP"', 'warning');
    }
  };

  const handlePlaceOrder = async () => {
    if (!flatNo.trim() || !streetAddress.trim()) {
      showToast('Please enter your complete address.', 'warning');
      return;
    }

    if (paymentMethod === 'wallet' && walletBalance < totalPayable) {
      showToast(`Insufficient wallet balance (₹${walletBalance.toLocaleString('en-IN')}). Please top up your wallet or choose UPI/Card.`, 'warning');
      return;
    }

    const orderId = `ORD-YEVIA-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedOrderId(orderId);

    // Deduct money from wallet / log payment transaction in AppContext
    await payForOrder({
      title: `${item.name} Booking`,
      amount: totalPayable,
      orderId,
      paymentMethod,
    });

    setIsPaymentModalOpen(true);

    // Save order in Firebase Realtime Database
    try {
      await createOrder({
        userId: currentUser?.id || 'guest',
        serviceId: item.id,
        providerId: item.provider?.id || 'p-1',
        amount: totalPayable,
        location: fullAddress,
        status: 'PLACED',
        paymentStatus: 'PAID',
      }, orderId);
    } catch (e) {
      console.warn('Firebase order sync notice:', e);
    }

    // Register internal service request
    RequestService.createRequest(
      item,
      selectedDate,
      selectedTimeSlot,
      fullAddress,
      specialInstructions
    );

    // Add in-app notification
    NotificationService.addNotification(
      `Order Placed & Scheduled (${orderId})`,
      `Your booking for "${item.name}" is scheduled for ${selectedDate} (${selectedTimeSlot}).`,
      'BOOKING',
      '/requests',
      orderId
    );
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10"
      >
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-3xl font-black text-white">Checkout & Instant Schedule</h1>
            <GlassBadge variant="premium">Encrypted 256-bit</GlassBadge>
          </div>
          <p className="text-xs text-yevia-gray-400 mt-1">
            Review service address, schedule time slot, and choose payment method
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold text-yevia-gray-300">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>YEVIA Verified Guarantee</span>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Forms & Configuration (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Service Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <GlassCard className="p-6 space-y-5 border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                    1
                  </div>
                  <h3 className="font-extrabold text-base text-white">Service / Delivery Address</h3>
                </div>

                <button
                  type="button"
                  disabled={isLocatingGPS}
                  onClick={handleGPSAutofill}
                  className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all flex items-center space-x-1.5 active:scale-95 disabled:opacity-50"
                >
                  {isLocatingGPS ? (
                    <div className="w-3.5 h-3.5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Navigation className="w-3.5 h-3.5" />
                  )}
                  <span>{isLocatingGPS ? 'Detecting GPS...' : 'Auto-Fill GPS'}</span>
                </button>
              </div>

              {/* Address Type Chips */}
              <div className="flex space-x-2">
                {[
                  { id: 'home', label: '🏠 Home' },
                  { id: 'work', label: '💼 Work / Office' },
                  { id: 'other', label: '📍 Other Location' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setAddressType(t.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                      addressType === t.id
                        ? 'bg-white text-black border-white shadow'
                        : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border-white/10'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Form Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="font-semibold text-yevia-gray-300">Flat / House / Building Number</label>
                  <input
                    type="text"
                    value={flatNo}
                    onChange={(e) => setFlatNo(e.target.value)}
                    placeholder="e.g. Flat 402, Palm View Heights"
                    className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="font-semibold text-yevia-gray-300">Street / Area / Sector</label>
                  <input
                    type="text"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    placeholder="e.g. 100 Feet Road, Indiranagar"
                    className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-yevia-gray-300">Landmark (Optional)</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="e.g. Near Sony Center"
                    className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold text-yevia-gray-300">City / State</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                  />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Step 2: Date & Time Schedule */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <GlassCard className="p-6 space-y-5 border-white/20">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-xl bg-yevia-sky/20 text-yevia-sky flex items-center justify-center font-bold text-xs">
                  2
                </div>
                <h3 className="font-extrabold text-base text-white">Preferred Date & Time Slot</h3>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-yevia-gray-300">Select Day</label>
                <div className="grid grid-cols-3 gap-2">
                  {['Today (Instant)', 'Tomorrow', 'This Weekend'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDate(d)}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        selectedDate === d
                          ? 'bg-white text-black border-white shadow'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border-white/10'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-yevia-gray-300">Select Time Window</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    '08:00 AM - 10:00 AM',
                    '10:00 AM - 12:00 PM',
                    '02:00 PM - 04:00 PM',
                    '04:00 PM - 06:00 PM',
                    '06:00 PM - 08:00 PM',
                    '08:00 PM - 10:00 PM',
                  ].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTimeSlot(slot)}
                      className={`py-2.5 px-2 rounded-xl text-[11px] font-semibold transition-all border truncate ${
                        selectedTimeSlot === slot
                          ? 'bg-sky-500/20 text-white border-sky-400 shadow-inner'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border-white/10'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-yevia-gray-300">Special Instructions (Optional)</label>
                <input
                  type="text"
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  placeholder="e.g. Ring bell twice / call before arrival"
                  className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                />
              </div>
            </GlassCard>
          </motion.div>

          {/* Step 3: Payment Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <GlassCard className="p-6 space-y-5 border-white/20">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-yevia-gold flex items-center justify-center font-bold text-xs">
                    3
                  </div>
                  <h3 className="font-extrabold text-base text-white">Payment Method</h3>
                </div>

                <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                  Instant Auto-Settle
                </span>
              </div>

              <div className="space-y-3">
                {/* 1. YEVIA Wallet */}
                <div
                  onClick={() => setPaymentMethod('wallet')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === 'wallet'
                      ? 'bg-amber-500/15 border-amber-500/60 shadow-lg'
                      : 'bg-white/5 hover:bg-white/10 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-yevia-gold flex items-center justify-center">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-xs sm:text-sm text-white flex items-center space-x-2">
                          <span>YEVIA Digital Wallet</span>
                          <span className="text-[9px] font-black px-1.5 py-0.5 rounded bg-yevia-gold text-black">
                            RECOMMENDED
                          </span>
                        </div>
                        <p className="text-[11px] text-yevia-gray-300 mt-0.5">
                          Available Cash: <strong className="text-white">₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
                        </p>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'wallet' ? 'border-amber-400 bg-amber-400 text-black' : 'border-white/30'
                    }`}>
                      {paymentMethod === 'wallet' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                </div>

                {/* 2. UPI */}
                <div
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === 'upi'
                      ? 'bg-sky-500/15 border-sky-500/60 shadow-lg'
                      : 'bg-white/5 hover:bg-white/10 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                        <Smartphone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-xs sm:text-sm text-white">UPI / GPay / PhonePe / Paytm</div>
                        <p className="text-[11px] text-yevia-gray-400 mt-0.5">Instant authorization via UPI app</p>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'upi' ? 'border-sky-400 bg-sky-400 text-black' : 'border-white/30'
                    }`}>
                      {paymentMethod === 'upi' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="mt-3 pt-3 border-t border-white/10">
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="e.g. mobile@upi"
                        className="w-full bg-black/40 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2 text-xs text-white"
                      />
                    </div>
                  )}
                </div>

                {/* 3. Cards */}
                <div
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-purple-500/15 border-purple-500/60 shadow-lg'
                      : 'bg-white/5 hover:bg-white/10 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-xs sm:text-sm text-white">Credit / Debit Card</div>
                        <p className="text-[11px] text-yevia-gray-400 mt-0.5">Visa, Mastercard, RuPay & Amex</p>
                      </div>
                    </div>

                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'card' ? 'border-purple-400 bg-purple-400 text-black' : 'border-white/30'
                    }`}>
                      {paymentMethod === 'card' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Right Column: Order Summary & Action (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="sticky top-24 space-y-5"
          >
            {/* Service Item Summary Card */}
            <GlassCard glow className="p-6 space-y-5 border-white/20">
              <div className="flex items-start space-x-4">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-16 h-16 rounded-2xl object-cover border border-white/15 shadow-md"
                />
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-yevia-sky tracking-wider">
                    {item.category}
                  </span>
                  <h4 className="font-extrabold text-base text-white leading-snug">{item.name}</h4>
                  <p className="text-xs text-yevia-gray-400">By {item.provider.name}</p>
                </div>
              </div>

              {/* Coupon / Voucher Input */}
              <div className="pt-2">
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-yevia-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="Coupon (e.g. YEVIA100)"
                      className="w-full bg-white/5 border border-white/15 focus:border-white/30 rounded-xl pl-9 pr-3 py-2 text-xs text-white uppercase placeholder:normal-case focus:outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-all active:scale-95"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Price Breakdown Matrix */}
              <div className="pt-3 border-t border-white/10 space-y-2.5 text-xs">
                <div className="flex justify-between text-yevia-gray-300">
                  <span>Base Rate:</span>
                  <span>₹{basePrice.toLocaleString('en-IN')}</span>
                </div>

                {isPremium && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>VIP Member Advantage (15%):</span>
                    <span>-₹{memberDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-yevia-gold font-semibold">
                    <span>Coupon Voucher Discount:</span>
                    <span>-₹{appliedDiscount.toLocaleString('en-IN')}</span>
                  </div>
                )}

                <div className="flex justify-between text-yevia-gray-400">
                  <span>GST & Municipal Surcharges (18%):</span>
                  <span>₹{gstAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-yevia-gray-400">
                  <span>Platform Fee & Dispatch:</span>
                  <span className="text-emerald-400 font-bold">FREE (₹0.00)</span>
                </div>

                <div className="pt-3 border-t border-white/15 flex items-baseline justify-between">
                  <span className="font-extrabold text-sm text-white">Total Payable Amount:</span>
                  <span className="text-2xl font-black text-white tracking-tight">
                    ₹{totalPayable.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs text-amber-200">
                  <span className="flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4 text-yevia-gold" />
                    <span>Reward Coins on this order:</span>
                  </span>
                  <strong className="text-yevia-gold font-bold">+{rewardCoins} Coins</strong>
                </div>
              </div>

              {/* CTA Button */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full py-4 rounded-2xl bg-white text-black font-black text-sm hover:bg-zinc-200 transition-all shadow-[0_10px_30px_rgba(255,255,255,0.25)] flex items-center justify-center space-x-2 active:scale-95 cursor-pointer"
              >
                <span>Pay ₹{totalPayable.toLocaleString('en-IN')} & Confirm</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {/* Cinematic Multi-Phase Payment Modal */}
      <PaymentAnimationModal
        isOpen={isPaymentModalOpen}
        amount={totalPayable}
        paymentMethod={paymentMethod}
        serviceName={item.name}
        orderId={generatedOrderId}
        address={fullAddress}
        onComplete={() => setIsPaymentModalOpen(false)}
      />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-white text-xs">
          Loading Checkout Experience...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
