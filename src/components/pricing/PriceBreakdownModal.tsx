'use client';

import React from 'react';
import { PriceBreakdown } from '@/lib/models';
import { PricingService } from '@/services/pricing.service';
import { X, ShieldCheck, Coins, Info, Check } from 'lucide-react';
import { GlassButton } from '../ui/GlassButton';

interface PriceBreakdownModalProps {
  breakdown: PriceBreakdown;
  itemName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const PriceBreakdownModal: React.FC<PriceBreakdownModalProps> = ({
  breakdown,
  itemName,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-md liquid-glass rounded-3xl p-6 border border-white/20 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white">
              <Info className="w-4 h-4 text-yevia-sky" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Transparent Price Breakdown</h3>
              <p className="text-[10px] text-yevia-gray-400 truncate max-w-[220px]">{itemName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Breakdown Items List */}
        <div className="space-y-3 text-xs">
          {/* Base Price */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
            <div>
              <div className="font-semibold text-white">Base Service / Item Price</div>
              <div className="text-[10px] text-yevia-gray-400">Direct provider service fee</div>
            </div>
            <div className="font-bold text-white text-sm">
              {PricingService.formatPriceString(breakdown.basePrice, breakdown.currency)}
            </div>
          </div>

          {/* Platform & Safety Fee */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
            <div>
              <div className="font-semibold text-white flex items-center space-x-1">
                <span>Platform & Safety Guarantee</span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-[10px] text-yevia-gray-400">60-Day workmanship warranty & insurance</div>
            </div>
            <div className="font-bold text-white text-sm">
              +{PricingService.formatPriceString(breakdown.platformFee, breakdown.currency)}
            </div>
          </div>

          {/* Taxes / GST */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
            <div>
              <div className="font-semibold text-white">Taxes (GST / State Tax)</div>
              <div className="text-[10px] text-yevia-gray-400">18% verified government tax estimate</div>
            </div>
            <div className="font-bold text-white text-sm">
              +{PricingService.formatPriceString(breakdown.taxes, breakdown.currency)}
            </div>
          </div>

          {/* Coin Rewards Callout */}
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2 text-yevia-gold font-semibold">
              <Coins className="w-4 h-4" />
              <span>YEVIA Reward Coins Earned</span>
            </div>
            <span className="font-extrabold text-yevia-gold">+{breakdown.coinsReward} Coins</span>
          </div>
        </div>

        {/* Total Calculation */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">Estimated Total</div>
            <div className="text-2xl font-black text-white">
              {PricingService.formatPriceString(breakdown.estimatedTotal, breakdown.currency)}
            </div>
          </div>

          <GlassButton variant="primary" size="sm" onClick={onClose}>
            Got It
          </GlassButton>
        </div>
      </div>
    </div>
  );
};
