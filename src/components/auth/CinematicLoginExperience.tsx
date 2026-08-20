'use client';

import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CinematicCharacter, ExactAnimationPhase } from './CinematicCharacter';
import { CinematicAuthCard } from './CinematicAuthCard';
import Link from 'next/link';
import { ArrowLeft, RotateCcw, ShieldCheck } from 'lucide-react';

interface CinematicLoginExperienceProps {
  initialMode?: 'login' | 'signup';
}

export const CinematicLoginExperience: React.FC<CinematicLoginExperienceProps> = ({
  initialMode = 'login',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<ExactAnimationPhase>(shouldReduceMotion ? 'idle' : 'walk_to_right');
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Exact 3.8s Choreography Sequence
  const runSequence = () => {
    if (shouldReduceMotion) {
      setPhase('idle');
      return;
    }

    // 0.0s: Character starts moving towards right
    setPhase('walk_to_right');

    // 1.2s: Character touches right edge and holds for 1.0 second
    const t1 = setTimeout(() => setPhase('touch_and_hold'), 1200);

    // 2.2s (after 1s hold): Character pulls back left with form stuck to hand
    const t2 = setTimeout(() => setPhase('pull_to_left'), 2200);

    // 3.4s: Release hand and settle
    const t3 = setTimeout(() => setPhase('release_and_settle'), 3400);

    // 3.8s: Form focused & idle
    const t4 = setTimeout(() => setPhase('idle'), 3800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  };

  useEffect(() => {
    const cleanup = runSequence();
    return cleanup;
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / (innerWidth / 2);
    const y = (e.clientY - innerHeight / 2) / (innerHeight / 2);
    setMousePos({ x, y });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-[90vh] flex flex-col justify-between overflow-hidden px-4 sm:px-6 lg:px-8 select-none py-6"
    >
      {/* Background Atmosphere */}
      <div className="absolute inset-0 bg-[#060608] -z-20 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-sky-500/[0.02] rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Top Bar Navigation & Replay */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="flex items-center justify-between z-20"
      >
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-xs font-semibold text-yevia-gray-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Explore</span>
        </Link>

        <button
          type="button"
          onClick={runSequence}
          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-yevia-gray-400 hover:text-white transition-all flex items-center space-x-1.5 border border-white/10"
          title="Replay cinematic pull animation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Replay Intro</span>
        </button>
      </motion.div>

      {/* Main Stage: Character on Left + Liquid Glass Form on Right */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 max-w-6xl mx-auto w-full py-6 sm:py-10 relative z-10">
        {/* Animated Character */}
        <div className="hidden sm:flex items-center justify-center lg:justify-end shrink-0">
          <CinematicCharacter
            phase={phase}
            isFormFocused={isFormFocused}
            mousePos={mousePos}
          />
        </div>

        {/* Liquid Glass Form Card */}
        <div className="w-full max-w-md flex justify-center lg:justify-start">
          <CinematicAuthCard
            phase={phase}
            initialMode={initialMode}
            onFocusChange={setIsFormFocused}
            onAuthSuccess={() => setPhase('success')}
          />
        </div>
      </div>

      {/* Bottom Tagline */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="flex flex-col sm:flex-row items-center justify-between text-xs text-yevia-gray-500 gap-2 border-t border-white/5 pt-4 z-20"
      >
        <div className="flex items-center space-x-2">
          <span className="font-extrabold text-white">YEVIA</span>
          <span>• Find better. Choose smarter.</span>
        </div>

        <div className="flex items-center space-x-1.5 text-[11px] text-yevia-gray-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Encrypted Zero-Knowledge Authentication</span>
        </div>
      </motion.div>
    </div>
  );
};
