'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { Search, Sparkles, X, Clock, ArrowRight, CornerDownLeft, SlidersHorizontal, Navigation } from 'lucide-react';
import { LocationSelector } from './LocationSelector';
import { parseNaturalLanguageQuery } from '@/lib/catalog/ai-intent';

const SAMPLE_PROMPTS = [
  'I need a plumber near me',
  'Find the cheapest headphones',
  'I need food for 4 people',
  'Find an electrician nearby',
  'I need a cab to the airport',
  'Find a laptop under ₹50,000',
];

interface SmartSearchBarProps {
  onSearchSubmit?: (query: string) => void;
}

export const SmartSearchBar: React.FC<SmartSearchBarProps> = ({ onSearchSubmit }) => {
  const {
    activeQuery,
    setActiveQuery,
    recentSearches,
    addRecentSearch,
    removeRecentSearch,
    clearAllRecentSearches,
    setIsFilterOpen,
    activeCategory,
    setActiveCategory,
    requestGeoLocation,
    currentLocation,
  } = useApp();

  const [inputValue, setInputValue] = useState(activeQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync external activeQuery changes
  useEffect(() => {
    setInputValue(activeQuery);
  }, [activeQuery]);

  // Animated placeholder cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % SAMPLE_PROMPTS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (queryToRun: string) => {
    const q = queryToRun.trim();
    setActiveQuery(q);
    setInputValue(q);
    if (q) {
      addRecentSearch(q);
    }
    setIsFocused(false);
    if (onSearchSubmit) {
      onSearchSubmit(q);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(inputValue);
    }
  };

  const parsedIntent = parseNaturalLanguageQuery(inputValue);

  return (
    <div className="relative w-full max-w-4xl mx-auto space-y-3" ref={dropdownRef}>
      {/* Search Input Bar */}
      <div
        className={`relative liquid-glass rounded-2xl p-2 sm:p-2.5 transition-all flex items-center gap-2 border ${isFocused ? 'border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.15)] ring-1 ring-white/30' : 'border-white/15'
          }`}
      >
        {/* Left AI / Search Icon */}
        <div className="pl-2 flex items-center justify-center text-yevia-gray-400">
          <Search className="w-5 h-5 text-white/70" />
        </div>

        {/* Input */}
        <div className="relative flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onKeyDown={handleKeyDown}
            placeholder={`e.g. “${SAMPLE_PROMPTS[placeholderIndex]}”`}
            className="w-full bg-transparent text-sm sm:text-base font-medium text-white placeholder-yevia-gray-500 focus:outline-none"
          />
        </div>

        {/* Clear Button */}
        {inputValue && (
          <button
            type="button"
            onClick={() => {
              setInputValue('');
              setActiveQuery('');
              if (activeCategory !== 'all') setActiveCategory('all');
            }}
            className="p-1 rounded-lg text-yevia-gray-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {/* Location Selector Pill & Direct Current Location Button */}
        <div className="hidden sm:flex items-center space-x-1.5">
          <LocationSelector />

          {/* Quick "Use Current Location" Button */}
          <button
            type="button"
            onClick={async () => {
              await requestGeoLocation(true);
            }}
            title="Auto-detect current GPS location & type into search bar"
            className="p-2 sm:px-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 hover:border-emerald-500/60 text-emerald-400 hover:text-emerald-300 flex items-center space-x-1.5 text-xs font-semibold transition-all group"
          >
            <Navigation className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
            <span className="hidden lg:inline text-[11px]">Current Location</span>
          </button>
        </div>

        {/* Filter Toggle Button */}
        <button
          type="button"
          onClick={() => setIsFilterOpen(true)}
          className="p-2 sm:px-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-yevia-gray-300 hover:text-white flex items-center space-x-1.5 text-xs font-semibold transition-all"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden sm:inline">Filters</span>
        </button>

        {/* Search Action Button */}
        <button
          type="button"
          onClick={() => handleSearch(inputValue)}
          className="px-4 py-2 sm:py-2.5 rounded-xl bg-white text-black font-extrabold text-xs sm:text-sm hover:bg-zinc-200 transition-all flex items-center space-x-1.5 shadow-lg active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Search</span>
        </button>
      </div>

      {/* Structured Intent Breakdown Pill (when user is typing) */}
      {inputValue.trim().length > 3 && parsedIntent.detectedCategory && (
        <div className="flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-yevia-gray-300 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">AI Query Interpretation:</span>
          <span>{parsedIntent.summaryText}</span>
        </div>
      )}

      {/* Dropdown Suggestions & Recent Searches */}
      {isFocused && (
        <div className="absolute left-0 right-0 top-full mt-2 z-40 liquid-glass rounded-2xl p-4 border border-white/20 shadow-2xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Quick Prompts */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-yevia-gray-400 uppercase tracking-wider">
              <span className="flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-yevia-gold" />
                <span>Try Asking in Plain Language</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={async () => {
                  await requestGeoLocation(true);
                  setIsFocused(false);
                }}
                className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-xs text-emerald-300 hover:text-emerald-200 transition-all text-left flex items-center space-x-1.5 group font-medium"
              >
                <Navigation className="w-3 h-3 text-emerald-400" />
                <span>📍 Services near my current location</span>
                <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              {SAMPLE_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSearch(prompt)}
                  className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs text-yevia-gray-300 hover:text-white transition-all text-left flex items-center space-x-1.5 group"
                >
                  <span>{prompt}</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="space-y-2 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-[11px] font-bold text-yevia-gray-400 uppercase tracking-wider">
                <span className="flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Recent Searches</span>
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    clearAllRecentSearches();
                  }}
                  className="text-yevia-gray-400 hover:text-rose-400 text-[10px] lowercase transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {recentSearches.map((term) => (
                  <div
                    key={term}
                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 text-xs text-yevia-gray-300 hover:text-white transition-all group"
                  >
                    <button
                      type="button"
                      onClick={() => handleSearch(term)}
                      className="flex-1 text-left flex items-center space-x-2 truncate"
                    >
                      <Clock className="w-3.5 h-3.5 text-yevia-gray-500 shrink-0" />
                      <span className="truncate">{term}</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeRecentSearch(term);
                      }}
                      className="p-1 text-yevia-gray-500 hover:text-white transition-colors opacity-60 hover:opacity-100"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
