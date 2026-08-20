'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type ExactAnimationPhase =
  | 'walk_to_right' // 0.0s - 1.2s: Character enters and walks all the way to the far right
  | 'touch_and_hold' // 1.2s - 2.2s: Hand touches the right edge and holds for 1s
  | 'pull_to_left' // 2.2s - 3.4s: Character moves back left, pulling the form stuck to its hand
  | 'release_and_settle' // 3.4s - 3.8s: Character releases hand and relaxes beside the form
  | 'idle' // 3.8s+: Interactive state
  | 'success';

interface CinematicCharacterProps {
  phase: ExactAnimationPhase;
  isFormFocused: boolean;
  mousePos: { x: number; y: number };
}

export const CinematicCharacter: React.FC<CinematicCharacterProps> = ({
  phase,
  isFormFocused,
  mousePos,
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Subtle gaze tracking offsets based on mouse position
  const gazeX = Math.max(-6, Math.min(6, mousePos.x * 8));
  const gazeY = Math.max(-4, Math.min(4, mousePos.y * 6));

  const effectiveGazeX = isFormFocused ? 7 : gazeX;
  const effectiveGazeY = isFormFocused ? 1 : gazeY;

  // Character body movement across the timeline
  const getCharacterMotionProps = () => {
    if (shouldReduceMotion) {
      return { x: 0, opacity: 1, scale: 1 };
    }

    switch (phase) {
      case 'walk_to_right':
        return {
          x: 200, // walks all the way across to the right edge
          opacity: 1,
          scale: 1,
          transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] },
        };
      case 'touch_and_hold':
        return {
          x: 215, // steps right up against the right edge
          opacity: 1,
          scale: 1,
          transition: { duration: 0.3, ease: 'easeOut' },
        };
      case 'pull_to_left':
        return {
          x: -120, // pulls backward all the way to the left
          opacity: 1,
          scale: 1,
          transition: { duration: 1.2, ease: [0.25, 1, 0.4, 1] },
        };
      case 'release_and_settle':
      case 'idle':
      case 'success':
      default:
        return {
          x: -140, // relaxed resting stance beside the final revealed form
          opacity: 1,
          scale: 1,
          transition: { duration: 0.4, ease: 'easeOut' },
        };
    }
  };

  // Hand & Arm extension: Touching the right side, gripping, pulling left, and releasing
  const getArmRotation = () => {
    switch (phase) {
      case 'walk_to_right':
        return 20; // arm reaching ahead towards right edge
      case 'touch_and_hold':
        return 45; // extended directly forward touching the right edge
      case 'pull_to_left':
        return 32; // gripped and locked to the form pulling it left
      case 'release_and_settle':
      case 'idle':
      default:
        return isFormFocused ? 8 : -4; // relaxed resting pose
    }
  };

  return (
    <motion.div
      className="relative w-60 sm:w-68 h-[460px] sm:h-[520px] flex items-end justify-center select-none pointer-events-none z-30"
      initial={{ x: -180, opacity: 0 }}
      animate={getCharacterMotionProps()}
    >
      {/* Floor Ambient Shadow */}
      <div className="absolute bottom-2 w-44 h-5 bg-gradient-to-r from-transparent via-black/80 to-transparent blur-md rounded-full -z-10" />

      {/* Futuristic Human Character SVG Artwork */}
      <svg
        viewBox="0 0 200 400"
        className="w-full h-full drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)] overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="coatGradient" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#18181b" />
            <stop offset="40%" stopColor="#0c0c0e" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>

          <linearGradient id="visorGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>

          <linearGradient id="glassEdgeRim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* 1. Back Arm (Left) */}
        <motion.g
          animate={{
            rotate: phase === 'walk_to_right' ? -20 : phase === 'pull_to_left' ? 20 : -4,
          }}
          style={{ originX: '70px', originY: '140px' }}
          transition={{ duration: 0.4 }}
        >
          <path
            d="M 68 135 L 52 210 L 54 245"
            stroke="#09090b"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* 2. Legs & Silhouette */}
        <g id="legs">
          <path
            d="M 82 250 L 78 330 L 74 390"
            stroke="#121215"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 115 250 L 118 330 L 122 390"
            stroke="#0c0c0e"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="58" y="385" width="28" height="8" rx="4" fill="#27272a" />
          <rect x="110" y="385" width="28" height="8" rx="4" fill="#18181b" />
        </g>

        {/* 3. Main Torso & Tailored Matte Coat */}
        <g id="torso">
          <path
            d="M 68 128 C 75 125, 125 125, 132 128 C 140 160, 142 220, 136 265 C 115 272, 85 272, 64 265 C 58 220, 60 160, 68 128 Z"
            fill="url(#coatGradient)"
            stroke="#27272a"
            strokeWidth="1.5"
          />
          <path
            d="M 85 130 L 100 200 L 100 265"
            stroke="#3f3f46"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 115 130 L 100 200"
            stroke="#52525b"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M 68 132 C 60 170, 62 230, 66 260"
            stroke="url(#glassEdgeRim)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* 4. Head, Neck & Visor */}
        <motion.g
          id="head"
          animate={{
            x: phase === 'touch_and_hold' ? 10 : effectiveGazeX,
            y: effectiveGazeY,
            rotate: phase === 'touch_and_hold' ? 8 : isFormFocused ? 6 : gazeX * 0.3,
          }}
          style={{ originX: '100px', originY: '110px' }}
          transition={{ type: 'spring', stiffness: 140, damping: 18 }}
        >
          <path d="M 94 110 L 94 128 L 106 128 L 106 110 Z" fill="#27272a" />
          <path
            d="M 82 75 C 82 50, 118 50, 118 75 C 118 95, 112 110, 100 112 C 88 110, 82 95, 82 75 Z"
            fill="#121214"
            stroke="#3f3f46"
            strokeWidth="1.5"
          />
          <path
            d="M 80 70 C 80 42, 120 42, 120 70 C 115 54, 85 54, 80 70 Z"
            fill="#09090b"
          />
          <rect
            x="88"
            y="74"
            width="24"
            height="5"
            rx="2.5"
            fill="url(#visorGlow)"
            className="drop-shadow-[0_0_4px_rgba(56,189,248,0.8)]"
          />
          <circle cx="82" cy="78" r="3" fill="#3f3f46" />
          <circle cx="82" cy="78" r="1" fill="#38bdf8" />
        </motion.g>

        {/* 5. Forearm & Grip Hand (Touches right, grips, pulls form left) */}
        <motion.g
          id="pullingArm"
          animate={{ rotate: getArmRotation() }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{ originX: '130px', originY: '135px' }}
        >
          <path
            d="M 130 135 L 155 185"
            stroke="#18181b"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 155 185 L 195 195"
            stroke="#27272a"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <g>
            <circle cx="198" cy="195" r="7" fill="#3f3f46" />
            <path
              d="M 198 189 C 204 189, 208 192, 208 195 C 208 198, 204 201, 198 201"
              stroke="#e4e4e7"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Energy glow on touch & pull */}
            {(phase === 'touch_and_hold' || phase === 'pull_to_left') && (
              <circle cx="208" cy="195" r="5" fill="#38bdf8" className="animate-pulse" />
            )}
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
};
