'use client';

import React from 'react';
import { CatalogItem, CategorySlug } from '@/lib/catalog/types';
import { ProviderService } from '@/services/provider.service';
import { useApp } from '@/lib/context/AppContext';
import { AlertCircle, ArrowRight, ShieldCheck, Star, MapPin } from 'lucide-react';

interface SmartAlternativesBannerProps {
  category: CategorySlug;
  excludeItemId?: string;
  providerName?: string;
}

export const SmartAlternativesBanner: React.FC<SmartAlternativesBannerProps> = ({
  category,
  excludeItemId,
  providerName = 'Your selected provider',
}) => {
  const { setDetailModalItem, formatPrice } = useApp();
  const alternatives = ProviderService.findSmartAlternatives(category, excludeItemId, 3);

  if (alternatives.length === 0) return null;

  return (
    <div className="liquid-glass rounded-2xl p-5 border border-amber-500/30 bg-amber-950/10 space-y-4 animate-in fade-in duration-300">
      <div className="flex items-start space-x-3">
        <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0 mt-0.5">
          <AlertCircle className="w-4 h-4" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-white">
            {providerName} has limited slots for immediate arrival
          </h4>
          <p className="text-xs text-yevia-gray-300 mt-0.5">
            {alternatives.length} verified alternatives with immediate availability in your area:
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {alternatives.map((alt) => (
          <div
            key={alt.id}
            onClick={() => setDetailModalItem(alt)}
            className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 transition-all cursor-pointer space-y-2 flex flex-col justify-between group"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white font-medium">
                  {alt.availability}
                </span>
                <span className="text-yevia-gold font-bold text-xs flex items-center space-x-0.5">
                  <Star className="w-3 h-3 fill-current" />
                  <span>{alt.rating}</span>
                </span>
              </div>

              <h5 className="font-bold text-xs text-white group-hover:text-yevia-sky transition-colors line-clamp-1">
                {alt.name}
              </h5>

              <div className="flex items-center space-x-2 text-[11px] text-yevia-gray-400">
                <span>{alt.provider.name}</span>
                {alt.provider.isVerified && <ShieldCheck className="w-3 h-3 text-emerald-400" />}
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              <span className="font-black text-xs text-white">{formatPrice(alt.price)}</span>
              <span className="text-[11px] font-semibold text-white group-hover:translate-x-0.5 transition-transform flex items-center space-x-0.5">
                <span>View</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
