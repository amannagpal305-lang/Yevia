'use client';

import React from 'react';
import { Sparkles, Check, ArrowDown, TrendingDown, Store, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const MultiSourceSearchDemo: React.FC = () => {
  const stores = [
    { name: 'Authorized Store A', price: '₹52,999', isBest: false, note: 'Standard list price' },
    { name: 'Electronics Hub B', price: '₹48,499', isBest: false, note: '₹4,500 store discount' },
    { name: 'TechZenith Hub C', price: '₹46,999', isBest: true, note: 'Lowest verified price • In stock' },
  ];

  return (
    <div className="liquid-glass rounded-3xl p-6 sm:p-10 border border-white/20 shadow-2xl space-y-6">
      {/* Header */}
      <div className="space-y-1 text-center sm:text-left">
        <span className="text-[11px] font-bold tracking-widest text-emerald-400 uppercase">
          Live Multi-Source Radar
        </span>
        <h3 className="text-2xl sm:text-3xl font-black text-white">Search once. Compare everywhere.</h3>
        <p className="text-xs text-yevia-gray-300">
          YEVIA crawls verified suppliers and live local merchant inventories simultaneously.
        </p>
      </div>

      {/* Multi-Store Comparison Stream */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {stores.map((store, idx) => (
          <div
            key={idx}
            className={`p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-3 ${
              store.isBest
                ? 'liquid-glass bg-emerald-500/10 border-emerald-500/40 shadow-[0_0_30px_rgba(52,211,153,0.15)] ring-1 ring-emerald-400/40'
                : 'bg-white/5 border-white/10 opacity-75'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-yevia-gray-300 flex items-center space-x-1.5">
                  <Store className="w-3.5 h-3.5" />
                  <span>{store.name}</span>
                </span>
                {store.isBest && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-400 text-black">
                    Best Value
                  </span>
                )}
              </div>
              <div className="text-2xl font-black text-white pt-2">{store.price}</div>
              <p className="text-[11px] text-yevia-gray-400">{store.note}</p>
            </div>

            {store.isBest && (
              <div className="pt-2 border-t border-emerald-500/20 text-xs text-emerald-300 font-bold flex items-center space-x-1">
                <TrendingDown className="w-4 h-4" />
                <span>₹6,000 below highest market option</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
