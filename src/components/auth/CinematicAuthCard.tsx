'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExactAnimationPhase } from './CinematicCharacter';
import { Mail, Lock, User, ArrowRight, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';
import { useRouter } from 'next/navigation';
import { registerWithEmailPassword, loginWithEmailPassword, loginWithGoogle } from '@/lib/firebase';

interface CinematicAuthCardProps {
  phase: ExactAnimationPhase;
  initialMode?: 'login' | 'signup';
  defaultMode?: 'login' | 'signup';
  onFocusChange?: (isFocused: boolean) => void;
  onAuthSuccess: () => void;
}

export const CinematicAuthCard: React.FC<CinematicAuthCardProps> = ({
  phase,
  initialMode,
  defaultMode = 'signup',
  onFocusChange,
  onAuthSuccess,
}) => {
  const router = useRouter();
  const { loginUser, showToast } = useApp();
  const shouldReduceMotion = useReducedMotion();

  const [mode, setMode] = useState<'login' | 'signup'>(initialMode || defaultMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const getPanelMotion = () => {
    if (shouldReduceMotion) {
      return { x: 0, opacity: 1, scale: 1, filter: 'blur(0px)' };
    }

    switch (phase) {
      case 'walk_to_right':
        return {
          x: 420,
          opacity: 0,
          scale: 0.95,
          filter: 'blur(10px)',
        };
      case 'touch_and_hold':
        return {
          x: 360,
          opacity: 0.9,
          scale: 0.98,
          filter: 'blur(0px)',
          transition: { duration: 0.3, ease: 'easeOut' },
        };
      case 'pull_to_left':
        return {
          x: 0,
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transition: { duration: 1.2, ease: [0.25, 1, 0.4, 1] },
        };
      case 'release_and_settle':
      case 'idle':
      case 'success':
      default:
        return {
          x: 0,
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transition: { duration: 0.4, ease: 'easeOut' },
        };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.');
      return;
    }

    if (mode === 'signup' && password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsLoading(true);

    try {
      if (mode === 'signup') {
        const result = await registerWithEmailPassword(name, email, password);
        setIsLoading(false);
        if (result.success) {
          onAuthSuccess();
          loginUser({ id: result.user.uid, name: result.user.name, email: result.user.email, role: result.user.role });
          showToast('Account created and saved in Firebase Realtime Database!', 'success');
        } else {
          setErrorMessage(result.error || 'Failed to create account.');
        }
      } else {
        const result = await loginWithEmailPassword(email, password);
        setIsLoading(false);
        if (result.success) {
          onAuthSuccess();
          loginUser({ id: result.user.uid, name: result.user.name, email: result.user.email, role: result.user.role });
        } else {
          setErrorMessage(result.error || 'Invalid credentials.');
        }
      }
    } catch (err: any) {
      setIsLoading(false);
      setErrorMessage(err.message || 'Authentication error.');
    }
  };

  const handleGoogleAuth = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const result = await loginWithGoogle();
      setIsLoading(false);
      if (result.success) {
        onAuthSuccess();
        loginUser({ id: result.user.uid, name: result.user.name, email: result.user.email, role: result.user.role });
        showToast('Signed in with Google and synced with Firebase!', 'success');
      } else {
        setErrorMessage(result.error || 'Google authentication failed.');
      }
    } catch (err: any) {
      setIsLoading(false);
      setErrorMessage(err.message || 'Google authentication failed.');
    }
  };

  return (
    <motion.div
      initial={{ x: 420, opacity: 0 }}
      animate={getPanelMotion()}
      className="relative w-full max-w-md z-20"
    >
      {/* Hand Attachment Handle on the Left Edge */}
      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-3 h-20 rounded-l-lg bg-gradient-to-b from-white/40 via-white/80 to-white/40 border-l border-y border-white/60 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.5)] pointer-events-none" />

      {/* Main Liquid Glass Container */}
      <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.85)] backdrop-blur-2xl relative overflow-hidden space-y-6">
        {/* Subtle top sheen */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        {/* Header Branding */}
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-2">
            <div className="w-6 h-6 rounded-lg bg-white text-black font-black text-xs flex items-center justify-center">
              Y
            </div>
            <span className="text-xs font-bold tracking-widest text-yevia-gray-400 uppercase">
              YEVIA Identity
            </span>
          </div>

          <h2 className="text-2xl font-black text-white">
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </h2>

          <p className="text-xs text-yevia-gray-400">
            {mode === 'login' ? 'Continue to your YEVIA ecosystem' : 'One account for all your services & orders'}
          </p>
        </div>

        {/* Error Notice */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center space-x-2"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Inputs */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {mode === 'signup' && (
              <motion.div
                key="name-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-1"
              >
                <label className="text-[11px] font-semibold text-yevia-gray-300">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-yevia-gray-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => onFocusChange?.(true)}
                    onBlur={() => onFocusChange?.(false)}
                    placeholder="Jane Doe"
                    className="w-full bg-zinc-900/80 border border-white/15 focus:border-white/40 focus:ring-1 focus:ring-white/40 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Email Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-semibold text-yevia-gray-300">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-yevia-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => onFocusChange?.(true)}
                onBlur={() => onFocusChange?.(false)}
                placeholder="name@example.com"
                className="w-full bg-zinc-900/80 border border-white/15 focus:border-white/40 focus:ring-1 focus:ring-white/40 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold text-yevia-gray-300">Password</label>
              {mode === 'login' && (
                <button
                  type="button"
                  onClick={() => showToast('Password reset link sent to your registered email', 'info')}
                  className="text-[10px] text-yevia-gray-400 hover:text-white transition-colors"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-yevia-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => onFocusChange?.(true)}
                onBlur={() => onFocusChange?.(false)}
                placeholder="••••••••"
                className="w-full bg-zinc-900/80 border border-white/15 focus:border-white/40 focus:ring-1 focus:ring-white/40 rounded-xl pl-10 pr-10 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-yevia-gray-400 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password (Signup only) */}
          <AnimatePresence mode="wait">
            {mode === 'signup' && (
              <motion.div
                key="confirm-password-field"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-1"
              >
                <label className="text-[11px] font-semibold text-yevia-gray-300">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-yevia-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    onFocus={() => onFocusChange?.(true)}
                    onBlur={() => onFocusChange?.(false)}
                    placeholder="••••••••"
                    className="w-full bg-zinc-900/80 border border-white/15 focus:border-white/40 focus:ring-1 focus:ring-white/40 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-white text-black font-black text-xs hover:bg-zinc-200 transition-all flex items-center justify-center space-x-2 shadow-xl active:scale-95 disabled:opacity-50 mt-2"
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>{mode === 'login' ? 'Continue' : 'Create account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10" />
          </div>
          <span className="relative px-3 bg-zinc-950 text-[10px] uppercase font-bold text-yevia-gray-500 tracking-wider">
            or
          </span>
        </div>

        {/* Google SSO Button */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 text-xs font-semibold text-white transition-all flex items-center justify-center space-x-2.5 shadow-sm active:scale-95"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#EA4335"
              d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.1 8.8 5 12 5z"
            />
            <path
              fill="#4285F4"
              d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"
            />
            <path
              fill="#FBBC05"
              d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.6 7.2C.6 9.2 0 11.5 0 14s.6 4.8 1.6 6.8l3.7-6.1z"
            />
            <path
              fill="#34A853"
              d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.2 0-5.8-2.1-6.7-5.3L1.6 16C3.5 19.8 7.4 23 12 23z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Mode Switcher Footer */}
        <div className="text-center pt-2">
          {mode === 'login' ? (
            <p className="text-xs text-yevia-gray-400">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setMode('signup');
                }}
                className="font-bold text-white hover:text-yevia-sky transition-colors underline"
              >
                Create account
              </button>
            </p>
          ) : (
            <p className="text-xs text-yevia-gray-400">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => {
                  setErrorMessage(null);
                  setMode('login');
                }}
                className="font-bold text-white hover:text-yevia-sky transition-colors underline"
              >
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
