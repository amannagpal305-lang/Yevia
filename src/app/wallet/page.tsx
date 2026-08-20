'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import {
  Wallet,
  Coins,
  PlusCircle,
  ArrowUpRight,
  ArrowDownLeft,
  Gift,
  Zap,
  CheckCircle2,
  ShieldCheck,
  Building,
  Sparkles,
  MapPin,
  Settings,
  Clock,
} from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { TopUpModal } from '@/components/wallet/TopUpModal';
import { TransferModal } from '@/components/wallet/TransferModal';
import { RedeemCoinsModal } from '@/components/wallet/RedeemCoinsModal';
import { ElectricityAutoPayModal } from '@/components/wallet/ElectricityAutoPayModal';

export default function WalletPage() {
  const {
    walletBalance,
    coins,
    walletTransactions,
    electricityAutoPayConfig,
  } = useApp();

  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isRedeemOpen, setIsRedeemOpen] = useState(false);
  const [isAutoPayOpen, setIsAutoPayOpen] = useState(false);

  return (
    <div className="space-y-8 pb-16">
      {/* Wallet Overview Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3">
            <h1 className="text-3xl sm:text-4xl font-black text-white">YEVIA Wallet & Rewards</h1>
            <GlassBadge variant="premium">Verified 1-Click Pay</GlassBadge>
          </div>
          <p className="text-xs sm:text-sm text-yevia-gray-400 mt-1">
            Unified digital balance for cabs, chef meals, emergency services, and electricity AutoPay.
          </p>
        </div>

        {electricityAutoPayConfig?.isActive && (
          <div
            onClick={() => setIsAutoPayOpen(true)}
            className="cursor-pointer inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold hover:bg-emerald-500/25 transition-all"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>AutoPay Electricity Active ({electricityAutoPayConfig.provider.split('(')[0].trim()})</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1. Cash Balance Card */}
        <GlassCard glow className="p-6 sm:p-7 space-y-6 border-white/20 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-yevia-gray-300 uppercase tracking-wider">
                Available Cash Balance
              </span>
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/15">
                <Wallet className="w-5 h-5" />
              </div>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                ₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-yevia-gray-400 mt-1.5 flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Instant 0-fee settlement on all services</span>
              </p>
            </div>
          </div>

          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={() => setIsTopUpOpen(true)}
              className="flex-1 py-3 rounded-2xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center justify-center space-x-1.5 shadow-lg active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Top Up</span>
            </button>

            <button
              type="button"
              onClick={() => setIsTransferOpen(true)}
              className="flex-1 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs border border-white/15 transition-all flex items-center justify-center space-x-1.5 active:scale-95"
            >
              <ArrowUpRight className="w-4 h-4" />
              <span>Transfer</span>
            </button>
          </div>
        </GlassCard>

        {/* 2. YEVIA Coins & Reward Card */}
        <GlassCard className="p-6 sm:p-7 space-y-6 border-amber-500/30 bg-amber-950/10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                YEVIA Reward Coins
              </span>
              <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center text-yevia-gold border border-amber-500/30">
                <Coins className="w-5 h-5" />
              </div>
            </div>

            <div>
              <div className="text-4xl sm:text-5xl font-black text-yevia-gold tracking-tight">
                {coins.toLocaleString()} <span className="text-xl font-bold">Coins</span>
              </div>
              <p className="text-xs text-amber-200/80 mt-1.5 flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yevia-gold" />
                <span>Worth ₹{Math.floor(coins * 0.25)} in instant bill discounts</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsRedeemOpen(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-black font-extrabold text-xs hover:brightness-110 transition-all flex items-center justify-center space-x-1.5 shadow-lg shadow-amber-500/20 active:scale-95"
          >
            <Gift className="w-4 h-4" />
            <span>Redeem for Discounts</span>
          </button>
        </GlassCard>

        {/* 3. Electricity AutoPay Card */}
        <GlassCard className="p-6 sm:p-7 space-y-5 border-emerald-500/30 bg-emerald-950/10 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                Electricity AutoPay
              </span>
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                <Zap className="w-5 h-5" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-extrabold text-sm text-white line-clamp-1">
                {electricityAutoPayConfig?.provider.split('(')[0] || 'BESCOM Bangalore'}
              </div>
              <div className="text-xs text-yevia-gray-300">
                CA Number: <strong className="text-white">{electricityAutoPayConfig?.consumerId || '1029384756'}</strong>
              </div>
              <div className="text-[11px] text-yevia-gray-400 line-clamp-1">
                📍 {electricityAutoPayConfig?.address || 'Indiranagar, Bengaluru'}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs border-t border-emerald-500/20">
              <span className="text-yevia-gray-400">Monthly Approx:</span>
              <span className="font-bold text-emerald-300">₹{electricityAutoPayConfig?.estimatedMonthlyAmount || 1450} / mo</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAutoPayOpen(true)}
            className="w-full py-3 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 hover:text-white font-bold text-xs transition-all flex items-center justify-center space-x-1.5 active:scale-95"
          >
            <Settings className="w-4 h-4" />
            <span>Manage AutoPay & Deductions</span>
          </button>
        </GlassCard>
      </div>

      {/* Transaction History Section */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Transaction & Settlement History</h2>
            <p className="text-xs text-yevia-gray-400">Live record of wallet top ups, transfers, and bill payments</p>
          </div>
          <span className="text-xs text-yevia-gray-400">{walletTransactions.length} Total Records</span>
        </div>

        {walletTransactions.length === 0 ? (
          <GlassCard className="p-8 text-center text-xs text-yevia-gray-400">
            No transactions yet. Top up your wallet to get started!
          </GlassCard>
        ) : (
          <div className="space-y-3">
            {walletTransactions.map((tx) => {
              const isCredit = tx.amount > 0;
              return (
                <GlassCard key={tx.id} className="p-4 sm:p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center space-x-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        isCredit
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : tx.type === 'BILL_PAY'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="w-5 h-5" />
                      ) : tx.type === 'BILL_PAY' ? (
                        <Zap className="w-5 h-5" />
                      ) : (
                        <ArrowUpRight className="w-5 h-5" />
                      )}
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-bold text-sm text-white">{tx.title}</div>
                      <p className="text-[11px] text-yevia-gray-400">
                        {tx.timestamp} • Ref: <span className="font-mono text-yevia-gray-300">{tx.ref}</span>
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div
                      className={`text-sm sm:text-base font-black ${
                        isCredit ? 'text-emerald-400' : 'text-white'
                      }`}
                    >
                      {isCredit ? '+' : ''}₹{Math.abs(tx.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                    {tx.coinsDelta ? (
                      <div
                        className={`text-[10px] font-bold ${
                          tx.coinsDelta > 0 ? 'text-yevia-gold' : 'text-amber-400'
                        }`}
                      >
                        {tx.coinsDelta > 0 ? '+' : ''}{tx.coinsDelta} Coins
                      </div>
                    ) : null}
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}
      </div>

      {/* Modals */}
      <TopUpModal isOpen={isTopUpOpen} onClose={() => setIsTopUpOpen(false)} />
      <TransferModal isOpen={isTransferOpen} onClose={() => setIsTransferOpen(false)} />
      <RedeemCoinsModal isOpen={isRedeemOpen} onClose={() => setIsRedeemOpen(false)} />
      <ElectricityAutoPayModal isOpen={isAutoPayOpen} onClose={() => setIsAutoPayOpen(false)} />
    </div>
  );
}
