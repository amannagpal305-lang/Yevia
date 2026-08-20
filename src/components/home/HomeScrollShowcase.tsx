'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Zap,
  TrendingUp,
  Clock,
  Coins,
  CheckCircle2,
  Lock,
  ArrowRight,
  Wallet,
  Activity,
  Cpu,
  Radio,
  Star,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { GlassBadge } from '../ui/GlassBadge';
import Link from 'next/link';

const STATS = [
  { value: '50,000+', label: 'AUTONOMOUS NODES', sub: 'Verified across 12 cyber domains', icon: CheckCircle2, color: 'text-cyan-400', border: 'border-cyan-500/40' },
  { value: '4.95 ★', label: 'NEURAL ACCURACY', sub: 'Calculated from 24,000+ dispatches', icon: Star, color: 'text-yevia-gold', border: 'border-amber-500/40' },
  { value: '₹1.8 Cr+', label: 'QUANTUM SAVINGS', sub: '0 markup • Locked protocol pricing', icon: TrendingUp, color: 'text-emerald-400', border: 'border-emerald-500/40' },
  { value: '< 12 Mins', label: 'RADAR DISPATCH ETA', sub: 'Sub-kilometer proximity matching', icon: Clock, color: 'text-purple-400', border: 'border-purple-500/40' },
];

const FEATURES = [
  {
    step: '01',
    code: 'INTENT_PARSER_v4',
    title: 'Quantum NLP Intent Engine',
    description: 'Enter natural human language. The neural model instantaneously resolves required service, sub-category, schedule, and budgetary boundaries.',
    icon: Sparkles,
    gradient: 'from-cyan-500/25 via-cyan-500/5 to-transparent',
    border: 'border-cyan-500/40',
    accent: 'text-cyan-300',
  },
  {
    step: '02',
    code: 'LEDGER_SETTLE_v2',
    title: 'Multi-Node Pricing Matrix',
    description: 'Direct side-by-side transparent price evaluation against YEVIA Black locked tiers. Zero hidden municipal markups.',
    icon: ShieldCheck,
    gradient: 'from-emerald-500/25 via-emerald-500/5 to-transparent',
    border: 'border-emerald-500/40',
    accent: 'text-emerald-300',
  },
  {
    step: '03',
    code: 'WALLETAUTOPAY_SEC',
    title: '1-Click Quantum Wallet',
    description: 'Instant frictionless wallet settlements and automated electricity bill clearing with 2x rewards coin yield.',
    icon: Wallet,
    gradient: 'from-amber-500/25 via-amber-500/5 to-transparent',
    border: 'border-amber-500/40',
    accent: 'text-yevia-gold',
  },
  {
    step: '04',
    code: 'SATELLITE_RTDB_SYNC',
    title: 'Realtime WebSocket Dispatch',
    description: 'Zero-polling instant sync across Firebase Realtime Database clusters with encrypted live telemetry updates.',
    icon: Zap,
    gradient: 'from-purple-500/25 via-purple-500/5 to-transparent',
    border: 'border-purple-500/40',
    accent: 'text-purple-300',
  },
];

