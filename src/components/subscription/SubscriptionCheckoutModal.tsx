'use client';

import React, { useState } from 'react';
import { SubscriptionPlan, BillingCycle } from '@/lib/subscription/plans';
import { SubscriptionService } from '@/services/subscription.service';
import { useApp } from '@/lib/context/AppContext';
import {
  X,
  ShieldCheck,
  Check,
  CreditCard,
  QrCode,
  Building,
  ArrowRight,
  Sparkles,
  Lock,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface SubscriptionCheckoutModalProps {
  plan: SubscriptionPlan | null;
  billingCycle: BillingCycle;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (tier: string) => void;
}

export const SubscriptionCheckoutModal: React.FC<SubscriptionCheckoutModalProps> = ({
  plan,
  billingCycle,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { showToast, upgradeSubscription } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CARD' | 'NETBANKING'>('UPI');
  const [upiId, setUpiId] = useState('user@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  if (!isOpen || !plan) return null;

  const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
  const period = billingCycle === 'yearly' ? '/ year' : '/ month';

  const handleStartMembership = async (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError(null);
    setIsProcessing(true);

    try {
      const ok = await upgradeSubscription(plan.id, billingCycle);
      setIsProcessing(false);
      if (ok) {
        onSuccess(plan.id);
      } else {
        setPaymentError("Payment couldn't be completed. Please try again.");
      }
    } catch (err) {
      setIsProcessing(false);
      setPaymentError('An error occurred during payment. Please check your connection.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl max-h-[92vh] liquid-glass rounded-3xl p-6 sm:p-8 border border-white/25 shadow-2xl flex flex-col justify-between overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-yevia-sky">
              Checkout & Activation
            </span>
            <h3 className="text-xl font-black text-white">Confirm Your Membership</h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="overflow-y-auto py-5 pr-1 flex-1 space-y-6">
          {/* Plan Summary Card */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="font-black text-base text-white">{plan.name}</h4>
              <p className="text-xs text-yevia-gray-400 capitalize">{billingCycle} Billing</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-white">₹{price.toLocaleString('en-IN')}</div>
              <span className="text-[10px] text-yevia-gray-400">{period}</span>
            </div>
          </div>

          {/* Key Inclusions */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Membership Inclusions
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-yevia-gray-200">
              {plan.features.slice(0, 4).map((f, idx) => (
                <div key={idx} className="flex items-start space-x-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{f}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <label className="text-xs font-bold text-white uppercase tracking-wider block">
              Choose Payment Method
            </label>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'UPI', label: 'UPI / GPay', icon: QrCode },
                { id: 'CARD', label: 'Card / Debit', icon: CreditCard },
                { id: 'NETBANKING', label: 'Net Banking', icon: Building },
              ].map((pm) => {
                const isSelected = paymentMethod === pm.id;
                const Icon = pm.icon;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => setPaymentMethod(pm.id as any)}
                    className={`p-3 rounded-xl text-xs font-bold flex flex-col items-center justify-center space-y-1.5 transition-all border ${
                      isSelected
                        ? 'bg-white text-black border-white shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{pm.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Payment Fields */}
            {paymentMethod === 'UPI' && (
              <div className="space-y-1 pt-1">
                <label className="text-[11px] text-yevia-gray-400">UPI ID / VPA</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. yourname@upi"
                  className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3.5 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                />
              </div>
            )}

            {paymentMethod === 'CARD' && (
              <div className="space-y-2 pt-1">
                <div className="space-y-1">
                  <label className="text-[11px] text-yevia-gray-400">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 •••• •••• 4242"
                    className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3.5 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Trust Section */}
          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1.5 text-xs text-yevia-gray-300">
            <div className="font-bold text-white flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Simple pricing. No surprises.</span>
            </div>
            <div className="text-[11px] text-yevia-gray-400">
              ✓ Cancel anytime with 1-click in account settings • 100% Encrypted Payment Simulation
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between shrink-0">
          <div>
            <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">Total Payable</div>
            <div className="text-2xl font-black text-white">₹{price.toLocaleString('en-IN')}</div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-yevia-gray-300 hover:text-white"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleStartMembership}
              disabled={isProcessing}
              className="px-6 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center space-x-1.5 shadow-xl active:scale-95 disabled:opacity-50"
            >
              {isProcessing ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Start Membership</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
