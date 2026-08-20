'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { Scale, X, ArrowRight, Sparkles } from 'lucide-react';

export const ComparisonFloatingBar: React.FC = () => {
  const { comparedItems, removeFromCompare, clearCompare, setIsCompareModalOpen } = useApp();

  if (comparedItems.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-2xl animate-in slide-in-from-bottom-6 duration-300">
      <div className="liquid-glass rounded-2xl p-3 sm:p-4 border border-white/30 shadow-[0_20px_50px_rgba(0,0,0,0.8)] flex items-center justify-between gap-3">
        {/* Left Thumbnails */}
        <div className="flex items-center space-x-2 overflow-x-auto py-1">
          <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0">
            <Scale className="w-4 h-4 text-yevia-gold" />
          </div>

          <div className="flex items-center space-x-2">
            {comparedItems.map((item) => (
              <div
                key={item.id}
                className="relative group shrink-0 flex items-center space-x-1.5 px-2.5 py-1 rounded-xl bg-white/10 border border-white/15 text-xs text-white"
              >
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="w-5 h-5 rounded-md object-cover"
                />
                <span className="truncate max-w-[90px] sm:max-w-[120px] font-medium">{item.name}</span>
                <button
                  type="button"
                  onClick={() => removeFromCompare(item.id)}
                  className="text-yevia-gray-400 hover:text-white ml-1"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 shrink-0">
          <button
            type="button"
            onClick={clearCompare}
            className="text-xs text-yevia-gray-400 hover:text-white px-2 py-1 transition-colors hidden sm:inline"
          >
            Clear
          </button>

          <button
            type="button"
            onClick={() => setIsCompareModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center space-x-1.5 shadow-lg active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Compare ({comparedItems.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
