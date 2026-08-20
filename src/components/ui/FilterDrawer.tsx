'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { SearchFilters, CategorySlug, ItemType } from '@/lib/catalog/types';
import { CATEGORIES } from '@/lib/catalog/data';
import { X, RotateCcw, Check } from 'lucide-react';
import { GlassButton } from './GlassButton';

interface FilterDrawerProps {
  filters: SearchFilters;
  onFilterChange: (newFilters: SearchFilters) => void;
  onReset: () => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({ filters, onFilterChange, onReset }) => {
  const { isFilterOpen, setIsFilterOpen, formatPrice, activeCategory, setActiveCategory } = useApp();

  if (!isFilterOpen) return null;

  const handleCategoryClick = (catSlug: CategorySlug | 'all') => {
    setActiveCategory(catSlug);
    onFilterChange({ ...filters, category: catSlug });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={() => setIsFilterOpen(false)} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md liquid-glass border-l border-white/20 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto">
          {/* Header */}
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-t border-b border-white/10">
              <div>
                <h3 className="text-lg font-black text-white">Filters & Sorting</h3>
                <p className="text-xs text-yevia-gray-400">Refine matches based on exact criteria</p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={onReset}
                  className="p-2 rounded-xl text-xs font-semibold text-yevia-gray-400 hover:text-white hover:bg-white/10 flex items-center space-x-1 transition-colors"
                  title="Reset all filters"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsFilterOpen(false)}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Sort Options */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-white uppercase tracking-wider">
                Sort By
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Recommended', value: 'recommended' },
                  { label: 'Cheapest First', value: 'cheapest' },
                  { label: 'Closest Distance', value: 'closest' },
                  { label: 'Highest Rated', value: 'highest_rated' },
                  { label: 'Fastest ETA', value: 'fastest' },
                ].map((opt) => {
                  const isSelected = (filters.sortBy || 'recommended') === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onFilterChange({ ...filters, sortBy: opt.value as any })}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-white text-black font-extrabold shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Type Filter */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-white uppercase tracking-wider">
                Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'All Items', value: 'all' },
                  { label: 'Services', value: 'service' },
                  { label: 'Products', value: 'product' },
                ].map((opt) => {
                  const isSelected = (filters.type || 'all') === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onFilterChange({ ...filters, type: opt.value as any })}
                      className={`p-2 rounded-xl text-xs font-semibold text-center transition-all ${
                        isSelected
                          ? 'bg-white text-black font-extrabold shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Distance Radius */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-white uppercase tracking-wider">
                Max Distance (Proximity)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: '< 2 km', value: 2 },
                  { label: '< 5 km', value: 5 },
                  { label: '< 10 km', value: 10 },
                  { label: 'Any', value: undefined },
                ].map((opt) => {
                  const isSelected = filters.maxDistanceKm === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => onFilterChange({ ...filters, maxDistanceKm: opt.value })}
                      className={`p-2 rounded-xl text-xs font-semibold text-center transition-all ${
                        isSelected
                          ? 'bg-white text-black font-extrabold shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Minimum Rating */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-white uppercase tracking-wider">
                Minimum Rating
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: '★ 4.8 & Above', value: 4.8 },
                  { label: '★ 4.5 & Above', value: 4.5 },
                  { label: 'Any Rating', value: undefined },
                ].map((opt) => {
                  const isSelected = filters.minRating === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => onFilterChange({ ...filters, minRating: opt.value })}
                      className={`p-2 rounded-xl text-xs font-semibold text-center transition-all ${
                        isSelected
                          ? 'bg-white text-black font-extrabold shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Availability */}
            <div className="space-y-2.5">
              <label className="text-xs font-bold text-white uppercase tracking-wider">
                Availability
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'All Availability', value: 'all' },
                  { label: 'Available Now / Express', value: 'Available Now' },
                  { label: 'Today Booking', value: 'Today' },
                  { label: 'In Stock (Delivery)', value: 'In Stock' },
                ].map((opt) => {
                  const isSelected = (filters.availability || 'all') === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => onFilterChange({ ...filters, availability: opt.value })}
                      className={`p-2 rounded-xl text-xs font-semibold text-center transition-all ${
                        isSelected
                          ? 'bg-white text-black font-extrabold shadow-md'
                          : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="pt-6 border-t border-white/10">
            <GlassButton
              variant="primary"
              size="lg"
              className="w-full justify-center"
              onClick={() => setIsFilterOpen(false)}
            >
              Apply & View Results
            </GlassButton>
          </div>
        </div>
      </div>
    </div>
  );
};
