'use client';

import React from 'react';
import { useApp } from '@/lib/context/AppContext';
import { X, Star, MapPin, Clock, ShieldCheck, Check, ArrowRight, Sparkles, Scale } from 'lucide-react';
import { GlassButton } from './GlassButton';

export const ComparisonModal: React.FC = () => {
  const {
    comparedItems,
    removeFromCompare,
    clearCompare,
    isCompareModalOpen,
    setIsCompareModalOpen,
    formatPrice,
    setDetailModalItem,
  } = useApp();

  if (!isCompareModalOpen || comparedItems.length === 0) return null;

  // Find strongest item (cheapest or highest rated)
  const lowestPrice = Math.min(...comparedItems.map((i) => i.price));
  const highestRating = Math.max(...comparedItems.map((i) => i.rating));
  const closestDistance = Math.min(...comparedItems.map((i) => i.distanceKm));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg animate-in fade-in duration-200">
      <div
        className="w-full max-w-5xl max-h-[90vh] liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl flex flex-col justify-between overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-white">
              <Scale className="w-5 h-5 text-yevia-gold" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white">Side-by-Side Comparison</h2>
              <p className="text-xs text-yevia-gray-400">
                Comparing {comparedItems.length} options across price, rating, proximity, and features
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs text-yevia-gray-400 hover:text-white px-3 py-1.5 rounded-xl hover:bg-white/10 transition-all"
            >
              Clear All
            </button>
            <button
              type="button"
              onClick={() => setIsCompareModalOpen(false)}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto py-6 flex-1 pr-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 min-w-[700px]">
            {comparedItems.map((item) => {
              const isCheapest = item.price === lowestPrice;
              const isHighestRated = item.rating === highestRating;
              const isClosest = item.distanceKm === closestDistance;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl p-5 border flex flex-col justify-between space-y-5 transition-all relative ${
                    isCheapest || item.isBestValue
                      ? 'bg-gradient-to-b from-white/10 via-white/5 to-transparent border-white/40 ring-1 ring-white/20'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => removeFromCompare(item.id)}
                    className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/60 hover:bg-black text-yevia-gray-400 hover:text-white flex items-center justify-center transition-colors"
                    title="Remove from comparison"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  {/* Header & Badges */}
                  <div className="space-y-3">
                    <div className="relative h-32 rounded-xl overflow-hidden bg-zinc-900 border border-white/10">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      {isCheapest && (
                        <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-black uppercase bg-emerald-400 text-black shadow">
                          Lowest Price
                        </span>
                      )}
                    </div>

                    <div>
                      <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">
                        {item.categoryName}
                      </div>
                      <h4 className="font-bold text-sm text-white line-clamp-2 mt-0.5">
                        {item.name}
                      </h4>
                    </div>
                  </div>

                  {/* Criteria Grid */}
                  <div className="space-y-3 text-xs border-t border-b border-white/10 py-4">
                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <span className="text-yevia-gray-400">Price:</span>
                      <div className="text-right">
                        <span className="font-extrabold text-white text-base">
                          {formatPrice(item.price)}
                        </span>
                        {item.originalPrice && (
                          <div className="text-[10px] text-yevia-gray-500 line-through">
                            {formatPrice(item.originalPrice)}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center justify-between">
                      <span className="text-yevia-gray-400">Rating:</span>
                      <div className="flex items-center space-x-1 font-bold text-yevia-gold">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>{item.rating}</span>
                        <span className="text-[10px] text-yevia-gray-500">({item.reviewCount})</span>
                      </div>
                    </div>

                    {/* Distance */}
                    <div className="flex items-center justify-between">
                      <span className="text-yevia-gray-400">Distance:</span>
                      <div className="flex items-center space-x-1 font-medium text-white">
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        <span>{item.distanceKm} km {isClosest && '(Closest)'}</span>
                      </div>
                    </div>

                    {/* ETA */}
                    <div className="flex items-center justify-between">
                      <span className="text-yevia-gray-400">Arrival / Delivery:</span>
                      <span className="font-medium text-white">{item.estimatedTime}</span>
                    </div>

                    {/* Provider */}
                    <div className="flex items-center justify-between">
                      <span className="text-yevia-gray-400">Provider:</span>
                      <div className="flex items-center space-x-1 font-semibold text-white truncate max-w-[120px]">
                        <span className="truncate">{item.provider.name}</span>
                        {item.provider.isVerified && <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" />}
                      </div>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="space-y-1.5 text-xs">
                    <div className="text-[10px] font-bold text-yevia-gray-400 uppercase tracking-wider">
                      Key Highlights
                    </div>
                    {item.features.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start space-x-1.5 text-yevia-gray-300 text-[11px]">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCompareModalOpen(false);
                        setDetailModalItem(item);
                      }}
                      className="w-full py-2.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center justify-center space-x-1.5 shadow-md active:scale-95"
                    >
                      <span>{item.type === 'service' ? 'Book This Option' : 'Choose This'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-yevia-gray-400 shrink-0">
          <span>YEVIA objectively compares pricing, provider ratings, and verified distance.</span>
          <GlassButton variant="secondary" size="sm" onClick={() => setIsCompareModalOpen(false)}>
            Close Comparison
          </GlassButton>
        </div>
      </div>
    </div>
  );
};
