'use client';

import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="liquid-glass-card rounded-3xl p-5 border border-white/10 space-y-4 animate-pulse">
      <div className="w-full h-48 rounded-2xl bg-white/5" />
      <div className="space-y-2">
        <div className="flex justify-between">
          <div className="w-24 h-3 rounded bg-white/5" />
          <div className="w-12 h-3 rounded bg-white/5" />
        </div>
        <div className="w-3/4 h-5 rounded bg-white/10" />
        <div className="w-full h-3 rounded bg-white/5" />
        <div className="w-2/3 h-3 rounded bg-white/5" />
      </div>
      <div className="pt-4 border-t border-white/10 flex justify-between items-center">
        <div className="w-20 h-6 rounded bg-white/10" />
        <div className="w-24 h-8 rounded-xl bg-white/10" />
      </div>
    </div>
  );
};

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};
