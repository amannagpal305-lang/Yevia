'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Terminal, Cpu, Award, Zap, Code, Rocket, Phone, MessageSquare } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

const FOUNDERS = [
  {
    name: 'Gurvansh Singh',
    role: 'Co-Founder & Chief Architect',
    tagline: 'Leading Autonomous System Design, AI Intent Engines & Quantum Infrastructure.',
    badge: 'CHIEF ARCHITECT',
    border: 'border-cyan-500/50',
    glow: 'from-cyan-500/20 via-sky-500/5 to-transparent',
    accent: 'text-cyan-400',
    avatarLetter: 'G',
    phone: '+91 9212253990',
    phoneRaw: '+919212253990',
    skills: ['Quantum Distributed Systems', 'AI Intent Orchestration', 'Cryptographic Security'],
  },
  {
    name: 'Aman Nagpal',
    role: 'Co-Founder & Head of Product',
    tagline: 'Directing Liquid Glass Experiences, Product Strategy & Hyper-Growth Operations.',
    badge: 'HEAD OF PRODUCT',
    border: 'border-amber-500/50',
    glow: 'from-amber-500/20 via-orange-500/5 to-transparent',
    accent: 'text-yevia-gold',
    avatarLetter: 'A',
    phone: '+91 7982363337',
    phoneRaw: '+917982363337',
    skills: ['Product Architecture', 'Hyper-Scale Ecosystems', 'Fintech & AutoPay Design'],
  },
];

export const FoundersShowcase: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-6 pt-10 border-t border-cyan-500/20 relative"
    >
      {/* Section Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold uppercase tracking-widest">
          <Terminal className="w-3 h-3 text-cyan-400 animate-pulse" />
          <span>FOUNDING LEADERSHIP & ARCHITECTS</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          Built & Engineered by Visionaries
        </h2>
        <p className="text-xs sm:text-sm text-yevia-gray-400">
          Pioneering India&apos;s intelligent multi-service super-app with transparent pricing and instant dispatch.
        </p>
      </div>

      {/* Founders Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {FOUNDERS.map((founder, idx) => (
          <motion.div
            key={founder.name}
            whileHover={{ scale: 1.02, y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <GlassCard
              className={`p-6 sm:p-8 space-y-5 relative overflow-hidden border ${founder.border} shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl group`}
            >
              {/* Radial gradient glow (Desktop Only) */}
              <div
                className={`hidden md:block absolute top-0 right-0 w-44 h-44 bg-gradient-to-br ${founder.glow} rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500`}
              />

              {/* Cyber decals */}
              <div className="absolute top-2 left-2 text-[8px] font-mono text-white/30">⎡ FOUNDER_NODE ⎦</div>
              <div className="absolute top-2 right-2 text-[8px] font-mono text-white/30">⎣ 0x{idx + 1} ⎤</div>

              <div className="flex items-start space-x-4 relative z-10">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/30 flex items-center justify-center font-black text-2xl text-white shadow-xl group-hover:scale-105 transition-transform">
                    {founder.avatarLetter}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/5 border border-white/10 ${founder.accent}`}>
                      {founder.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition-colors">
                    {founder.name}
                  </h3>
                  <p className="text-xs font-semibold text-yevia-gray-400">{founder.role}</p>
                </div>
              </div>

              <p className="text-xs text-yevia-gray-300 leading-relaxed relative z-10">
                {founder.tagline}
              </p>

              {/* Contact Actions & Phone Links */}
              <div className="flex flex-wrap items-center gap-2 pt-2 relative z-10">
                <a
                  href={`tel:${founder.phoneRaw}`}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-400/50 text-white hover:text-cyan-300 text-xs font-mono font-semibold transition-all group/btn shadow-md"
                  title={`Call ${founder.name}`}
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400 group-hover/btn:scale-110 transition-transform" />
                  <span>{founder.phone}</span>
                </a>

                <a
                  href={`https://wa.me/${founder.phoneRaw.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-400 text-emerald-300 text-xs font-mono font-semibold transition-all shadow-md"
                  title={`WhatsApp ${founder.name}`}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10 relative z-10">
                {founder.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-yevia-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};
