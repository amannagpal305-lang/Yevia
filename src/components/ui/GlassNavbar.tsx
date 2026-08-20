'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Shield,
  Sparkles,
  Wallet,
  User,
  Car,
  Wrench,
  Utensils,
  AlertTriangle,
  Heart,
  Scale,
  Bell,
  FileText,
  Crown,
  Play,
} from 'lucide-react';
import { GlassBadge } from './GlassBadge';
import { useApp } from '@/lib/context/AppContext';
import { NotificationService } from '@/services/notification.service';

export const GlassNavbar: React.FC = () => {
  const {
    savedItemIds,
    comparedItems,
    setIsCompareModalOpen,
    setIsAccountModalOpen,
    setIsNotificationOpen,
    currentUser,
    walletBalance,
    coins,
    isPremium,
    subscriptionState,
  } = useApp();

  const [unreadCount, setUnreadCount] = useState(2);

  useEffect(() => {
    const unread = NotificationService.getNotifications().filter((n) => !n.isRead).length;
    setUnreadCount(unread);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto liquid-glass rounded-2xl px-4 sm:px-5 py-3 flex items-center justify-between gap-4 shadow-xl">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center p-1 shadow-[0_0_20px_rgba(0,240,255,0.3)] group-hover:scale-105 transition-transform overflow-hidden">
              <img
                src="/yevia-logo.png"
                alt="YEVIA Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-white">YEVIA</span>
                {isPremium ? (
                  <GlassBadge variant="premium">
                    {subscriptionState.tier === 'PRO' ? 'PRO VIP' : 'PLUS MEMBER'}
                  </GlassBadge>
                ) : (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-yevia-gray-300 font-bold border border-white/15">
                    FREE EXPLORER
                  </span>
                )}
              </div>
              <p className="text-[10px] text-yevia-gray-400 font-medium tracking-widest uppercase">Everyday Ecosystem</p>
            </div>
          </Link>
        </div>

        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-5 text-xs font-semibold">
          <Link href="/services/travel" className="flex items-center space-x-1.5 text-yevia-gray-300 hover:text-white transition-colors">
            <Car className="w-3.5 h-3.5 text-yevia-sky" />
            <span>Travel</span>
          </Link>
          <Link href="/services/home" className="flex items-center space-x-1.5 text-yevia-gray-300 hover:text-white transition-colors">
            <Wrench className="w-3.5 h-3.5 text-emerald-400" />
            <span>Home</span>
          </Link>
          <Link href="/services/food" className="flex items-center space-x-1.5 text-yevia-gray-300 hover:text-white transition-colors">
            <Utensils className="w-3.5 h-3.5 text-amber-400" />
            <span>Food</span>
          </Link>
          <Link href="/requests" className="flex items-center space-x-1.5 text-yevia-gray-300 hover:text-white transition-colors">
            <FileText className="w-3.5 h-3.5 text-yevia-sky" />
            <span>My Requests</span>
          </Link>
          <Link href="/subscription" className="flex items-center space-x-1.5 text-yevia-gray-300 hover:text-white transition-colors">
            <Crown className="w-3.5 h-3.5 text-yevia-gold" />
            <span>Membership</span>
          </Link>
          <Link href="/admin" className="flex items-center space-x-1.5 text-yevia-gray-300 hover:text-white transition-colors">
            <Shield className="w-3.5 h-3.5 text-rose-400" />
            <span>Admin</span>
          </Link>
        </nav>

        {/* Actions: Notifications, Saved, Compare, Wallet, Account */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Notification Bell */}
          <button
            type="button"
            onClick={() => setIsNotificationOpen(true)}
            className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 text-yevia-gray-300 hover:text-white transition-all border border-white/10"
            title="Notification Center"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-yevia-gold text-black text-[9px] font-black flex items-center justify-center shadow">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Saved Items */}
          <button
            type="button"
            onClick={() => setIsAccountModalOpen(true)}
            className="relative p-2 rounded-xl bg-white/5 hover:bg-white/10 text-yevia-gray-300 hover:text-white transition-all border border-white/10"
            title="Saved Items"
          >
            <Heart className={`w-4 h-4 ${savedItemIds.length > 0 ? 'text-rose-400 fill-rose-400' : ''}`} />
            {savedItemIds.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center shadow">
                {savedItemIds.length}
              </span>
            )}
          </button>

          {/* Compare Badge */}
          {comparedItems.length > 0 && (
            <button
              type="button"
              onClick={() => setIsCompareModalOpen(true)}
              className="relative p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all border border-white/20"
              title="View Comparison"
            >
              <Scale className="w-4 h-4 text-yevia-gold" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-yevia-gold text-black text-[9px] font-black flex items-center justify-center shadow">
                {comparedItems.length}
              </span>
            </button>
          )}

          {/* Live Reactive Wallet Balance Widget */}
          <Link
            href="/wallet"
            className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10 transition-all group"
          >
            <Wallet className="w-3.5 h-3.5 text-yevia-gold group-hover:scale-110 transition-transform" />
            <div className="text-left text-xs">
              <div className="font-extrabold text-white">
                ₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </div>
              <div className="text-[9px] text-yevia-gold font-medium">{coins.toLocaleString()} Coins</div>
            </div>
          </Link>

          {/* Account Button: Displays Logged-In User Name */}
          <button
            type="button"
            onClick={() => setIsAccountModalOpen(true)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all shadow-md active:scale-95 group"
          >
            <div className="w-5 h-5 rounded-full bg-black text-white text-[10px] font-black flex items-center justify-center shrink-0">
              {currentUser ? currentUser.avatarInitial : <User className="w-3 h-3" />}
            </div>
            <span className="hidden sm:inline truncate max-w-[120px]">
              {currentUser ? currentUser.name : 'Sign In'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
