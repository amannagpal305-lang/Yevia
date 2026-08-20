'use client';

import React from 'react';
import { X, AlertCircle, ShieldAlert } from 'lucide-react';
import { SubscriptionService } from '@/services/subscription.service';
import { useApp } from '@/lib/context/AppContext';

interface CancelMembershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancelled: () => void;
}

export const CancelMembershipModal: React.FC<CancelMembershipModalProps> = ({
  isOpen,
  onClose,
  onCancelled,
}) => {
  const { showToast } = useApp();

  if (!isOpen) return null;

  const handleConfirmCancel = () => {
    SubscriptionService.cancelSubscription();
    showToast('Membership cancelled. You will retain access until end of period.', 'info');
    onCancelled();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="w-full max-w-md liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Leaving YEVIA Plus?</h3>
              <p className="text-[10px] text-yevia-gray-400">Subscription Cancellation</p>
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

        <div className="space-y-3 text-xs text-yevia-gray-300">
          <p>
            If you cancel now, your plan will remain active until the end of your current billing cycle. Afterward, your account will revert to the <strong>YEVIA Free</strong> tier.
          </p>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1.5 text-[11px]">
            <div className="font-bold text-white uppercase tracking-wider">You will lose:</div>
            <ul className="space-y-1 text-yevia-gray-300">
              <li>• Unlimited searches and comparisons</li>
              <li>• AI recommendation reasoning & smart alternatives</li>
              <li>• Multi-store price intelligence radar</li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-2 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200"
          >
            Keep Membership
          </button>
          <button
            type="button"
            onClick={handleConfirmCancel}
            className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-rose-400 hover:text-rose-300 font-semibold"
          >
            Continue Cancellation
          </button>
        </div>
      </div>
    </div>
  );
};
