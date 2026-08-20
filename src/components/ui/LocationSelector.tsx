'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { MapPin, Navigation, Search, X, Check } from 'lucide-react';
import { GlassButton } from './GlassButton';

export const LocationSelector: React.FC = () => {
  const {
    currentLocation,
    setCurrentLocation,
    availableLocations,
    requestGeoLocation,
    selectLocation,
    isLocationModalOpen,
    setIsLocationModalOpen,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [isLocating, setIsLocating] = useState(false);

  const filteredLocations = availableLocations.filter((loc) =>
    `${loc.name} ${loc.city} ${loc.state}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Location Trigger Pill in Header / Search bar */}
      <button
        type="button"
        onClick={() => setIsLocationModalOpen(true)}
        className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs text-yevia-gray-300 hover:text-white transition-all cursor-pointer group"
      >
        <MapPin className="w-3.5 h-3.5 text-emerald-400 group-hover:scale-110 transition-transform" />
        <span className="font-semibold text-white truncate max-w-[140px] sm:max-w-[200px]">
          {currentLocation.name.split(',')[0]}
        </span>
        <span className="text-[10px] text-yevia-gray-400 hidden sm:inline">({currentLocation.city})</span>
      </button>

      {/* Location Selection Modal */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="w-full max-w-md liquid-glass rounded-3xl p-6 border border-white/20 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Select Your Location</h3>
                  <p className="text-xs text-yevia-gray-400">Personalizes proximity and delivery estimates</p>
                </div>
              </div>
              <button
                onClick={() => setIsLocationModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* GPS Trigger Button */}
            <button
              type="button"
              disabled={isLocating}
              onClick={async () => {
                setIsLocating(true);
                await requestGeoLocation(true);
                setIsLocating(false);
                setIsLocationModalOpen(false);
              }}
              className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-emerald-500/5 to-transparent hover:from-emerald-500/25 hover:to-emerald-500/10 border border-emerald-500/40 hover:border-emerald-500/70 transition-all text-left group shadow-[0_0_15px_rgba(16,185,129,0.15)] disabled:opacity-50"
            >
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  {isLocating ? (
                    <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Navigation className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                    <span>{isLocating ? 'Detecting GPS coordinates...' : 'Use Current Location'}</span>
                    {!isLocating && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />}
                  </div>
                  <div className="text-[10px] text-emerald-300/80">Auto-detects GPS & types into search & nav</div>
                </div>
              </div>
              <span className="text-[10px] px-2.5 py-1 rounded-lg bg-emerald-500/25 text-emerald-300 font-bold border border-emerald-500/40">
                {isLocating ? 'Locating...' : 'Auto-Type'}
              </span>
            </button>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-yevia-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search area, neighborhood, or city..."
                className="w-full bg-white/5 border border-white/10 focus:border-white/30 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none backdrop-blur-md"
              />
            </div>

            {/* Hubs / Popular Locations List */}
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              <div className="text-[10px] font-semibold text-yevia-gray-400 uppercase tracking-wider px-1">
                Popular Hubs
              </div>
              {filteredLocations.map((loc) => {
                const isSelected = currentLocation.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => {
                      selectLocation(loc, true);
                      setIsLocationModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all text-left ${isSelected
                        ? 'bg-white/15 border border-white/30 text-white'
                        : 'bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 text-yevia-gray-300 hover:text-white'
                      }`}
                  >
                    <div>
                      <div className="text-xs font-semibold">{loc.name}</div>
                      <div className="text-[10px] text-yevia-gray-400">
                        {loc.city}, {loc.state} • {loc.country}
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-emerald-400" />}
                  </button>
                );
              })}
            </div>

            {/* Close Button */}
            <div className="pt-2">
              <GlassButton
                variant="secondary"
                size="sm"
                className="w-full justify-center"
                onClick={() => setIsLocationModalOpen(false)}
              >
                Close
              </GlassButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
