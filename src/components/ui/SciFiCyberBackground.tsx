'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const SciFiCyberBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {/* 1. Cyber Grid Matrix (Lightweight SVG/CSS pattern) */}
      <div
        className="absolute inset-0 opacity-[0.05] sm:opacity-[0.07]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 240, 255, 0.3) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 240, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* 2. Mobile Lightweight Static Ambient Radial Glow */}
      <div className="md:hidden absolute top-0 left-1/2 -translate-x-1/2 w-full h-72 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* 3. Desktop-Only Top-down Scanning Laser Beam */}
      <motion.div
        animate={{ y: ['-100%', '200%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="hidden md:block absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-25 blur-[1px]"
      />

      {/* 4. Desktop-Only Deep Space Nebula Glow Orbs (Disabled on mobile to save GPU cycles) */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-cyan-500/25 via-indigo-600/15 to-transparent blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.12, 0.2, 0.12],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block absolute top-1/3 -right-40 w-[450px] h-[450px] rounded-full bg-gradient-to-tl from-purple-600/20 via-amber-500/10 to-transparent blur-[120px]"
      />

      {/* 5. Peripheral Sci-Fi Corner Markings & Telemetry (Desktop Only) */}
      <div className="absolute top-4 left-6 hidden lg:flex items-center space-x-2 text-[9px] font-mono text-cyan-400/40 uppercase tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
        <span>YEVIA-OS // NODE_01 ONLINE</span>
      </div>

      <div className="absolute top-4 right-6 hidden lg:flex items-center space-x-2 text-[9px] font-mono text-cyan-400/40 uppercase tracking-widest">
        <span>QUANTUM_CORE: 256-BIT SYNC</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      </div>
    </div>
  );
};
