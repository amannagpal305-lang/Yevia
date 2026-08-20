'use client';

import React from 'react';
import { CatalogItem } from '@/lib/catalog/types';
import { useApp } from '@/lib/context/AppContext';
import { Sparkles, Star, MapPin, Clock, ShieldCheck, Scale, ArrowRight, Check, Info, Flag } from 'lucide-react';
import { TrustBadge } from '../trust/TrustBadge';
import { RecommendationService } from '@/services/recommendation.service';
import { SearchIntentService } from '@/services/search-intent.service';

interface BestMatchHighlightProps {
  item: CatalogItem;
}

export const BestMatchHighlight: React.FC<BestMatchHighlightProps> = ({ item }) => {
  const {
    formatPrice,
    addToCompare,
    removeFromCompare,
    isComparing,
    setDetailModalItem,
    setBookingModalItem,
    setPriceBreakdownItem,
    setReportModalData,
    activeQuery,
    currentLocation,
  } = useApp();

  const comparing = isComparing(item.id);

  // Evaluate transparent recommendation score
  const parsedIntent = SearchIntentService.parseQuery(activeQuery, currentLocation.name);
  const scoring = RecommendationService.evaluateItem(item, parsedIntent);

  return (
    <div className="relative rounded-3xl p-6 sm:p-8 border border-white/25 overflow-hidden bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)]">
      {/* Background soft glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Best Match Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/30 backdrop-blur-md shadow-inner">
          <Sparkles className="w-4 h-4 text-yevia-gold animate-pulse" />
          <span className="text-xs font-black tracking-wider text-white uppercase">
            Top Recommendation / Best Match
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() =>
              setReportModalData({
                itemId: item.id,
                itemName: item.name,
                providerId: item.provider.id,
              })
            }
            className="text-[11px] text-yevia-gray-400 hover:text-amber-300 flex items-center space-x-1 transition-colors px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
          >
            <Flag className="w-3 h-3" />
            <span>Report Info</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
        {/* Left Image Showcase */}
        <div className="lg:col-span-5 relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-white/20 bg-zinc-900">
          <img
            src={item.images[0]}
            alt={item.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          <div className="absolute top-3 left-3 flex gap-2">
            {item.isBestValue && (
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-400 text-black shadow-lg">
                Best Value
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/60 text-white border border-white/20">
              {item.categoryName}
            </span>
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
            <div className="flex items-center space-x-1.5 bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/15">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{item.distanceKm} km away</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-md border border-white/15">
              <Clock className="w-3.5 h-3.5 text-yevia-sky" />
              <span>{item.estimatedTime}</span>
            </div>
          </div>
        </div>

        {/* Right Details & Transparent Scoring */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <TrustBadge isVerified={item.provider.isVerified} lastUpdated="Verified live" />
            <div className="flex items-center space-x-1 text-xs font-bold text-yevia-gold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{item.rating}</span>
              <span className="text-yevia-gray-500">({item.reviewCount} reviews)</span>
            </div>
          </div>

          <h2
            onClick={() => setDetailModalItem(item)}
            className="text-2xl sm:text-3xl font-black text-white hover:text-yevia-sky transition-colors cursor-pointer leading-snug"
          >
            {item.name}
          </h2>

          <p className="text-sm text-yevia-gray-300 leading-relaxed">
            {item.shortDescription}
          </p>

          {/* Transparent Recommendation Scoring Box (Why this is recommended) */}
          <div className="p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-white">
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yevia-gold" />
                <span>Why this is recommended:</span>
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-extrabold">
                {scoring.totalScore}% Match Score
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {scoring.checklistReasons.map((reason, idx) => (
                <div key={idx} className="flex items-start space-x-1.5 text-xs text-yevia-gray-200">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Price & Action Buttons */}
          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
            <div>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black text-white">{formatPrice(item.price)}</span>
                {item.originalPrice && (
                  <span className="text-sm text-yevia-gray-500 line-through">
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

            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={() => {
                  if (comparing) removeFromCompare(item.id);
                  else addToCompare(item);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 border transition-all ${
                  comparing
                    ? 'bg-white/20 border-white/50 text-white'
                    : 'bg-white/5 hover:bg-white/15 border-white/15 text-white'
                }`}
              >
                <Scale className="w-4 h-4" />
                <span>{comparing ? 'In Compare' : 'Compare'}</span>
              </button>

              <button
                type="button"
                onClick={() => setBookingModalItem(item)}
                className="px-6 py-2.5 rounded-xl bg-white text-black font-extrabold text-sm hover:bg-zinc-200 transition-all flex items-center space-x-2 shadow-xl active:scale-95"
              >
                <span>{item.type === 'service' ? 'Book Service' : 'Choose This'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
