'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, X, Check, Building2, MapPin, CreditCard, ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';
import { useApp, ElectricityAutoPayConfig } from '@/lib/context/AppContext';

interface ElectricityAutoPayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ELECTRICITY_PROVIDERS = [
  'BESCOM (Bangalore Electricity Supply Company)',
  'Tata Power (Mumbai / Delhi)',
  'BSES Rajdhani Power Limited (Delhi)',
  'BSES Yamuna Power Limited (Delhi)',
  'Adani Electricity (Mumbai)',
  'MSEDCL (Maharashtra State Electricity)',
  'TANGEDCO (Tamil Nadu Power)',
  'WBSEDCL (West Bengal State Electricity)',
  'PSPCL (Punjab State Power Corporation)',
  'UPPCL (Uttar Pradesh Power Corporation)',
];

export const ElectricityAutoPayModal: React.FC<ElectricityAutoPayModalProps> = ({ isOpen, onClose }) => {
  const {
    electricityAutoPayConfig,
    saveElectricityAutoPayConfig,
    payElectricityBill,
    walletBalance,
    showToast,
  } = useApp();

  const [provider, setProvider] = useState(
    electricityAutoPayConfig?.provider || ELECTRICITY_PROVIDERS[0]
  );
  const [consumerId, setConsumerId] = useState(
    electricityAutoPayConfig?.consumerId || '1029384756'
  );
  const [address, setAddress] = useState(
    electricityAutoPayConfig?.address || '14, 100 Feet Rd, Indiranagar, Bengaluru, KA 560038'
  );
  const [subDivision, setSubDivision] = useState(
    electricityAutoPayConfig?.subDivision || 'Indiranagar Sub-Division E4'
  );
  const [billAmount, setBillAmount] = useState(
    (electricityAutoPayConfig?.estimatedMonthlyAmount || 1450).toString()
  );
  const [isAutoPayEnabled, setIsAutoPayEnabled] = useState(
    electricityAutoPayConfig?.isActive ?? true
  );
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const numAmount = parseFloat(billAmount) || 0;

  const handleSaveConfig = () => {
    const config: ElectricityAutoPayConfig = {
      provider,
      consumerId,
      address,
      subDivision,
      estimatedMonthlyAmount: numAmount,
      isActive: isAutoPayEnabled,
      lastDeductedDate: electricityAutoPayConfig?.lastDeductedDate || '1st of this month',
      nextDeductionDate: '1st of next month',
    };
    saveElectricityAutoPayConfig(config);
    onClose();
  };

  const handlePayNow = async () => {
    if (numAmount <= 0) {
      showToast('Please enter a valid bill amount', 'warning');
      return;
    }
    if (walletBalance < numAmount) {
      showToast(`Insufficient wallet balance (₹${walletBalance.toLocaleString('en-IN')}). Please top up first.`, 'warning');
      return;
    }

    setIsProcessing(true);
    const res = await payElectricityBill({
      provider,
      consumerId,
      address,
      amount: numAmount,
      isAutoPay: isAutoPayEnabled,
    });
    setIsProcessing(false);

    if (res.success) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-lg liquid-glass rounded-3xl p-6 sm:p-8 border border-emerald-500/30 shadow-[0_20px_60px_rgba(16,185,129,0.2)] space-y-6 my-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white">Electricity Bill & AutoPay</h3>
                <p className="text-xs text-emerald-300/80">Configure provider, address & wallet deductions</p>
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

          {/* Form Fields */}
          <div className="space-y-4 text-xs">
            {/* Electricity Provider */}
            <div className="space-y-1.5">
              <label className="font-semibold text-yevia-gray-300">Electricity Board / Provider</label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full bg-zinc-900/90 border border-white/15 focus:border-emerald-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none"
              >
                {ELECTRICITY_PROVIDERS.map((p) => (
                  <option key={p} value={p} className="bg-zinc-900 text-white">
                    {p}
                  </option>
                ))}
              </select>
            </div>

            {/* Consumer Account / CA Number */}
            <div className="space-y-1.5">
              <label className="font-semibold text-yevia-gray-300">Consumer Account Number (CA / Meter ID)</label>
              <input
                type="text"
                value={consumerId}
                onChange={(e) => setConsumerId(e.target.value)}
                placeholder="e.g. 1029384756"
                className="w-full bg-white/5 border border-white/15 focus:border-emerald-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
              />
            </div>

            {/* Service Address */}
            <div className="space-y-1.5">
              <label className="font-semibold text-yevia-gray-300">Service / Installation Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="e.g. Flat 302, 100 Feet Rd, Indiranagar, Bengaluru"
                className="w-full bg-white/5 border border-white/15 focus:border-emerald-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
              />
            </div>

            {/* Sub-division / District */}
            <div className="space-y-1.5">
              <label className="font-semibold text-yevia-gray-300">Sub-Division / Circle Office (Optional)</label>
              <input
                type="text"
                value={subDivision}
                onChange={(e) => setSubDivision(e.target.value)}
                placeholder="e.g. Indiranagar Sub-Division E4"
                className="w-full bg-white/5 border border-white/15 focus:border-emerald-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
              />
            </div>

            {/* Bill Amount */}
            <div className="space-y-1.5">
              <label className="font-semibold text-yevia-gray-300">Bill Amount (₹)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white font-bold text-sm">₹</span>
                <input
                  type="number"
                  min="1"
                  value={billAmount}
                  onChange={(e) => setBillAmount(e.target.value)}
                  placeholder="1450"
                  className="w-full bg-white/5 border border-white/15 focus:border-emerald-500/50 rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-white placeholder-yevia-gray-500 focus:outline-none"
                />
              </div>
            </div>

            {/* AutoPay Active Switch */}
            <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <div className="font-bold text-white text-xs">Enable AutoPay via Wallet</div>
                <div className="text-[11px] text-emerald-300/80">Automatically deduct monthly bill on due date</div>
              </div>
              <button
                type="button"
                onClick={() => setIsAutoPayEnabled(!isAutoPayEnabled)}
                className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${
                  isAutoPayEnabled ? 'bg-emerald-500' : 'bg-white/20'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    isAutoPayEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10">
            <button
              type="button"
              onClick={handleSaveConfig}
              className="py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition-all"
            >
              Save Configuration
            </button>

            <button
              type="button"
              disabled={isProcessing || numAmount <= 0}
              onClick={handlePayNow}
              className="py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs transition-all shadow-lg shadow-emerald-500/25 flex items-center justify-center space-x-1.5 disabled:opacity-50 active:scale-95"
            >
              {isProcessing ? (
                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Zap className="w-3.5 h-3.5" />
                  <span>Deduct ₹{numAmount.toLocaleString('en-IN')} Now</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