export const HomeScrollShowcase: React.FC<{ priceComparisons?: any[] }> = ({ priceComparisons = [] }) => {
  return (
    <div className="space-y-16 pt-8">
      {/* 1. Live Sci-Fi Statistics Counter Strip */}
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-3"
      >
        <div className="flex items-center space-x-2 text-[10px] font-mono text-cyan-400 uppercase tracking-widest pl-1">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>REALTIME ECOSYSTEM TELEMETRY MATRIX</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <GlassCard
                key={idx}
                className={`p-5 sm:p-6 text-center sm:text-left space-y-2 relative overflow-hidden group hover:scale-[1.03] transition-all border ${stat.border} shadow-[0_10px_30px_rgba(0,0,0,0.6)] backdrop-blur-2xl`}
              >
                {/* Cyber Corner Decal */}
                <div className="absolute top-1.5 right-2 text-[8px] font-mono text-white/30 select-none">⎡ + ⎦</div>

                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase font-black text-yevia-gray-400 tracking-wider">
                    {stat.label}
                  </span>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white tracking-tight group-hover:scale-105 transition-transform font-mono">
                  {stat.value}
                </div>
                <p className="text-[11px] text-yevia-gray-400">{stat.sub}</p>
              </GlassCard>
            );
          })}
        </div>
      </motion.section>

      {/* 2. Step-by-Step Sci-Fi Protocols Grid */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-widest">
            <Radio className="w-3 h-3 animate-ping" />
            <span>OPERATIONAL ARCHITECTURE // 4 PROTOCOLS</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Autonomous Orchestration for Everyday Life
          </h2>
          <p className="text-xs sm:text-sm text-yevia-gray-400">
            From lightning-fast cab hailing and home repairs to utility AutoPay and AI concierge.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <GlassCard
                  className={`p-6 space-y-4 h-full flex flex-col justify-between relative overflow-hidden group hover:scale-[1.03] transition-all border ${feat.border} backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.8)]`}
                >
                  <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${feat.gradient} rounded-full blur-3xl pointer-events-none`} />

                  {/* Corner brackets */}
                  <div className="absolute top-2 left-2 text-[8px] font-mono text-white/30">⎡ + ⎦</div>
                  <div className="absolute bottom-2 right-2 text-[8px] font-mono text-white/30">⎣ + ⎤</div>

                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white border border-white/20 group-hover:scale-110 transition-transform">
                        <Icon className={`w-5 h-5 ${feat.accent}`} />
                      </div>
                      <span className="text-xs font-black text-yevia-gray-500 font-mono">
                        {feat.step}
                      </span>
                    </div>

                    <div className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                      // {feat.code}
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-yevia-gray-300 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      {/* 3. Sci-Fi Member Advantage Section */}
      <motion.section
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="pt-8 border-t border-cyan-500/20 space-y-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-yevia-gold uppercase tracking-wider">
              <Cpu className="w-3.5 h-3.5" />
              <span>QUANTUM LEDGER ARMED</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">YEVIA Member Advantage & Core Engine</h2>
            <p className="text-xs text-yevia-gray-400">
              Integrated transparent pricing, wallet reward coins, and server-side RBAC
            </p>
          </div>
          <Link href="/subscription">
            <GlassBadge variant="premium">15% Savings + 2x Coins →</GlassBadge>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Live Price Comparisons */}
          <div className="lg:col-span-2 space-y-3">
            {priceComparisons.slice(0, 4).map((svc, i) => (
              <motion.div
                key={svc.serviceId || i}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <GlassCard className="p-4 flex items-center justify-between hover:border-cyan-500/40 transition-all border-white/10">
                  <div className="space-y-0.5">
                    <div className="text-xs font-black text-white">{svc.serviceName}</div>
                    <div className="text-[10px] text-yevia-gray-400">Base Locked Rate vs YEVIA VIP</div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <div className="text-xs font-black text-white font-mono">₹{svc.basePrice?.toLocaleString('en-IN')}</div>
                      <div className="text-[10px] text-emerald-400 font-bold font-mono">
                        VIP: ₹{Math.round(svc.basePrice * 0.85)?.toLocaleString('en-IN')}
                      </div>
                    </div>

                    <Link
                      href={`/checkout?itemId=${svc.serviceId || 'svc-1'}`}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white text-white hover:text-black transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          {/* Core Engine Specs Pill */}
          <GlassCard className="p-6 space-y-4 border-cyan-500/30 bg-gradient-to-b from-cyan-950/20 to-transparent">
            <div className="text-xs font-mono font-black text-cyan-300 uppercase tracking-wider">
              [ SYSTEM SPECIFICATIONS ]
            </div>

            <div className="space-y-2.5 text-xs text-yevia-gray-300 font-mono">
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>ENCRYPTION:</span>
                <span className="text-white font-bold">AES-256 GCM</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>DATABASE:</span>
                <span className="text-cyan-400 font-bold">Firebase RTDB</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>DISPATCH ENGINE:</span>
                <span className="text-emerald-400 font-bold">Autonomous Proximity</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-1.5">
                <span>WALLET SETTLE:</span>
                <span className="text-yevia-gold font-bold">1-Click AutoPay</span>
              </div>
            </div>

            <Link
              href="/subscription"
              className="block w-full py-3 rounded-xl bg-white text-black font-black text-xs text-center hover:bg-zinc-200 transition-all shadow-lg font-mono"
            >
              UPGRADE TO PRO VIP // ₹499/mo
            </Link>
          </GlassCard>
        </div>
      </motion.section>
    </div>
  );
};
