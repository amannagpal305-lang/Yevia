'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, UserCheck, AlertCircle } from 'lucide-react';
import { useApp } from '@/lib/context/AppContext';

interface TransferModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TransferModal: React.FC<TransferModalProps> = ({ isOpen, onClose }) => {
  const { transferWallet, walletBalance } = useApp();
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const numAmount = parseFloat(amount) || 0;

  const handleTransfer = async () => {
    setErrorMsg(null);
    if (!recipient.trim()) {
      setErrorMsg('Please enter a recipient UPI ID or Phone number.');
      return;
    }
    if (numAmount <= 0) {
      setErrorMsg('Please enter a valid transfer amount.');
      return;
    }
    if (numAmount > walletBalance) {
      setErrorMsg(`Insufficient balance. Available: ₹${walletBalance.toLocaleString('en-IN')}`);
      return;
    }

    setIsProcessing(true);
    const res = await transferWallet(numAmount, recipient.trim(), note.trim());
    setIsProcessing(false);

    if (res.success) {
      onClose();
    } else {
      setErrorMsg('Transfer failed.');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-md liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-5 overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <ArrowUpRight className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-white">Transfer Funds</h3>
                <p className="text-xs text-yevia-gray-400">Send money via UPI or YEVIA Wallet</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Current Balance Pill */}
          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
            <span className="text-xs text-yevia-gray-400">Available Wallet Balance:</span>
            <span className="font-extrabold text-white text-sm">₹{walletBalance.toLocaleString('en-IN')}</span>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Recipient Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-yevia-gray-300">Recipient UPI ID / Mobile Number</label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="e.g. 9876543210 or user@upi"
              className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
            />
          </div>

          {/* Amount Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-yevia-gray-300">Transfer Amount (₹)</label>
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white font-bold text-sm">₹</span>
              <input
                type="number"
                min="1"
                max={walletBalance}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 500"
                className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl pl-9 pr-4 py-2.5 text-sm font-bold text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
              />
            </div>
          </div>

          {/* Note Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-yevia-gray-300">Payment Note (Optional)</label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Dinner share / Service fee"
              className="w-full bg-white/5 border border-white/15 focus:border-white/40 rounded-xl px-3.5 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none transition-all"
            />
          </div>

          {/* Action Button */}
          <button
            type="button"
            disabled={isProcessing || numAmount <= 0}
            onClick={handleTransfer}
            className="w-full py-3.5 rounded-2xl bg-white text-black font-black text-sm hover:bg-zinc-200 transition-all shadow-xl active:scale-95 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {isProcessing ? (
              <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <span>Send ₹{numAmount > 0 ? numAmount.toLocaleString('en-IN') : '0'} Instantly</span>
            )}
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
