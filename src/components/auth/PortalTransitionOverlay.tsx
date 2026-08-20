'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/lib/context/AppContext';
import { Sparkles, ShieldCheck } from 'lucide-react';

export const PortalTransitionOverlay: React.FC = () => {
  const { isEnteringPortal, currentUser } = useApp();

  return (
    <AnimatePresence>
      {isEnteringPortal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-3xl overflow-hidden pointer-events-auto select-none"
        >
          {/* Animated Radial Energy Wave */}
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: [0, 1.8, 3.5], opacity: [0.8, 0.4, 0] }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-sky-500/30 via-white/40 to-transparent blur-2xl pointer-events-none"
          />

          {/* Central Logo & Welcome Pulse */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.1, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center space-y-4 relative z-10 p-8"
          >
            {/* Glowing Brand Icon */}
            <motion.div
              animate={{ rotate: [0, 360], scale: [1, 1.08, 1] }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl bg-white text-black font-black text-2xl flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(255,255,255,0.7)]"
            >
              Y
            </motion.div>

            <div className="space-y-1">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold text-white uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-yevia-gold animate-pulse" />
                <span>Authorized Identity Verified</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white pt-1">
                Welcome back, {currentUser?.name || 'Explorer'}
              </h2>
              <p className="text-xs text-yevia-gray-400">
                Initializing your real-time super-app ecosystem...
              </p>
            </div>

            {/* Glowing progress line */}
            <div className="w-48 h-1 bg-white/10 rounded-full mx-auto overflow-hidden">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.0, ease: 'easeInOut' }}
                className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
