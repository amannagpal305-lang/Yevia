'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { CatalogService } from '@/lib/catalog/service';
import {
  X,
  Star,
  MapPin,
  Clock,
  ShieldCheck,
  Heart,
  Scale,
  Check,
  Calendar,
  Sparkles,
  ArrowRight,
  UserCheck,
  CheckCircle2,
  Info,
  Flag,
} from 'lucide-react';
import { GlassButton } from './GlassButton';
import { TrustBadge } from '../trust/TrustBadge';

export const ItemDetailModal: React.FC = () => {
  const {
    detailModalItem,
    setDetailModalItem,
    formatPrice,
    toggleSaveItem,
    isItemSaved,
    addToCompare,
    removeFromCompare,
    isComparing,
    setBookingModalItem,
    setPriceBreakdownItem,
    setReportModalData,
    currentLocation,
  } = useApp();

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!detailModalItem) return null;

  const item = detailModalItem;
  const saved = isItemSaved(item.id);
  const comparing = isComparing(item.id);
  const similarItems = CatalogService.getSimilarItems(item, 3);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg animate-in fade-in duration-200">
      <div
        className="w-full max-w-4xl max-h-[92vh] liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl flex flex-col justify-between overflow-hidden animate-in zoom-in-95 duration-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Close & Save triggers */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-white border border-white/15">
              {item.categoryName}
            </span>
            {item.subCategory && (
              <span className="text-xs text-yevia-gray-400">/ {item.subCategory}</span>
            )}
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
              className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-yevia-gray-400 hover:text-amber-300 transition-all border border-white/10"
              title="Report inaccurate info"
            >
              <Flag className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => toggleSaveItem(item.id)}
              className={`p-2 rounded-xl border transition-all ${
                saved
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-400'
                  : 'bg-white/5 hover:bg-white/15 border-white/10 text-yevia-gray-400 hover:text-white'
              }`}
              title={saved ? 'Remove from saved' : 'Save item'}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => {
                if (comparing) removeFromCompare(item.id);
                else addToCompare(item);
              }}
              className={`p-2 rounded-xl border transition-all ${
                comparing
                  ? 'bg-white/20 border-white/50 text-white'
                  : 'bg-white/5 hover:bg-white/15 border-white/10 text-yevia-gray-400 hover:text-white'
              }`}
              title="Toggle Comparison"
            >
              <Scale className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setDetailModalItem(null)}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto py-6 pr-2 flex-1 space-y-8">
          {/* Top Gallery & Quick Summary */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Gallery Column */}
            <div className="md:col-span-6 space-y-3">
              <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden bg-zinc-900 border border-white/15">
                <img
                  src={item.images[activeImageIndex] || item.images[0]}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  {item.isBestValue && (
                    <span className="px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-400 text-black shadow-lg">
                      Best Value
                    </span>
                  )}
                </div>
              </div>

              {item.images.length > 1 && (
                <div className="flex gap-2">
                  {item.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border transition-all ${
                        activeImageIndex === idx ? 'border-white ring-2 ring-white/30' : 'border-white/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Main Info Column */}
            <div className="md:col-span-6 space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <TrustBadge isVerified={item.provider.isVerified} lastUpdated="Verified live" />
                  <div className="flex items-center space-x-1 text-xs font-bold text-yevia-gold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{item.rating}</span>
                    <span className="text-yevia-gray-500">({item.reviewCount} reviews)</span>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                  {item.name}
                </h1>
              </div>

              {/* Price Row with Breakdown trigger */}
              <div className="space-y-1">
                <div className="flex items-baseline space-x-3">
                  <span className="text-3xl font-black text-white">{formatPrice(item.price)}</span>
                  {item.originalPrice && (
                    <span className="text-base text-yevia-gray-500 line-through">
                      {formatPrice(item.originalPrice)}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPriceBreakdownItem(item)}
                  className="text-xs text-yevia-sky hover:underline flex items-center space-x-1"
                >
                  <Info className="w-3.5 h-3.5" />
                  <span>View Transparent Price & Fee Details</span>
                </button>
              </div>

              {/* Badges bar */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-white font-bold flex items-center justify-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{item.distanceKm} km</span>
                  </div>
                  <div className="text-[10px] text-yevia-gray-400">from {currentLocation.name.split(',')[0]}</div>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center">
                  <div className="text-white font-bold flex items-center justify-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-yevia-sky" />
                    <span>{item.estimatedTime}</span>
                  </div>
                  <div className="text-[10px] text-yevia-gray-400">{item.availability}</div>
                </div>

                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center col-span-2 sm:col-span-1">
                  <div className="text-yevia-gold font-bold flex items-center justify-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>YEVIA Assured</span>
                  </div>
                  <div className="text-[10px] text-yevia-gray-400">60-Day Guarantee</div>
                </div>
              </div>

              {/* Recommendation Reason */}
              {item.recommendationReason && (
                <div className="p-3.5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md space-y-1">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-white">
                    <Sparkles className="w-3.5 h-3.5 text-yevia-gold" />
                    <span>Recommendation Rationale:</span>
                  </div>
                  <p className="text-xs text-yevia-gray-300 italic font-medium">
                    “{item.recommendationReason}”
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Description & Key Features */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-lg font-bold text-white">Full Overview</h3>
            <p className="text-sm text-yevia-gray-300 leading-relaxed">{item.fullDescription}</p>

            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Key Inclusions & Features</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-yevia-gray-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          {item.specifications && Object.keys(item.specifications).length > 0 && (
            <div className="space-y-3 pt-4 border-t border-white/10">
              <h3 className="text-base font-bold text-white">Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {Object.entries(item.specifications).map(([key, val]) => (
                  <div key={key} className="p-3 rounded-xl bg-white/5 border border-white/10 flex justify-between">
                    <span className="text-yevia-gray-400">{key}:</span>
                    <span className="font-semibold text-white text-right ml-2">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Provider Card */}
          <div className="space-y-3 pt-4 border-t border-white/10">
            <h3 className="text-base font-bold text-white">Provider Credentials</h3>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3.5">
                <img
                  src={item.provider.logo}
                  alt={item.provider.name}
                  className="w-12 h-12 rounded-xl object-cover border border-white/20"
                />
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h4 className="font-bold text-sm text-white">{item.provider.name}</h4>
                    {item.provider.isVerified && <UserCheck className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <p className="text-xs text-yevia-gray-400">
                    {item.provider.area}, {item.provider.city} • {item.provider.completedCount}+ jobs completed
                  </p>
                </div>
              </div>

              <div className="text-right text-xs">
                <div className="text-yevia-gold font-bold">★ {item.provider.rating} Rating</div>
                <div className="text-[10px] text-yevia-gray-400">{item.provider.responseRate}</div>
              </div>
            </div>
          </div>

          {/* Verified Customer Reviews */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Verified Customer Reviews</h3>
              <span className="text-xs text-yevia-gold font-bold">★ {item.rating} overall</span>
            </div>

            <div className="space-y-3">
              {item.reviews.map((rev) => (
                <div key={rev.id} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white">{rev.author}</span>
                      {rev.verifiedPurchase && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">
                          Verified Order
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-1 text-yevia-gold font-bold">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{rev.rating}</span>
                      <span className="text-[10px] text-yevia-gray-500">• {rev.date}</span>
                    </div>
                  </div>
                  <p className="text-xs text-yevia-gray-300 italic">“{rev.comment}”</p>
                </div>
              ))}
            </div>
          </div>

          {/* Similar Alternatives */}
          {similarItems.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-white/10">
              <h3 className="text-base font-bold text-white">Similar Alternatives</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {similarItems.map((alt) => (
                  <div
                    key={alt.id}
                    onClick={() => setDetailModalItem(alt)}
                    className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer space-y-2"
                  >
                    <img
                      src={alt.images[0]}
                      alt={alt.name}
                      className="w-full h-24 rounded-xl object-cover"
                    />
                    <div>
                      <h5 className="font-bold text-xs text-white line-clamp-1">{alt.name}</h5>
                      <div className="flex items-center justify-between text-xs mt-1">
                        <span className="font-bold text-white">{formatPrice(alt.price)}</span>
                        <span className="text-[10px] text-yevia-gold">★ {alt.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Bar at Bottom */}
        <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">Total Price</div>
            <div className="text-2xl font-black text-white">{formatPrice(item.price)}</div>
          </div>

          <div className="flex items-center space-x-3">
            <GlassButton
              variant="secondary"
              size="md"
              onClick={() => setDetailModalItem(null)}
            >
              Close
            </GlassButton>

            <button
              type="button"
              onClick={() => {
                const target = item;
                setDetailModalItem(null);
                setBookingModalItem(target);
              }}
              className="px-8 py-3 rounded-2xl bg-white text-black font-black text-sm hover:bg-zinc-200 transition-all flex items-center space-x-2 shadow-2xl active:scale-95"
            >
              <span>{item.type === 'service' ? 'Book Service Now' : 'Choose This & Order'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
