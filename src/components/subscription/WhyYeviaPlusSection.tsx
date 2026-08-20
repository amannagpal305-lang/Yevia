'use client';

import React from 'react';
import { Search, Scale, CheckCircle2, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhyYeviaPlusSection: React.FC = () => {
  const pillars = [
    {
      step: '01',
      title: 'FIND',
      subtitle: 'Multi-Source Aggregation',
      description: 'Discover relevant services and products across verified local providers and stores in a single query.',
      icon: Search,
      badge: 'Live Radar',
    },
    {
      step: '02',
      title: 'COMPARE',
      subtitle: 'Side-by-Side Matrix',
      description: 'Understand the real differences in price, ETA, warranty, and verified ratings without opening dozens of tabs.',
      icon: Scale,
      badge: 'Transparent',
    },
    {
      step: '03',
      title: 'DECIDE',
      subtitle: 'Intelligent AI Reasoning',
      description: 'Receive honest recommendation rationales tailored to your exact budget, distance, and timeline requirements.',
      icon: CheckCircle2,
      badge: 'Personalized',
    },
  ];

  return (
    <section className="space-y-8 py-6">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold text-white uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-yevia-gold animate-pulse" />
          <span>Core Super-App Advantage</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          YEVIA does more than search.
        </h2>
        <p className="text-xs sm:text-sm text-yevia-gray-300">
          The decision-making layer between you and hundreds of scattered local options.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((p, idx) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="liquid-glass-card rounded-3xl p-6 sm:p-8 border border-white/15 space-y-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-widest text-yevia-gray-500 font-mono">
                    {p.step}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white/10 text-white border border-white/15">
                    {p.badge}
                  </span>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
                  <Icon className="w-6 h-6 text-yevia-sky" />
                </div>

                <div>
                  <h3 className="text-xl font-black text-white">{p.title}</h3>
                  <div className="text-xs font-bold text-yevia-gray-400 mt-0.5">{p.subtitle}</div>
                </div>

                <p className="text-xs text-yevia-gray-300 leading-relaxed">
                  {p.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Zero biased sponsored rankings</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
