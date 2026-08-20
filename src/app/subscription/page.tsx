'use client';

import React, { useState, useEffect } from 'react';
import {
  SUBSCRIPTION_PLANS,
  SubscriptionPlan,
  BillingCycle,
  SubscriptionTier,
} from '@/lib/subscription/plans';
import { SubscriptionService, UserSubscriptionState } from '@/services/subscription.service';
import { SubscriptionPlanCard } from '@/components/subscription/SubscriptionPlanCard';
import { PlanComparisonTable } from '@/components/subscription/PlanComparisonTable';
import { WhyYeviaPlusSection } from '@/components/subscription/WhyYeviaPlusSection';
import { AIExperienceDemo } from '@/components/subscription/AIExperienceDemo';
import { MultiSourceSearchDemo } from '@/components/subscription/MultiSourceSearchDemo';
import { SubscriptionCheckoutModal } from '@/components/subscription/SubscriptionCheckoutModal';
import { SubscriptionSuccessModal } from '@/components/subscription/SubscriptionSuccessModal';
import { useApp } from '@/lib/context/AppContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronDown,
  Layers,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function SubscriptionPage() {
  const { showToast, subscriptionState, downgradeSubscription } = useApp();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [selectedPlanId, setSelectedPlanId] = useState<SubscriptionTier>('PLUS');
  const [checkoutPlan, setCheckoutPlan] = useState<SubscriptionPlan | null>(null);
  const [successTier, setSuccessTier] = useState<string | null>(null);

  const handlePlanAction = (plan: SubscriptionPlan) => {
    if (plan.id === 'FREE') {
      downgradeSubscription();
      return;
    }
    setCheckoutPlan(plan);
  };

  const handlePaymentSuccess = (tier: string) => {
    setCheckoutPlan(null);
    setSuccessTier(tier);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-24 select-none">
      {/* 1. Cinematic Hero Section */}
      <section className="relative rounded-3xl p-8 sm:p-14 border border-white/15 overflow-hidden bg-gradient-to-b from-white/10 via-white/5 to-transparent backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] text-center space-y-6">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-yevia-gold animate-pulse" />
            <span className="text-[11px] font-bold tracking-wider text-white uppercase">
              YEVIA Membership Platform
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Choose Your YEVIA
          </h1>

          <p className="text-yevia-gray-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            More power. More choices. One smarter way to find what you need.
          </p>

          {/* Quick Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('plans-grid');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-2xl bg-white text-black font-black text-xs hover:bg-zinc-200 transition-all flex items-center space-x-2 shadow-xl active:scale-95"
            >
              <span>Choose a Plan</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('compare-plans');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/15 text-white font-bold text-xs transition-all border border-white/15"
            >
              Compare Plans
            </button>

            <Link
              href="/"
              className="px-4 py-3 text-xs font-semibold text-yevia-gray-400 hover:text-white transition-colors"
            >
              Skip to Free Explorer →
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Billing Toggle: Monthly vs Yearly */}
      <section className="space-y-8" id="plans-grid">
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="p-1.5 rounded-2xl bg-zinc-900/90 border border-white/15 flex items-center space-x-2 shadow-xl">
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white text-black shadow-md'
                  : 'text-yevia-gray-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>

            <button
              type="button"
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-white text-black shadow-md'
                  : 'text-yevia-gray-400 hover:text-white'
              }`}
            >
              <span>Yearly Billing</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-emerald-400 text-black">
                Save 20%
              </span>
            </button>
          </div>

          <p className="text-[11px] text-yevia-gray-400">
            Cancel or switch plans anytime with 1-click in account settings.
          </p>
        </div>

        {/* 3 Premium Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <SubscriptionPlanCard
              key={plan.id}
              plan={plan}
              billingCycle={billingCycle}
              isSelected={selectedPlanId === plan.id}
              onSelect={() => setSelectedPlanId(plan.id)}
              onAction={() => handlePlanAction(plan)}
              currentTier={subscriptionState.tier}
            />
          ))}
        </div>
      </section>

      {/* 4. "Why YEVIA Plus?" Value Proposition */}
      <WhyYeviaPlusSection />

      {/* 5. AI Premium Decision Assistance Demo */}
      <AIExperienceDemo />

      {/* 6. Multi-Store Search Demo */}
      <MultiSourceSearchDemo />

      {/* 7. Comprehensive Feature Comparison Table */}
      <PlanComparisonTable />

      {/* 8. Bottom Trust & Action Banner */}
      <section className="liquid-glass rounded-3xl p-8 sm:p-12 border border-white/20 text-center space-y-4 shadow-2xl">
        <h3 className="text-2xl sm:text-3xl font-black text-white">
          Experience the Everyday Super-App
        </h3>
        <p className="text-xs sm:text-sm text-yevia-gray-300 max-w-lg mx-auto">
          Start exploring thousands of verified local services, emergency dispatchers, and multi-store products.
        </p>

        <div className="pt-2 flex justify-center">
          <Link
            href="/"
            className="px-8 py-3.5 rounded-2xl bg-white text-black font-black text-xs hover:bg-zinc-200 transition-all flex items-center space-x-2 shadow-2xl active:scale-95"
          >
            <span>Proceed to YEVIA Ecosystem</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Dedicated Checkout Modal */}
      <SubscriptionCheckoutModal
        plan={checkoutPlan}
        billingCycle={billingCycle}
        isOpen={Boolean(checkoutPlan)}
        onClose={() => setCheckoutPlan(null)}
        onSuccess={handlePaymentSuccess}
      />

      {/* Success Modal */}
      <SubscriptionSuccessModal
        tierName={successTier || 'Plus'}
        isOpen={Boolean(successTier)}
        onClose={() => setSuccessTier(null)}
      />
    </div>
  );
}
