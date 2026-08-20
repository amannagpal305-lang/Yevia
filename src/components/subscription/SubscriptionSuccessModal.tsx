'use client';

import React from 'react';
import { Sparkles, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

interface SubscriptionSuccessModalProps {
  tierName: string;
  isOpen: boolean;
  onClose: () => void;
}

export const SubscriptionSuccessModal: React.FC<SubscriptionSuccessModalProps> = ({
  tierName,
  isOpen,
  onClose,
}) => {
  const router = useRouter();

  if (!isOpen) return null;

  const handleStartExploring = () => {
    onClose();
    router.push('/');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-300">
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="w-full max-w-md liquid-glass rounded-3xl p-8 border border-white/30 shadow-[0_0_80px_rgba(255,255,255,0.2)] text-center space-y-6 relative overflow-hidden"
      >
        {/* Ambient Top Glow */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-b from-emerald-500/20 via-sky-500/10 to-transparent blur-2xl rounded-full pointer-events-none" />

        {/* Celebration Icon */}
        <div className="w-20 h-20 rounded-3xl bg-white text-black font-black flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(255,255,255,0.5)] animate-bounce">
          <Sparkles className="w-10 h-10 text-amber-500 fill-amber-500" />
        </div>

        <div className="space-y-2">
          <span className="px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black uppercase tracking-wider border border-emerald-500/30">
            Membership Activated
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white pt-1">
            Welcome to YEVIA {tierName}
          </h2>
          <p className="text-xs text-yevia-gray-300 leading-relaxed max-w-xs mx-auto">
            Your unlimited searches, advanced AI recommendations, and priority choices are now live.
          </p>
        </div>

        {/* Key Unlocked Perks */}
        <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-left text-xs space-y-2">
          <div className="flex items-center space-x-2 text-white">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Unlimited natural language search & filtering</span>
          </div>
          <div className="flex items-center space-x-2 text-white">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>AI recommendation scoring & comparison matrix</span>
          </div>
          <div className="flex items-center space-x-2 text-white">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Multi-store price intelligence radar</span>
          </div>
        </div>

        {/* Action */}
        <button
          type="button"
          onClick={handleStartExploring}
          className="w-full py-3.5 rounded-2xl bg-white text-black font-black text-sm hover:bg-zinc-200 transition-all flex items-center justify-center space-x-2 shadow-2xl active:scale-95"
        >
          <span>Start Exploring</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </div>
  );
};
