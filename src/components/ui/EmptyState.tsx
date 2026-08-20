'use client';

import React from 'react';
import { Sparkles, Search, SlidersHorizontal, MapPin, DollarSign, ArrowRight } from 'lucide-react';
import { GlassButton } from './GlassButton';

interface EmptyStateProps {
  onResetFilters: () => void;
  onSelectSuggestion?: (query: string) => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ onResetFilters, onSelectSuggestion }) => {
  const suggestions = [
    { title: 'Increase budget', desc: 'Expand maximum price limit to view more premium options', actionText: 'Reset Price' },
    { title: 'Expand location radius', desc: 'Allow providers up to 10 km to service your address', actionText: 'Expand Radius' },
    { title: 'Remove strict filters', desc: 'Clear rating and availability restrictions', actionText: 'Reset All Filters' },
    { title: 'Try popular searches', desc: '“Plumber near me”, “Cab to airport”, or “Laptop under 50k”', actionText: 'Browse Catalog' },
  ];

  return (
    <div className="liquid-glass rounded-3xl p-8 sm:p-12 border border-white/15 text-center space-y-6 max-w-2xl mx-auto my-8 animate-in fade-in zoom-in-95 duration-300">
      <div className="w-16 h-16 rounded-3xl bg-white/10 border border-white/20 mx-auto flex items-center justify-center text-white">
        <Search className="w-8 h-8 text-yevia-gray-400" />
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-black text-white">We couldn't find an exact match</h3>
        <p className="text-sm text-yevia-gray-400 max-w-md mx-auto">
          No services or products matched all of your specific criteria and current location filters.
        </p>
      </div>

      {/* Suggested Fixes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left pt-2">
        {suggestions.map((sug, idx) => (
          <button
            key={idx}
            type="button"
            onClick={onResetFilters}
            className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 transition-all space-y-1 group"
          >
            <div className="flex items-center justify-between text-xs font-bold text-white group-hover:text-yevia-sky transition-colors">
              <span>{sug.title}</span>
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="text-[11px] text-yevia-gray-400 leading-relaxed">{sug.desc}</p>
          </button>
        ))}
      </div>

      {/* Action CTA */}
      <div className="pt-4">
        <GlassButton variant="primary" size="md" onClick={onResetFilters}>
          <SlidersHorizontal className="w-4 h-4" />
          <span>Reset All Filters & View Full Catalog</span>
        </GlassButton>
      </div>
    </div>
  );
};
