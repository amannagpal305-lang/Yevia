'use client';

import React from 'react';
import { CatalogItem } from '@/lib/catalog/types';
import { useApp } from '@/lib/context/AppContext';
import { Star, MapPin, Clock, Heart, Scale, ArrowRight, ShieldCheck, Info, Flag } from 'lucide-react';
import { TrustBadge } from '../trust/TrustBadge';

interface ResultCardProps {
  item: CatalogItem;
}

export const ResultCard: React.FC<ResultCardProps> = ({ item }) => {
  const {
    formatPrice,
    toggleSaveItem,
    isItemSaved,
    addToCompare,
    removeFromCompare,
    isComparing,
    setDetailModalItem,
    setBookingModalItem,
    setPriceBreakdownItem,
    setReportModalData,
  } = useApp();

  const saved = isItemSaved(item.id);
  const comparing = isComparing(item.id);

  return (
    <div className="group liquid-glass-card rounded-3xl p-5 flex flex-col justify-between border border-white/10 hover:border-white/30 transition-all duration-300 relative">
      {/* Top Media & Badges */}
      <div className="space-y-4">
        <div className="relative w-full h-48 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10">
          <img
            src={item.images[0]}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {item.isBestValue && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/90 text-black shadow-lg backdrop-blur-md">
                Best Value
              </span>
            )}
            {item.isTopRated && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/90 text-black shadow-lg backdrop-blur-md">
                Top Rated
              </span>
            )}
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/60 text-white border border-white/20 backdrop-blur-md">
              {item.categoryName}
            </span>
          </div>

          {/* Top Right Action buttons (Save & Report) */}
          <div className="absolute top-3 right-3 flex items-center space-x-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setReportModalData({
                  itemId: item.id,
                  itemName: item.name,
                  providerId: item.provider.id,
                });
              }}
              className="w-8 h-8 rounded-full bg-black/50 text-yevia-gray-400 hover:text-amber-300 hover:bg-black/80 flex items-center justify-center backdrop-blur-md transition-all"
              title="Report incorrect information"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveItem(item.id);
              }}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                saved
                  ? 'bg-rose-500/90 text-white shadow-lg shadow-rose-500/30'
                  : 'bg-black/50 text-white/70 hover:text-white hover:bg-black/80'
              }`}
              title={saved ? 'Remove from Saved' : 'Save to Favorites'}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Distance & ETA Overlay */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white font-medium">
            <div className="flex items-center space-x-1.5 bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{item.distanceKm} km away</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-black/60 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10">
              <Clock className="w-3.5 h-3.5 text-yevia-sky" />
              <span>{item.estimatedTime}</span>
            </div>
          </div>
        </div>

        {/* Title & Trust Badge Row */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <TrustBadge isVerified={item.provider.isVerified} lastUpdated="Verified live" />
            <div className="flex items-center space-x-1 text-xs font-bold text-yevia-gold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{item.rating}</span>
              <span className="text-[10px] text-yevia-gray-500">({item.reviewCount})</span>
            </div>
          </div>

          <h3
            onClick={() => setDetailModalItem(item)}
            className="font-bold text-base text-white hover:text-yevia-sky transition-colors cursor-pointer line-clamp-1"
          >
            {item.name}
          </h3>

          <p className="text-xs text-yevia-gray-300 line-clamp-2 leading-relaxed">
            {item.shortDescription}
          </p>
        </div>

        {/* Feature Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {item.features.slice(0, 2).map((feat, idx) => (
            <span
              key={idx}
              className="text-[10px] px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-yevia-gray-300"
            >
              {feat}
            </span>
          ))}
        </div>
      </div>

      {/* Pricing & Actions Bottom Section */}
      <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-xl font-black text-white">{formatPrice(item.price)}</span>
              {item.originalPrice && (
                <span className="text-xs text-yevia-gray-500 line-through">
                  {formatPrice(item.originalPrice)}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => setPriceBreakdownItem(item)}
              className="text-[10px] text-yevia-gray-400 hover:text-white flex items-center space-x-1 transition-colors"
            >
              <span>{item.priceUnit.replace('_', ' ')} • Price Details</span>
              <Info className="w-2.5 h-2.5 text-yevia-sky" />
            </button>
          </div>

          <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-white font-medium border border-white/15">
            {item.availability}
          </span>
        </div>

        {/* Dual Actions: Compare & Book/Choose */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              if (comparing) {
                removeFromCompare(item.id);
              } else {
                addToCompare(item);
              }
            }}
            className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 border transition-all ${
              comparing
                ? 'bg-white/20 border-white/50 text-white shadow-inner'
                : 'bg-white/5 hover:bg-white/15 border-white/10 text-yevia-gray-300 hover:text-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{comparing ? 'In Compare' : 'Compare'}</span>
          </button>

          <button
            type="button"
            onClick={() => setBookingModalItem(item)}
            className="w-full py-2 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center justify-center space-x-1 shadow-md active:scale-95"
          >
            <span>{item.type === 'service' ? 'Book Service' : 'Choose This'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
