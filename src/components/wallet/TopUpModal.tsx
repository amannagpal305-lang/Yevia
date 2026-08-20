'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, X, Check, CreditCard, Smartphone, Building, Sparkles } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

interface TopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PRESET_AMOUNTS = [500, 1000, 2000, 5000];

export const TopUpModal: React.FC<TopUpModalProps> = ({ isOpen, onClose }) => {
  const { topUpWallet, walletBalance } = useApp();
  const [selectedAmount, setSelectedAmount] = useState<number>(1000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const finalAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;

  const handleTopUp = async () => {
    if (finalAmount < 10) return;
    setIsProcessing(true);
    const methodName = paymentMethod === 'upi' ? 'UPI / GPay' : paymentMethod === 'card' ? 'HDFC Debit Card ****4821' : 'NetBanking';
    await topUpWallet(finalAmount, methodName);
    setIsProcessing(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <PlusCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white">Top Up Wallet</h3>
                <p className="text-xs text-yevia-gray-400">Instant credit with 50% coin rewards</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Preset Buttons */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-yevia-gray-300 uppercase tracking-wider">Select Amount</label>
            <div className="grid grid-cols-4 gap-2">
              {PRESET_AMOUNTS.map((amt) => {
                const isSelected = selectedAmount === amt && !customAmount;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amt);
                      setCustomAmount('');
                    }}
                    className={`py-2.5 rounded-xl text-xs font-extrabold transition-all border ${
                      isSelected
                        ? 'bg-white text-black border-white shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
                    }`}
                  >
                    ₹{amt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Amount Input */}
          <div className="space-y-1.5">
            <label className="text-xs text-yevia-gray-400">Or Enter Custom Amount (₹)</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white font-bold text-sm">₹</span>
              <input
                type="number"
                min="10"
                max="50000"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="e.g. 1500"
                className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-yevia-gray-300 uppercase tracking-wider">Payment Method</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'upi', label: 'UPI / GPay', icon: Smartphone },
                { id: 'card', label: 'Debit Card', icon: CreditCard },
                { id: 'netbanking', label: 'NetBanking', icon: Building },
              ].map((m) => {
                const isSelected = paymentMethod === m.id;
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as any)}
                    className={`p-3 rounded-2xl border text-center flex flex-col items-center justify-center space-y-1.5 transition-all ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-white shadow-inner'
                        : 'bg-white/5 hover:bg-white/10 border-white/10 text-yevia-gray-300 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-emerald-400" />
                    <span className="text-[11px] font-semibold">{m.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bonus Coin Reward Callout */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center space-x-2 text-xs text-amber-200">
            <Sparkles className="w-4 h-4 text-yevia-gold shrink-0" />
            <span>You will earn <strong>+{Math.floor(finalAmount * 0.5)} Reward Coins</strong> on this top up!</span>
          </div>

          {/* Action Button */}
          <button
            type="button"
            disabled={isProcessing || finalAmount < 10}
            onClick={handleTopUp}
            className="w-full py-3.5 rounded-2xl bg-white text-black font-black text-sm hover:bg-zinc-200 transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Add ₹{finalAmount.toLocaleString('en-IN')} to Wallet</span>
              </>
            )}
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
