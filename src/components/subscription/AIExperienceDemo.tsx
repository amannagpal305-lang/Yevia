'use client';

import React, { useState } from 'react';
import { Sparkles, Bot, User, Check, ArrowRight, Battery, Cpu, DollarSign, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const AIExperienceDemo: React.FC = () => {
  const [selectedBadge, setSelectedBadge] = useState<string>('Best Value');

  const options = [
    {
      id: 'Best Value',
      icon: Award,
      title: 'ZenBook Pro 15 (Dev Edition)',
      price: '₹47,990',
      reason: '16GB RAM + 512GB NVMe SSD within your ₹50k limit. Rated 4.88★ by 420+ developers.',
      tag: 'Best Overall Match',
    },
    {
      id: 'Best Performance',
      icon: Cpu,
      title: 'Nitro Pro Ryzen 7 Octa-Core',
      price: '₹49,990',
      reason: 'Maximum multi-threaded compilation speed with 8 cores and dedicated RTX 3050.',
      tag: 'Speed Champion',
    },
    {
      id: 'Best Battery',
      icon: Battery,
      title: 'AirGlide Carbon 14 Ultra',
      price: '₹46,500',
      reason: '14-Hour real battery life for coffee shop coding sessions with silent fanless chassis.',
      tag: '14hr Endurance',
    },
    {
      id: 'Cheapest Good Option',
      icon: DollarSign,
      title: 'ThinkCore Lite Ryzen 5',
      price: '₹38,990',
      reason: '₹11,000 under budget while still meeting full 1080p dual-monitor coding requirements.',
      tag: 'Budget Saver',
    },
  ];

  return (
    <div className="liquid-glass rounded-3xl p-6 sm:p-10 border border-white/20 shadow-2xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center space-x-2">
            <h3 className="text-xl sm:text-2xl font-black text-white">AI Decision Intelligence</h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-500/20 text-yevia-gold border border-amber-500/30">
              Plus & Pro Feature
            </span>
          </div>
          <p className="text-xs text-yevia-gray-400">
            Interactive preview of what YEVIA AI uncovers from natural language prompts
          </p>
        </div>

        <div className="text-[11px] text-yevia-gray-400 italic">
          Simulated Interactive Decision Engine
        </div>
      </div>

      {/* Mock Dialogue */}
      <div className="space-y-4">
        {/* User Bubble */}
        <div className="flex items-start space-x-3 max-w-lg">
          <div className="w-8 h-8 rounded-full bg-white text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
            <User className="w-4 h-4" />
          </div>
          <div className="p-3.5 rounded-2xl bg-white/10 border border-white/15 text-xs text-white">
            “I need a good laptop for coding under ₹50k.”
          </div>
        </div>

        {/* YEVIA AI Bubble */}
        <div className="flex items-start space-x-3 max-w-xl">
          <div className="w-8 h-8 rounded-full bg-yevia-sky text-black font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
            <Bot className="w-4 h-4" />
          </div>
          <div className="p-4 rounded-2xl bg-gradient-to-br from-white/15 to-white/5 border border-white/25 text-xs text-white space-y-3">
            <div className="flex items-center space-x-2 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-yevia-gold" />
              <span>I evaluated 12 local options across 4 primary dimensions:</span>
            </div>

            {/* Dimension Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedBadge(opt.id)}
                  className={`p-2 rounded-xl text-[11px] font-bold text-center transition-all ${
                    selectedBadge === opt.id
                      ? 'bg-white text-black shadow-md'
                      : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                  }`}
                >
                  {opt.id}
                </button>
              ))}
            </div>

            {/* Highlighted Dimension Card */}
            {(() => {
              const active = options.find((o) => o.id === selectedBadge) || options[0];
              const Icon = active.icon;
              return (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-black/50 border border-white/15 space-y-2 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center space-x-1.5">
                      <Icon className="w-4 h-4 text-yevia-sky" />
                      <span>{active.title}</span>
                    </span>
                    <span className="font-black text-sm text-yevia-gold">{active.price}</span>
                  </div>
                  <p className="text-yevia-gray-300 text-[11px] leading-relaxed">
                    “{active.reason}”
                  </p>
                </motion.div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};
