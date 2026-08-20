'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Lock,
  ArrowRight,
  Wallet,
  Zap,
  Clock,
  MapPin,
  Coins,
} from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { useRouter } from 'next/navigation';

interface PaymentAnimationModalProps {
  isOpen: boolean;
  amount: number;
  paymentMethod: 'wallet' | 'upi' | 'card' | 'netbanking';
  serviceName: string;
  orderId: string;
  address: string;
  onComplete: () => void;
}

export const PaymentAnimationModal: React.FC<PaymentAnimationModalProps> = ({
  isOpen,
  amount,
  paymentMethod,
  serviceName,
  orderId,
  address,
  onComplete,
}) => {
  const router = useRouter();
  const { coins, formatPrice } = useApp();
  const [phase, setPhase] = useState<'authorizing' | 'deducting' | 'success'>('authorizing');
  const earnedCoins = Math.floor(amount * 0.25);

  useEffect(() => {
    if (!isOpen) {
      setPhase('authorizing');
      return;
    }

    const t1 = setTimeout(() => {
      setPhase('deducting');
    }, 1200);

    const t2 = setTimeout(() => {
      setPhase('success');
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-300">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg liquid-glass rounded-3xl p-6 sm:p-10 border border-white/20 shadow-[0_25px_80px_rgba(0,0,0,0.9)] text-center space-y-6 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Ambient background glow orb */}
          <div
            className={`absolute -top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl transition-all duration-700 pointer-events-none ${
              phase === 'success'
                ? 'bg-emerald-500/25'
                : phase === 'deducting'
                ? 'bg-amber-500/20'
                : 'bg-sky-500/20'
            }`}
          />

          {/* Phase 1: Authorizing */}
          {phase === 'authorizing' && (
            <motion.div
              key="phase-auth"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-8 space-y-6"
            >
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-sky-500/20 border-t-sky-400 animate-spin" />
                <div className="w-16 h-16 rounded-full bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 shadow-inner">
                  <Lock className="w-7 h-7 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-white">Connecting Secure Gateway</h3>
                <p className="text-xs text-yevia-gray-400 max-w-xs mx-auto">
                  Establishing 256-bit encrypted tunnel with YEVIA Settle Engine...
                </p>
              </div>

              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] text-yevia-gray-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero-Liability Purchase Protection</span>
              </div>
            </motion.div>
          )}

          {/* Phase 2: Deducting */}
          {phase === 'deducting' && (
            <motion.div
              key="phase-deduct"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="py-8 space-y-6"
            >
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 border-t-amber-400 animate-spin" />
                <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-yevia-gold shadow-inner">
                  {paymentMethod === 'wallet' ? (
                    <Wallet className="w-7 h-7 animate-bounce" />
                  ) : (
                    <Zap className="w-7 h-7 animate-bounce" />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Deducting ₹{amount.toLocaleString('en-IN')}
                </h3>
                <p className="text-xs text-amber-300/80 max-w-xs mx-auto">
                  {paymentMethod === 'wallet'
                    ? '1-Click Direct Settlement from YEVIA Wallet'
                    : 'Authorizing with banking network...'}
                </p>
              </div>

              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-xs font-bold text-yevia-gold animate-pulse">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Earning +{earnedCoins} Reward Coins</span>
              </div>
            </motion.div>
          )}

          {/* Phase 3: Success Celebration */}
          {phase === 'success' && (
            <motion.div
              key="phase-success"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 200 }}
              className="py-4 space-y-6"
            >
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-emerald-500/30 animate-ping" />
                <div className="w-20 h-20 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.6)]">
                  <CheckCircle2 className="w-11 h-11" />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-black text-emerald-300 uppercase tracking-wider">
                  Payment & Order Confirmed
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">{serviceName}</h3>
                <p className="text-xs text-yevia-gray-300">
                  Ref ID: <span className="font-mono font-bold text-white">{orderId}</span>
                </p>
              </div>

              {/* Order Receipt Pill */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-left text-xs space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-yevia-gray-400 flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Destination:</span>
                  </span>
                  <span className="font-semibold text-white truncate max-w-[200px]">{address}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-yevia-gray-400">Total Paid:</span>
                  <span className="font-black text-emerald-400 text-sm">
                    ₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-yevia-gold font-bold">
                  <span className="flex items-center space-x-1">
                    <Coins className="w-3.5 h-3.5" />
                    <span>Reward Coins Credited:</span>
                  </span>
                  <span>+{earnedCoins} Coins</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onComplete();
                    router.push('/requests');
                  }}
                  className="flex-1 py-3.5 rounded-2xl bg-white text-black font-black text-xs hover:bg-zinc-200 transition-all flex items-center justify-center space-x-2 shadow-xl active:scale-95"
                >
                  <span>Track in My Requests</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onComplete();
                    router.push('/');
                  }}
                  className="py-3.5 px-6 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition-all"
                >
                  Home
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
