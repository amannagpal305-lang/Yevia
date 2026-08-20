'use client';

import React, { useState } from 'react';
import { ReportService } from '@/services/report.service';
import { InformationReport } from '@/lib/models';
import { X, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { GlassButton } from '../ui/GlassButton';
import { useApp } from '@/lib/context/AppContext';

interface ReportInfoModalProps {
  itemId: string;
  itemName: string;
  providerId: string;
  isOpen: boolean;
  onClose: () => void;
}

export const ReportInfoModal: React.FC<ReportInfoModalProps> = ({
  itemId,
  itemName,
  providerId,
  isOpen,
  onClose,
}) => {
  const { showToast } = useApp();
  const [issueType, setIssueType] = useState<InformationReport['issueType']>('INCORRECT_PRICE');
  const [description, setDescription] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ReportService.submitReport(itemId, itemName, providerId, issueType, description, contactEmail);
    setIsSubmitted(true);
    showToast('Report submitted for editorial review. Thank you!', 'success');
    setTimeout(() => {
      setIsSubmitted(false);
      setDescription('');
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-md liquid-glass rounded-3xl p-6 border border-white/20 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {isSubmitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Report Received</h3>
            <p className="text-xs text-yevia-gray-300">
              Our trust & verification team reviews all community flags within 2 hours.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-white">Report Incorrect Information</h3>
                  <p className="text-[10px] text-yevia-gray-400 truncate max-w-[200px]">{itemName}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-7 h-7 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-[11px] text-yevia-gray-300 font-semibold">Type of Issue</label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value as any)}
                  className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="INCORRECT_PRICE">Incorrect Price / Hidden Charges</option>
                  <option value="WRONG_LOCATION">Wrong Distance / Unserviceable Location</option>
                  <option value="UNAVAILABLE_SERVICE">Provider Unavailable / Slot Inaccurate</option>
                  <option value="MISLEADING_INFO">Misleading Feature or Description</option>
                  <option value="OTHER">Other Issue</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-yevia-gray-300 font-semibold">Details & Clarification</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the discrepancy so our verification team can fix it..."
                  className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-yevia-gray-300 font-semibold">Your Contact Email (Optional)</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="For follow-up credit rewards"
                  className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-3 py-2 rounded-xl bg-white/5 text-xs text-yevia-gray-300 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200"
                >
                  Submit Report
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
