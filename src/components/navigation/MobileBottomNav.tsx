'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/lib/context/AppContext';
import { Search, Heart, FileText, User, Sparkles, Scale } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();
  const {
    savedItemIds,
    comparedItems,
    setIsCompareModalOpen,
    setIsAccountModalOpen,
  } = useApp();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 py-2 bg-zinc-950/90 backdrop-blur-xl border-t border-white/10 shadow-2xl">
      <div className="flex items-center justify-around text-[10px] font-medium text-yevia-gray-400">
        {/* Explore / Home */}
        <Link
          href="/"
          className={`flex flex-col items-center space-y-1 p-1 transition-colors ${
            pathname === '/' ? 'text-white font-bold' : 'hover:text-white'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Explore</span>
        </Link>

        {/* Requests */}
        <Link
          href="/requests"
          className={`flex flex-col items-center space-y-1 p-1 transition-colors ${
            pathname === '/requests' ? 'text-white font-bold' : 'hover:text-white'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Requests</span>
        </Link>

        {/* Wallet Center Hub */}
        <Link
          href="/wallet"
          className="flex flex-col items-center space-y-0.5 -mt-3 bg-amber-500 text-black p-2.5 rounded-full shadow-lg shadow-amber-500/30 border border-amber-300 active:scale-95 transition-transform font-bold"
        >
          <Sparkles className="w-4 h-4" />
          <span className="text-[8px] font-black uppercase">Wallet</span>
        </Link>

        {/* Saved Items */}
        <button
          type="button"
          onClick={() => setIsAccountModalOpen(true)}
          className="flex flex-col items-center space-y-1 p-1 relative hover:text-white transition-colors"
        >
          <Heart className={`w-4 h-4 ${savedItemIds.length > 0 ? 'text-rose-400 fill-rose-400' : ''}`} />
          <span>Saved</span>
          {savedItemIds.length > 0 && (
            <span className="absolute top-0 right-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[8px] font-black flex items-center justify-center">
              {savedItemIds.length}
            </span>
          )}
        </button>

        {/* Account Modal */}
        <button
          type="button"
          onClick={() => setIsAccountModalOpen(true)}
          className="flex flex-col items-center space-y-1 p-1 hover:text-white transition-colors"
        >
          <User className="w-4 h-4" />
          <span>Account</span>
        </button>
      </div>
    </nav>
  );
};
