'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/context/AppContext';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Radio,
  Cpu,
  Compass,
  Wallet,
  Coins,
  ChevronRight,
  Activity,
  Terminal,
  Play,
} from 'lucide-react';
import Link from 'next/link';

export const SciFiHeroGreeting: React.FC = () => {
  const { currentUser, walletBalance, coins, currentLocation, subscriptionState, isPremium } = useApp();
  const [timeString, setTimeString] = useState('');
  const [latency, setLatency] = useState(12);

  const userName = currentUser?.name?.toUpperCase() || 'AGENT GUEST';
  const tierName = subscriptionState.tier;

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const latencyInterval = setInterval(() => {
      setLatency(Math.floor(9 + Math.random() * 8));
    }, 3000);

    return () => {
      clearInterval(interval);
      clearInterval(latencyInterval);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-3xl p-5 sm:p-7 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-zinc-950/80 to-purple-950/30 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,240,255,0.15)] overflow-hidden space-y-4"
    >
      {/* Sci-Fi Scanning Horizontal Laser Line (Desktop Only) */}
      <motion.div
        animate={{ y: ['-100%', '300%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="hidden md:block absolute left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 pointer-events-none"
      />

      {/* Cyber Corner Decals */}
      <div className="absolute top-2 left-2 text-[9px] font-mono text-cyan-400/60 select-none">⎡ + ⎦</div>
      <div className="absolute top-2 right-2 text-[9px] font-mono text-cyan-400/60 select-none">⎣ + ⎤</div>
      <div className="absolute bottom-2 left-2 text-[9px] font-mono text-cyan-400/60 select-none">⎣ + ⎤</div>
      <div className="absolute bottom-2 right-2 text-[9px] font-mono text-cyan-400/60 select-none">⎡ + ⎦</div>

      {/* Top Telemetry Ticker */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-500/20 pb-3 text-[10px] font-mono text-cyan-300">
        <div className="flex items-center space-x-3">
          <span className="flex items-center space-x-1.5 px-2 py-0.5 rounded-md bg-cyan-500/15 border border-cyan-500/30 font-bold uppercase tracking-wider text-cyan-300">
            <Radio className="w-3 h-3 text-cyan-400 animate-pulse" />
            <span>NEURAL NET // ACTIVE</span>
          </span>
          <span className="hidden sm:inline-block text-zinc-400">
            LOC: <strong className="text-white">{currentLocation.name.toUpperCase()}</strong>
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1 text-emerald-400">
            <Activity className="w-3 h-3" />
            <span>LATENCY: {latency}ms</span>
          </div>
          <div className="font-bold text-white tracking-widest bg-white/5 px-2 py-0.5 rounded border border-white/10">
            {timeString || '00:00:00'} UTC
          </div>
        </div>
      </div>

      {/* Main Holographic Greeting */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
        <div className="flex items-start space-x-4">
          <img
            src="/yevia-logo.png"
            alt="YEVIA"
            className="w-14 sm:w-16 h-auto object-contain drop-shadow-[0_0_20px_rgba(0,240,255,0.7)] hidden sm:block pt-1"
          />
          <div className="space-y-1.5">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-yevia-gold animate-bounce" />
              <span className="text-[11px] font-mono font-bold tracking-widest text-yevia-gold uppercase">
                // AUTHENTICATED SYSTEM SESSION
              </span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight flex flex-wrap items-center gap-2">
              <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent">
                WELCOME BACK, {userName}
              </span>
              <span className="text-xs font-mono font-black px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
                TIER: {tierName}
              </span>
            </h2>

            <p className="text-xs text-zinc-300 max-w-xl font-medium">
              Quantum Multi-Service Ledger synchronized. 12 autonomous dispatch domains armed and verified at your coordinates.
            </p>
          </div>
        </div>

        {/* Quick Sci-Fi Balances & Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">

          <Link
            href="/wallet"
            className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-cyan-500/30 hover:border-cyan-400 transition-all flex items-center space-x-3 group shadow-lg active:scale-95"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center border border-cyan-500/40">
              <Wallet className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-left">
              <div className="text-[9px] font-mono uppercase text-cyan-400 font-bold">CYBER WALLET</div>
              <div className="text-sm font-black text-white">
                ₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
            </div>
          </Link>

          <Link
            href="/subscription"
            className="p-3 rounded-2xl bg-gradient-to-r from-amber-500/15 to-transparent hover:bg-white/10 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center space-x-3 group shadow-lg active:scale-95"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-yevia-gold flex items-center justify-center border border-amber-500/40">
              <Coins className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </div>
            <div className="text-left">
              <div className="text-[9px] font-mono uppercase text-yevia-gold font-bold">REWARD COINS</div>
              <div className="text-sm font-black text-yevia-gold">
                {coins.toLocaleString('en-IN')}
              </div>
            </div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
