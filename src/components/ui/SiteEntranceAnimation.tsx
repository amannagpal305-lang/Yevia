'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FastForward, Sparkles, Volume2, VolumeX } from 'lucide-react';

export const SiteEntranceAnimation: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Detect mobile device
    const mobileCheck = typeof window !== 'undefined' && (window.innerWidth < 768 || 'ontouchstart' in window);
    setIsMobile(mobileCheck);

    const duration = mobileCheck ? 5000 : 10000;

    // Automatically switch to website after duration (5s mobile, 10s desktop)
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isMobile === null) return;

    if (videoRef.current) {
      if (isMobile) {
        // Mobile optimization: muted playsInline for reliable hardware playback
        videoRef.current.muted = true;
        setIsMuted(true);
        videoRef.current.play().catch(() => {});
      } else {
        // Desktop playback
        videoRef.current.muted = false;
        videoRef.current.volume = 1.0;
        videoRef.current.play().catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            setIsMuted(true);
            videoRef.current.play().catch(() => {});
          }
        });
      }
    }
  }, [isMobile]);

  const toggleSound = () => {
    if (videoRef.current) {
      const newMutedState = !videoRef.current.muted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  if (!isVisible) return null;

  const videoSrc = isMobile ? '/video-mobile.mp4' : '/video.mp4';
  const preloadMode = isMobile ? 'metadata' : 'auto';

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden pointer-events-auto select-none"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            playsInline
            preload={preloadMode}
            onEnded={() => setIsVisible(false)}
            className="w-full h-full object-cover"
          />

          {/* Fixed Positioned Skip Intro & Sound Control Box covering watermark at X: 6, Y: -21 */}
          <div
            style={{
              bottom: '45px',
              right: '18px',
              height: '90px',
            }}
            className="absolute z-30 min-w-[260px] max-w-[calc(100vw-36px)] p-4 rounded-3xl bg-black/95 border border-cyan-500/50 text-white backdrop-blur-3xl shadow-[0_0_60px_rgba(0,0,0,0.95)] flex flex-col justify-between"
          >
            {/* Header Badge */}
            <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 border-b border-cyan-500/30 pb-1.5">
              <div className="flex items-center space-x-1.5 font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" />
                <span>YEVIA INTRO VIDEO</span>
              </div>
              <span className="text-zinc-400 font-mono text-[9px]">{isMobile ? '5s PASS' : '10s PASS'}</span>
            </div>

            {/* Action Buttons: Sound & Skip */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={toggleSound}
                className="p-2 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all flex items-center justify-center cursor-pointer shrink-0"
                title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-emerald-400 animate-pulse" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsVisible(false)}
                className="flex-1 py-2 px-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 shadow-[0_0_20px_rgba(0,240,255,0.6)] active:scale-95 transition-all cursor-pointer"
              >
                <FastForward className="w-4 h-4 fill-black" />
                <span>Skip Intro</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
