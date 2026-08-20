'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Trash2, X, ShieldAlert, Loader2 } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeleteAccountModal: React.FC<DeleteAccountModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { deleteAccount, currentUser } = useApp();
  const [confirmText, setConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const isConfirmed = confirmText.trim().toUpperCase() === 'DELETE';

  const handleDelete = async () => {
    if (!isConfirmed) return;
    setIsDeleting(true);
    setErrorMsg(null);

    const result = await deleteAccount();
    if (!result.success) {
      setIsDeleting(false);
      setErrorMsg(result.error || 'Failed to delete account. Please try again.');
    } else {
      setIsDeleting(false);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-lg liquid-glass rounded-3xl p-6 sm:p-8 border border-red-500/30 shadow-[0_25px_70px_rgba(239,68,68,0.25)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Crimson Glow Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent" />

          {/* Header */}
          <div className="flex items-start justify-between pb-4 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-lg text-white">Delete Firebase Account</h3>
                <p className="text-xs text-red-300/80 font-medium">Permanent & Irreversible Action</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors disabled:opacity-50"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Warning Content */}
          <div className="py-5 space-y-4">
            <div className="p-4 rounded-2xl bg-red-950/40 border border-red-500/20 text-xs text-red-200 space-y-2">
              <div className="flex items-center space-x-2 font-bold text-red-400">
                <ShieldAlert className="w-4 h-4" />
                <span>The following items will be permanently erased:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-[11px] text-zinc-300 pl-1">
                <li>Your <strong>Firebase Authentication profile</strong> & access credentials</li>
                <li>All linked database records for <strong>{currentUser?.email || 'this account'}</strong></li>
                <li>Wallet balances, reward coins, and payment records</li>
                <li>Active membership subscriptions and booking history</li>
                <li>Saved items, preferences, and customized shortcuts</li>
              </ul>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs font-semibold">
                {errorMsg}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs text-zinc-400 block font-medium">
                To confirm deletion, please type <span className="font-bold text-red-400">DELETE</span> below:
              </label>
              <input
                type="text"
                placeholder="Type DELETE"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                disabled={isDeleting}
                className="w-full bg-black/40 border border-white/15 focus:border-red-500 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-600 focus:outline-none transition-colors"
              />
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 hover:text-white transition-all disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={!isConfirmed || isDeleting}
              className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 disabled:bg-red-900/40 disabled:text-zinc-500 text-white text-xs font-bold transition-all flex items-center space-x-2 shadow-[0_0_20px_rgba(239,68,68,0.4)] disabled:shadow-none"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Deleting Account...</span>
                </>
              ) : (
                <>
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Permanently Delete Account</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
