'use client';

import React from 'react';
import { SubscriptionPlan, BillingCycle } from '@/lib/subscription/plans';
import { Check, Sparkles, Zap, Shield, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface SubscriptionPlanCardProps {
  plan: SubscriptionPlan;
  billingCycle: BillingCycle;
  isSelected: boolean;
  onSelect: () => void;
  onAction: () => void;
  currentTier: string;
}

export const SubscriptionPlanCard: React.FC<SubscriptionPlanCardProps> = ({
  plan,
  billingCycle,
  isSelected,
  onSelect,
  onAction,
  currentTier,
}) => {
  const isCurrentPlan = currentTier === plan.id;
  const displayPrice = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const periodLabel = billingCycle === 'yearly' ? '/ year' : '/ month';

  return (
    <motion.div
      onClick={onSelect}
      whileHover={{ y: -4 }}
      className={`relative rounded-3xl p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between cursor-pointer border ${
        isSelected
          ? 'liquid-glass border-white/40 shadow-[0_20px_50px_rgba(255,255,255,0.15)] bg-white/10 ring-1 ring-white/30'
          : 'bg-white/5 hover:bg-white/10 border-white/15 opacity-85 hover:opacity-100 shadow-xl'
      } ${plan.isPopular ? 'sm:-translate-y-2' : ''}`}
    >
      {/* Popular / VIP Badge */}
      {plan.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-white text-black text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center space-x-1">
          <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
          <span>{plan.badge}</span>
        </div>
      )}

      {/* Plan Header */}
      <div className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-white">{plan.name}</h3>
            {plan.id === 'PRO' && <Shield className="w-4 h-4 text-yevia-gold" />}
          </div>
          <p className="text-xs text-yevia-gray-300 min-h-[32px] leading-relaxed">
            {plan.tagline}
          </p>
        </div>

        {/* Pricing Area */}
        <div className="pt-2 pb-4 border-b border-white/10">
          <div className="flex items-baseline space-x-1.5">
            <span className="text-3xl sm:text-4xl font-black text-white">
              ₹{displayPrice.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-semibold text-yevia-gray-400">{periodLabel}</span>
          </div>

          {billingCycle === 'yearly' && plan.monthlyPrice > 0 && (
            <div className="text-[11px] text-emerald-400 font-semibold mt-1">
              Save 20% • Equivalent to ₹{Math.round(plan.yearlyPrice / 12)}/mo
            </div>
          )}
        </div>

        {/* Features Checklist */}
        <div className="space-y-3 pt-2">
          <div className="text-[11px] font-bold text-yevia-gray-400 uppercase tracking-wider">
            Plan Inclusions:
          </div>
          <ul className="space-y-2.5">
            {plan.features.map((feat, idx) => (
              <li key={idx} className="flex items-start space-x-2 text-xs text-yevia-gray-200">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-6 mt-6 border-t border-white/10">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAction();
          }}
          disabled={isCurrentPlan}
          className={`w-full py-3 rounded-2xl font-black text-xs transition-all flex items-center justify-center space-x-2 shadow-xl active:scale-95 ${
            isCurrentPlan
              ? 'bg-white/10 text-yevia-gray-400 border border-white/10 cursor-default'
              : plan.isPopular
              ? 'bg-white text-black hover:bg-zinc-200'
              : 'bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40'
          }`}
        >
          <span>{isCurrentPlan ? 'Current Active Plan' : plan.ctaLabel}</span>
          {!isCurrentPlan && <ArrowRight className="w-3.5 h-3.5" />}
        </button>
      </div>
    </motion.div>
  );
};
