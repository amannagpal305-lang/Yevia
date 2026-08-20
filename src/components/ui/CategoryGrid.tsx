'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { CATEGORIES } from '@/lib/catalog/data';
import { CategorySlug } from '@/lib/catalog/types';
import {
  Car,
  Utensils,
  Laptop,
  Home,
  Droplets,
  Zap,
  Sparkles,
  Wrench,
  ShoppingBag,
  MapPin,
  GraduationCap,
  Compass,
  Check,
} from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Car,
  Utensils,
  Laptop,
  Home,
  Droplets,
  Zap,
  Sparkles,
  Wrench,
  ShoppingBag,
  MapPin,
  GraduationCap,
  Compass,
};

export const CategoryGrid: React.FC = () => {
  const { activeCategory, setActiveCategory, setActiveQuery } = useApp();

  const handleSelectCategory = (slug: CategorySlug) => {
    if (activeCategory === slug) {
      setActiveCategory('all');
    } else {
      setActiveCategory(slug);
    }
  };

  return (
    <div className="space-y-4">
      {/* Category Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">Smart Categories</h2>
          <p className="text-xs text-yevia-gray-400">Select a category to instantly adapt the intelligent search engine</p>
        </div>
        {activeCategory !== 'all' && (
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className="text-xs text-yevia-gold hover:underline font-semibold"
          >
            Show All Categories
          </button>
        )}
      </div>

      {/* 12-Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.slug;
          const IconComp = ICON_MAP[cat.iconName] || Compass;

          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleSelectCategory(cat.slug)}
              className={`group relative liquid-glass rounded-2xl p-4 text-left transition-all duration-300 flex flex-col justify-between border cursor-pointer ${
                isSelected
                  ? 'border-white/60 bg-white/15 shadow-[0_0_25px_rgba(255,255,255,0.15)] ring-1 ring-white/40 scale-[1.02]'
                  : 'border-white/10 hover:border-white/30 hover:scale-[1.02]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-white text-black font-black'
                        : 'bg-white/10 text-white group-hover:bg-white/20 group-hover:scale-110'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-sm text-white group-hover:text-white transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-yevia-gray-400 line-clamp-1 mt-0.5">{cat.description}</p>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between text-[10px] text-yevia-gray-400 font-semibold">
                <span>{cat.itemCount}+ Options</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
