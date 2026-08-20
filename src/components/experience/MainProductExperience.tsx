'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/context/AppContext';
import { CatalogService } from '@/lib/catalog/service';
import { SearchFilters, CategorySlug } from '@/lib/catalog/types';
import { SmartSearchBar } from '../ui/SmartSearchBar';
import { CategoryGrid } from '../ui/CategoryGrid';
import { BestMatchHighlight } from '../ui/BestMatchHighlight';
import { ResultCard } from '../ui/ResultCard';
import { FilterDrawer } from '../ui/FilterDrawer';
import { ComparisonFloatingBar } from '../ui/ComparisonFloatingBar';
import { ComparisonModal } from '../ui/ComparisonModal';
import { ItemDetailModal } from '../ui/ItemDetailModal';
import { EmptyState } from '../ui/EmptyState';
import { SkeletonGrid } from '../ui/SkeletonLoader';
import { LocationSelector } from '../ui/LocationSelector';
import { AccountModal } from '../ui/AccountModal';
import { EditableIntentBox } from '../search/EditableIntentBox';
import { BookingConfirmationModal } from '../requests/BookingConfirmationModal';
import { PriceBreakdownModal } from '../pricing/PriceBreakdownModal';
import { ReportInfoModal } from '../trust/ReportInfoModal';
import { NotificationCenterModal } from '../notifications/NotificationCenterModal';
import { SmartAlternativesBanner } from '../recommendations/SmartAlternativesBanner';
import { SearchIntentService } from '@/services/search-intent.service';
import { PricingService } from '@/services/pricing.service';
import { Sparkles, SlidersHorizontal, Zap } from 'lucide-react';
import { GlassBadge } from '../ui/GlassBadge';
import { useRouter } from 'next/navigation';

