'use client';

import React, { useState } from 'react';
import { COMPARISON_TABLE } from '@/lib/subscription/plans';
import { Check, X, ChevronDown, ChevronUp } from 'lucide-react';

export const PlanComparisonTable: React.FC = () => {
  const [openMobileCategory, setOpenMobileCategory] = useState<string>(COMPARISON_TABLE[0].category);

  const renderCell = (val: boolean | string) => {
    if (typeof val === 'string') {
      return <span className="font-semibold text-white">{val}</span>;
    }
    if (val === true) {
      return <Check className="w-4 h-4 text-emerald-400 mx-auto" />;
    }
    return <X className="w-4 h-4 text-yevia-gray-600 mx-auto" />;
  };

  return (
    <div className="space-y-6" id="compare-plans">
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-black text-white">Compare All Features</h2>
        <p className="text-xs text-yevia-gray-400 max-w-lg mx-auto">
          Comprehensive breakdown of search limits, AI intelligence, and VIP support across all tiers.
        </p>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block liquid-glass rounded-3xl p-6 sm:p-8 border border-white/15 overflow-x-auto shadow-2xl">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/15 pb-4">
              <th className="pb-4 text-sm font-bold text-white w-2/5">Platform Capabilities</th>
              <th className="pb-4 text-center font-bold text-yevia-gray-300 w-1/5">Free</th>
              <th className="pb-4 text-center font-black text-white w-1/5 bg-white/5 rounded-t-xl">
                Plus (₹199/mo)
              </th>
              <th className="pb-4 text-center font-black text-yevia-gold w-1/5">Pro (₹499/mo)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {COMPARISON_TABLE.map((cat, idx) => (
              <React.Fragment key={idx}>
                {/* Category Header Row */}
                <tr className="bg-white/5">
                  <td colSpan={4} className="py-3 px-3 font-bold text-xs text-yevia-gray-300 uppercase tracking-wider">
                    {cat.category}
                  </td>
                </tr>

                {/* Feature Rows */}
                {cat.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-3 text-yevia-gray-200 font-medium">{row.feature}</td>
                    <td className="py-3 px-3 text-center">{renderCell(row.free)}</td>
                    <td className="py-3 px-3 text-center bg-white/5 font-semibold">{renderCell(row.plus)}</td>
                    <td className="py-3 px-3 text-center">{renderCell(row.pro)}</td>
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Accordion View */}
      <div className="md:hidden space-y-3">
        {COMPARISON_TABLE.map((cat, idx) => {
          const isOpen = openMobileCategory === cat.category;
          return (
            <div key={idx} className="liquid-glass rounded-2xl border border-white/15 overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenMobileCategory(isOpen ? '' : cat.category)}
                className="w-full p-4 flex items-center justify-between text-left font-bold text-xs text-white"
              >
                <span>{cat.category}</span>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-yevia-gray-400" />}
              </button>

              {isOpen && (
                <div className="p-4 pt-0 space-y-4 border-t border-white/10 text-xs">
                  {cat.rows.map((row, rIdx) => (
                    <div key={rIdx} className="space-y-1.5 pb-3 border-b border-white/5 last:border-0 last:pb-0">
                      <div className="font-semibold text-white">{row.feature}</div>
                      <div className="grid grid-cols-3 gap-2 text-[11px] text-center pt-1">
                        <div className="p-2 rounded bg-white/5">
                          <span className="text-[9px] text-yevia-gray-500 block">Free</span>
                          {renderCell(row.free)}
                        </div>
                        <div className="p-2 rounded bg-white/10 border border-white/20">
                          <span className="text-[9px] text-yevia-gray-400 block font-bold">Plus</span>
                          {renderCell(row.plus)}
                        </div>
                        <div className="p-2 rounded bg-amber-500/10 border border-amber-500/20">
                          <span className="text-[9px] text-yevia-gold block font-bold">Pro</span>
                          {renderCell(row.pro)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
