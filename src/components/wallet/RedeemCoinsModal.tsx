'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Gift, X, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

interface RedeemCoinsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const REDEMPTION_TIERS = [
  { coins: 300, cash: 60, title: 'Mini Cash Discount', popular: false },
  { coins: 500, cash: 120, title: 'Standard Bill Voucher', popular: true },
  { coins: 1000, cash: 260, title: 'Mega Service Voucher', popular: false },
  { coins: 2000, cash: 600, title: 'Premier VIP Bonus', popular: false },
];

export const RedeemCoinsModal: React.FC<RedeemCoinsModalProps> = ({ isOpen, onClose }) => {
  const { coins, redeemCoins, walletBalance } = useApp();
  const [selectedTier, setSelectedTier] = useState(REDEMPTION_TIERS[1]);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const canRedeem = coins >= selectedTier.coins;

  const handleRedeem = async () => {
    if (!canRedeem) return;
    setIsProcessing(true);
    await redeemCoins(selectedTier.coins, selectedTier.cash);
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
          className="relative w-full max-w-md liquid-glass rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-[0_20px_50px_rgba(245,158,11,0.2)] space-y-5 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-yevia-gold">
                <Coins className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white">Redeem Reward Coins</h3>
                <p className="text-xs text-amber-200/80">Convert coins to instant wallet cash</p>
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

          {/* Current Coins Balance Bar */}
          <div className="p-3.5 rounded-2xl bg-amber-950/20 border border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Coins className="w-4 h-4 text-yevia-gold" />
              <span className="text-xs text-amber-200">Your Coin Balance:</span>
            </div>
            <span className="font-black text-yevia-gold text-base">{coins} Coins</span>
          </div>

          {/* Redemption Options Grid */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-yevia-gray-300 uppercase tracking-wider">Choose Voucher Tier</label>
            <div className="space-y-2">
              {REDEMPTION_TIERS.map((tier) => {
                const isSelected = selectedTier.coins === tier.coins;
                const isAffordable = coins >= tier.coins;
                return (
                  <button
                    key={tier.coins}
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500/60 shadow-lg text-white'
                        : isAffordable
                        ? 'bg-white/5 hover:bg-white/10 border-white/10 text-yevia-gray-300'
                        : 'bg-white/5 border-white/5 opacity-50 cursor-not-allowed text-yevia-gray-500'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/20 flex items-center justify-center text-yevia-gold">
                        <Gift className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold flex items-center space-x-2">
                          <span className="text-white">{tier.title}</span>
                          {tier.popular && (
                            <span className="px-1.5 py-0.5 rounded text-[9px] font-black bg-amber-500 text-black">
                              BEST
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-yevia-gray-400">Uses {tier.coins} Coins</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-sm font-black text-emerald-400">+₹{tier.cash}</div>
                      <div className="text-[10px] text-yevia-gray-400">Instant Wallet Cash</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            type="button"
            disabled={isProcessing || !canRedeem}
            onClick={handleRedeem}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-black text-sm hover:brightness-110 transition-all shadow-xl shadow-amber-500/25 active:scale-95 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : canRedeem ? (
              <>
                <span>Redeem {selectedTier.coins} Coins for ₹{selectedTier.cash} Cash</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <span>Need {selectedTier.coins - coins} More Coins</span>
            )}
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