export const MainProductExperience: React.FC = () => {
  const router = useRouter();
  const {
    activeQuery,
    setActiveQuery,
    activeCategory,
    setActiveCategory,
    setIsFilterOpen,
    currentLocation,
    bookingModalItem,
    setBookingModalItem,
    priceBreakdownItem,
    setPriceBreakdownItem,
    reportModalData,
    setReportModalData,
    isNotificationOpen,
    setIsNotificationOpen,
  } = useApp();

  const [filters, setFilters] = useState<SearchFilters>({
    sortBy: 'recommended',
    category: 'all',
  });

  const [isLoading, setIsLoading] = useState(false);

  // SearchIntentService handles parsing and user edits
  const [userEditedIntent, setUserEditedIntent] = useState<ReturnType<typeof SearchIntentService.parseQuery> | null>(null);

  const parsedIntent = useMemo(() => {
    if (userEditedIntent && userEditedIntent.isEditedByUser) {
      return userEditedIntent;
    }
    return SearchIntentService.parseQuery(activeQuery, currentLocation.name);
  }, [activeQuery, currentLocation.name, userEditedIntent]);

  // Sync results
  const searchResults = useMemo(() => {
    return CatalogService.search({
      ...filters,
      query: activeQuery,
      category: activeCategory !== 'all' ? activeCategory : parsedIntent.category || 'all',
      maxPrice: parsedIntent.maxBudget || filters.maxPrice,
    });
  }, [activeQuery, activeCategory, filters, parsedIntent]);

  const { items, bestMatch, totalCount, categoryInfo } = searchResults;

  const otherItems = useMemo(() => {
    if (!bestMatch) return items;
    return items.filter((i) => i.id !== bestMatch.id);
  }, [items, bestMatch]);

  const handleResetAll = () => {
    setActiveQuery('');
    setActiveCategory('all');
    setUserEditedIntent(null);
    setFilters({ sortBy: 'recommended', category: 'all' });
  };

  return (
    <div className="space-y-10 pb-16">
      {/* 1. Hero / Search Area: "What are you looking for?" */}
      <motion.section
        initial={{ opacity: 0, y: 35, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-3xl p-6 sm:p-12 border border-white/20 overflow-hidden bg-gradient-to-b from-white/15 via-white/5 to-transparent backdrop-blur-3xl shadow-[0_25px_60px_rgba(0,0,0,0.85)] text-center space-y-6"
      >
        {/* Animated ambient glow spheres */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-sky-500/20 via-white/10 to-transparent rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-tr from-amber-500/15 via-white/5 to-transparent rounded-full blur-3xl pointer-events-none"
        />

        <div className="max-w-3xl mx-auto space-y-5 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md shadow-inner"
          >
            <Sparkles className="w-3.5 h-3.5 text-yevia-gold animate-spin" />
            <span className="text-[11px] font-extrabold tracking-widest text-white uppercase">
              Intent-Driven Search • Verified Dispatch
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl sm:text-6xl font-black tracking-tight text-white leading-tight"
          >
            What are you looking for?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-yevia-gray-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed"
          >
            Enter anything in plain language. YEVIA understands your intent, verifies top local professionals, compares transparent pricing, and lets you book with 1-click.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="pt-2"
          >
            <SmartSearchBar
              onSearchSubmit={(q) => {
                setIsLoading(true);
                setUserEditedIntent(null);
                setTimeout(() => setIsLoading(false), 300);
              }}
            />
          </motion.div>
        </div>
      </motion.section>

      {/* 2. Structured & Editable Intent Box */}
      {(activeQuery.trim().length > 2 || activeCategory !== 'all') && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <EditableIntentBox
            intent={parsedIntent}
            onUpdateIntent={(updated) => {
              setUserEditedIntent(updated);
              if (updated.category) {
                setActiveCategory(updated.category);
              }
            }}
          />
        </motion.section>
      )}

      {/* 3. Smart 12-Category Grid */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <CategoryGrid />
      </motion.section>

      {/* 4. Results Header & Quick Sort Pills */}
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="space-y-6 pt-2"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-white/10">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {activeCategory !== 'all'
                  ? `${categoryInfo?.name || activeCategory} Options`
                  : activeQuery
                    ? `Matches for “${activeQuery}”`
                    : 'Recommended Options'}
              </h2>
              <GlassBadge variant="default">{totalCount} Verified</GlassBadge>
            </div>
            <p className="text-xs text-yevia-gray-400 mt-0.5">
              Filtered within {currentLocation.name.split(',')[0]} radius • Live provider availability checked
            </p>
          </div>

          {/* Quick Sort Options Bar */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            {[
              { label: 'Recommended', value: 'recommended' },
              { label: 'Cheapest', value: 'cheapest' },
              { label: 'Closest', value: 'closest' },
              { label: 'Highest Rated', value: 'highest_rated' },
              { label: 'Fastest', value: 'fastest' },
            ].map((sortOpt) => {
              const isSelected = (filters.sortBy || 'recommended') === sortOpt.value;
              return (
                <button
                  key={sortOpt.value}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, sortBy: sortOpt.value as any }))}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${isSelected
                      ? 'bg-white text-black shadow-md'
                      : 'bg-white/5 hover:bg-white/10 text-yevia-gray-400 hover:text-white border border-white/10'
                    }`}
                >
                  {sortOpt.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIsFilterOpen(true)}
              className="p-1.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center space-x-1.5 transition-all border border-white/15"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Loading Skeleton */}
        {isLoading ? (
          <SkeletonGrid count={6} />
        ) : totalCount === 0 ? (
          <EmptyState onResetFilters={handleResetAll} />
        ) : (
          <div className="space-y-8">
            {/* 5. Best Match Featured Card */}
            {bestMatch && (
              <div className="space-y-2">
                <BestMatchHighlight item={bestMatch} />
              </div>
            )}

            {/* Smart Alternatives Engine Banner (if applicable) */}
            {bestMatch && (
              <SmartAlternativesBanner
                category={bestMatch.category}
                excludeItemId={bestMatch.id}
                providerName={bestMatch.provider.name}
              />
            )}

            {/* 6. Other Matching Options Grid */}
            {otherItems.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <span>Other Verified Options ({otherItems.length})</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {otherItems.map((item) => (
                    <ResultCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </motion.section>

      {/* Floating Comparison Tray */}
      <ComparisonFloatingBar />

      {/* Comparison Modal */}
      <ComparisonModal />

      {/* Item Detail Modal */}
      <ItemDetailModal />

      {/* Booking / Ordering Confirmation Modal */}
      <BookingConfirmationModal
        item={bookingModalItem}
        isOpen={Boolean(bookingModalItem)}
        onClose={() => setBookingModalItem(null)}
        onSuccess={(requestId) => {
          setBookingModalItem(null);
          router.push('/requests');
        }}
      />

      {/* Transparent Price Breakdown Modal */}
      {priceBreakdownItem && (
        <PriceBreakdownModal
          breakdown={PricingService.calculateBreakdown(
            priceBreakdownItem.price,
            priceBreakdownItem.currency,
            priceBreakdownItem.priceUnit
          )}
          itemName={priceBreakdownItem.name}
          isOpen={Boolean(priceBreakdownItem)}
          onClose={() => setPriceBreakdownItem(null)}
        />
      )}

      {/* Report Info Discrepancy Modal */}
      {reportModalData && (
        <ReportInfoModal
          itemId={reportModalData.itemId}
          itemName={reportModalData.itemName}
          providerId={reportModalData.providerId}
          isOpen={Boolean(reportModalData)}
          onClose={() => setReportModalData(null)}
        />
      )}

      {/* Notification Center Modal */}
      <NotificationCenterModal
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
      />

      {/* Filter Drawer */}
      <FilterDrawer
        filters={filters}
        onFilterChange={(newFilters) => setFilters(newFilters)}
        onReset={handleResetAll}
      />

      {/* Account Modal */}
      <AccountModal />
    </div>
  );
};
