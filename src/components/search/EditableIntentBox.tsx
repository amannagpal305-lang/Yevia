'use client';

import React, { useState } from 'react';
import { ParsedSearchIntent } from '@/lib/models';
import { Sparkles, Edit2, MapPin, Calendar, DollarSign, Tag, Check, X } from 'lucide-react';
import { CategorySlug } from '@/lib/catalog/types';
import { CATEGORIES } from '@/lib/catalog/data';

interface EditableIntentBoxProps {
  intent: ParsedSearchIntent;
  onUpdateIntent: (updated: ParsedSearchIntent) => void;
}

export const EditableIntentBox: React.FC<EditableIntentBoxProps> = ({ intent, onUpdateIntent }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedIntent, setEditedIntent] = useState<ParsedSearchIntent>(intent);

  const handleSave = () => {
    onUpdateIntent({ ...editedIntent, isEditedByUser: true });
    setIsEditing(false);
  };

  return (
    <div className="liquid-glass rounded-2xl p-4 border border-white/20 shadow-xl space-y-3 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-black uppercase tracking-wider text-white">
            Interpreted Request & Requirements
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditedIntent(intent);
            setIsEditing(!isEditing);
          }}
          className="text-xs font-semibold text-yevia-gray-300 hover:text-white flex items-center space-x-1 transition-colors px-2 py-1 rounded-lg hover:bg-white/10"
        >
          <Edit2 className="w-3.5 h-3.5" />
          <span>{isEditing ? 'Cancel Edit' : 'Edit Requirements'}</span>
        </button>
      </div>

      {/* Readonly Chip Bar View */}
      {!isEditing ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          {/* 1. Service / Category */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
            <div className="flex items-center space-x-1.5 text-[10px] text-yevia-gray-400 font-semibold uppercase">
              <Tag className="w-3 h-3 text-yevia-sky" />
              <span>Looking For</span>
            </div>
            <div className="text-xs font-bold text-white truncate">
              {intent.service || intent.categoryLabel || 'All Services'}
            </div>
          </div>

          {/* 2. Location */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
            <div className="flex items-center space-x-1.5 text-[10px] text-yevia-gray-400 font-semibold uppercase">
              <MapPin className="w-3 h-3 text-emerald-400" />
              <span>Location</span>
            </div>
            <div className="text-xs font-bold text-white truncate">
              {intent.locationText}
            </div>
          </div>

          {/* 3. Price Preference */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
            <div className="flex items-center space-x-1.5 text-[10px] text-yevia-gray-400 font-semibold uppercase">
              <DollarSign className="w-3 h-3 text-yevia-gold" />
              <span>Budget / Price</span>
            </div>
            <div className="text-xs font-bold text-white truncate">
              {intent.maxBudget
                ? `Under ₹${intent.maxBudget.toLocaleString('en-IN')}`
                : intent.pricePreference === 'cheap'
                ? 'Value-Focused (Lowest Rates)'
                : intent.pricePreference === 'premium'
                ? 'Premium Top-Tier'
                : 'All Price Ranges'}
            </div>
          </div>

          {/* 4. Timing / Date */}
          <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 space-y-0.5">
            <div className="flex items-center space-x-1.5 text-[10px] text-yevia-gray-400 font-semibold uppercase">
              <Calendar className="w-3 h-3 text-violet-400" />
              <span>Timing</span>
            </div>
            <div className="text-xs font-bold text-white truncate capitalize">
              {intent.datePreference.replace('_', ' ')}
            </div>
          </div>
        </div>
      ) : (
        /* Interactive Editing Form */
        <div className="space-y-4 pt-2 border-t border-white/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Category selection */}
            <div className="space-y-1">
              <label className="text-[11px] text-yevia-gray-400 font-semibold">Category</label>
              <select
                value={editedIntent.category || 'all'}
                onChange={(e) =>
                  setEditedIntent({
                    ...editedIntent,
                    category: e.target.value === 'all' ? undefined : (e.target.value as CategorySlug),
                    categoryLabel: e.target.value.toUpperCase(),
                  })
                }
                className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Preference */}
            <div className="space-y-1">
              <label className="text-[11px] text-yevia-gray-400 font-semibold">Price Preference</label>
              <select
                value={editedIntent.pricePreference}
                onChange={(e) =>
                  setEditedIntent({
                    ...editedIntent,
                    pricePreference: e.target.value as any,
                  })
                }
                className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="any">Any Price</option>
                <option value="cheap">Value-focused (Lowest)</option>
                <option value="balanced">Balanced Quality/Cost</option>
                <option value="premium">Premium Pro</option>
              </select>
            </div>

            {/* Timing / Arrival */}
            <div className="space-y-1">
              <label className="text-[11px] text-yevia-gray-400 font-semibold">Timing / Date</label>
              <select
                value={editedIntent.datePreference}
                onChange={(e) =>
                  setEditedIntent({
                    ...editedIntent,
                    datePreference: e.target.value as any,
                  })
                }
                className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="today">Today / Urgent</option>
                <option value="tomorrow">Tomorrow</option>
                <option value="this_week">This Week</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>

            {/* Max Budget */}
            <div className="space-y-1">
              <label className="text-[11px] text-yevia-gray-400 font-semibold">Max Budget (₹)</label>
              <input
                type="number"
                value={editedIntent.maxBudget || ''}
                onChange={(e) =>
                  setEditedIntent({
                    ...editedIntent,
                    maxBudget: e.target.value ? parseFloat(e.target.value) : undefined,
                  })
                }
                placeholder="e.g. 50000"
                className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="px-3 py-1.5 rounded-xl bg-white/5 text-xs text-yevia-gray-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-1.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 flex items-center space-x-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Requirements</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
