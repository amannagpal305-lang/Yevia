'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/lib/context/AppContext';
import { CatalogService } from '@/lib/catalog/service';
import { SubscriptionService, UserSubscriptionState } from '@/services/subscription.service';
import { CancelMembershipModal } from '@/components/subscription/CancelMembershipModal';
import { DeleteAccountModal } from './DeleteAccountModal';
import {
  X,
  User,
  Heart,
  Clock,
  Settings,
  Sparkles,
  Wallet,
  ShieldCheck,
  LogOut,
  Trash2,
  ArrowRight,
  Shield,
  Zap,
  AlertTriangle,
} from 'lucide-react';
import { GlassBadge } from './GlassBadge';
import { GlassButton } from './GlassButton';
import Link from 'next/link';

export const AccountModal: React.FC = () => {
  const {
    isAccountModalOpen,
    setIsAccountModalOpen,
    savedItemIds,
    toggleSaveItem,
    recentSearches,
    removeRecentSearch,
    clearAllRecentSearches,
    formatPrice,
    setDetailModalItem,
    showToast,
    currentUser,
    logoutUser,
    walletBalance,
    coins,
  } = useApp();

  const isGoogleUser = currentUser?.email?.includes('google') || currentUser?.id?.includes('google') || !currentUser?.email?.includes('@');
  const displayName = currentUser?.name || 'YEVIA Member';

  const [activeTab, setActiveTab] = useState<'profile' | 'membership' | 'saved' | 'searches'>('profile');
  const [userName, setUserName] = useState(displayName);
  const [userEmail, setUserEmail] = useState(currentUser?.email || '');
  const [subscription, setSubscription] = useState<UserSubscriptionState>(SubscriptionService.getSubscription());
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (isAccountModalOpen) {
      setSubscription(SubscriptionService.getSubscription());
      if (currentUser?.name) setUserName(currentUser.name);
      if (currentUser?.email) setUserEmail(currentUser.email);
    }
  }, [isAccountModalOpen, currentUser]);

  if (!isAccountModalOpen) return null;

  const savedItems = savedItemIds
    .map((id) => CatalogService.getItemById(id))
    .filter(Boolean) as ReturnType<typeof CatalogService.getItemById>[];

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg animate-in fade-in duration-200">
        <div
          className="w-full max-w-3xl max-h-[90vh] liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl flex flex-col justify-between overflow-hidden animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-white text-black font-black flex items-center justify-center text-lg">
                {currentUser?.avatarInitial || userName[0]}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-bold text-base text-white">{currentUser?.name || userName}</h3>
                  <GlassBadge variant={subscription.tier === 'PRO' ? 'premium' : subscription.tier === 'PLUS' ? 'sky' : 'default'}>
                    YEVIA {subscription.tier}
                  </GlassBadge>
                </div>
                <p className="text-xs text-yevia-gray-400">{currentUser?.email || userEmail}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAccountModalOpen(false)}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div className="flex space-x-2 pt-4 border-b border-white/10 shrink-0 overflow-x-auto pb-2">
            {[
              { id: 'profile', label: 'Profile & Wallet', icon: User },
              { id: 'membership', label: `Membership (${subscription.tier})`, icon: Shield },
              { id: 'saved', label: `Saved Items (${savedItemIds.length})`, icon: Heart },
              { id: 'searches', label: 'Recent Searches', icon: Clock },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${isSelected
                      ? 'bg-white text-black shadow-md'
                      : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 hover:text-white'
                    }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Body */}
          <div className="py-6 overflow-y-auto flex-1 pr-2 space-y-6">
            {/* 1. Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                {/* Wallet Balances Card */}
                <div className="p-5 rounded-2xl bg-gradient-to-r from-white/10 via-white/5 to-transparent border border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs text-yevia-gray-400">
                      <Wallet className="w-4 h-4 text-yevia-gold" />
                      <span>YEVIA Unified Cash Balance</span>
                    </div>
                    <div className="text-3xl font-black text-white">₹{walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</div>
                    <p className="text-[11px] text-emerald-400">AutoPay Enabled • 1-Click Checkout</p>
                  </div>

                  <div className="space-y-1 sm:border-l sm:border-white/10 sm:pl-4">
                    <div className="flex items-center space-x-2 text-xs text-yevia-gold">
                      <Sparkles className="w-4 h-4" />
                      <span>YEVIA Reward Coins</span>
                    </div>
                    <div className="text-3xl font-black text-yevia-gold">{coins.toLocaleString('en-IN')}</div>
                    <p className="text-[11px] text-yevia-gray-400">Eligible for ₹{(Math.floor(coins / 50) * 10).toLocaleString('en-IN')} instant discounts</p>
                  </div>
                </div>

                {/* Account Details Form */}
                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Account Credentials</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs text-yevia-gray-400">Full Name</label>
                      <input
                        type="text"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white/30"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs text-yevia-gray-400">Account Authorization</label>
                      {isGoogleUser ? (
                        <div className="w-full bg-white/5 border border-emerald-500/30 rounded-xl px-3 py-2 text-xs text-emerald-300 flex items-center justify-between">
                          <span className="font-semibold">Google Verified ID</span>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                            Linked
                          </span>
                        </div>
                      ) : (
                        <input
                          type="email"
                          value={userEmail}
                          onChange={(e) => setUserEmail(e.target.value)}
                          placeholder="Your email address"
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-white/30"
                        />
                      )}
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="pt-4 border-t border-red-500/20">
                    <div className="p-4 rounded-2xl bg-red-950/30 border border-red-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-xs font-bold text-red-400">
                          <AlertTriangle className="w-4 h-4" />
                          <span>Danger Zone</span>
                        </div>
                        <p className="text-[11px] text-zinc-400 max-w-sm">
                          Permanently delete your Firebase authentication credentials, wallet balances, and database profile.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsDeleteModalOpen(true)}
                        className="px-3.5 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 hover:text-red-200 text-xs font-bold transition-all flex items-center space-x-1.5 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete Account</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Membership Tab */}
            {activeTab === 'membership' && (
              <div className="space-y-6">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/15 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-yevia-gray-400 uppercase tracking-wider">
                        Current Active Plan
                      </span>
                      <h4 className="text-2xl font-black text-white">YEVIA {subscription.tier}</h4>
                    </div>

                    <GlassBadge variant={subscription.status === 'ACTIVE' ? 'emerald' : 'default'}>
                      {subscription.status}
                    </GlassBadge>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-2 border-t border-white/10">
                    <div>
                      <span className="text-yevia-gray-400 block text-[10px]">Billing Cycle:</span>
                      <strong className="text-white capitalize">{subscription.billingCycle}</strong>
                    </div>
                    <div>
                      <span className="text-yevia-gray-400 block text-[10px]">Next Renewal Date:</span>
                      <strong className="text-white">{subscription.nextRenewalDate}</strong>
                    </div>
                    <div>
                      <span className="text-yevia-gray-400 block text-[10px]">Payment Method:</span>
                      <strong className="text-white">{subscription.paymentMethod.type}</strong>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap gap-2 border-t border-white/10">
                    <Link
                      href="/subscription"
                      onClick={() => setIsAccountModalOpen(false)}
                      className="px-4 py-2 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center space-x-1.5 shadow"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{subscription.tier === 'FREE' ? 'Upgrade to Plus / Pro' : 'Change Plan'}</span>
                    </Link>

                    {subscription.tier !== 'FREE' && subscription.status === 'ACTIVE' && (
                      <button
                        type="button"
                        onClick={() => setIsCancelModalOpen(true)}
                        className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-rose-500/10 text-rose-400 text-xs font-semibold border border-transparent hover:border-rose-500/30 transition-all"
                      >
                        Cancel Membership
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 3. Saved Items Tab */}
            {activeTab === 'saved' && (
              <div className="space-y-4">
                {savedItems.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <Heart className="w-10 h-10 text-yevia-gray-600 mx-auto" />
                    <div className="text-sm font-bold text-white">No saved items yet</div>
                    <p className="text-xs text-yevia-gray-400 max-w-xs mx-auto">
                      Click the heart icon on any product or service card to save it for quick access.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {savedItems.map((item) => (
                      <div
                        key={item?.id}
                        className="p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center space-x-3 group"
                      >
                        <img
                          src={item?.images[0]}
                          alt={item?.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">
                            {item?.categoryName}
                          </div>
                          <h5
                            onClick={() => {
                              setIsAccountModalOpen(false);
                              setDetailModalItem(item);
                            }}
                            className="font-bold text-xs text-white truncate hover:text-yevia-sky cursor-pointer"
                          >
                            {item?.name}
                          </h5>
                          <div className="text-xs font-black text-white mt-1">
                            {item && formatPrice(item.price)}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => item && toggleSaveItem(item.id)}
                          className="p-2 text-yevia-gray-400 hover:text-rose-400 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 4. Recent Searches Tab */}
            {activeTab === 'searches' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-yevia-gray-400">Stored on your local device</span>
                  {recentSearches.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAllRecentSearches}
                      className="text-xs text-rose-400 hover:underline font-semibold"
                    >
                      Clear All Searches
                    </button>
                  )}
                </div>

                {recentSearches.length === 0 ? (
                  <div className="text-center py-12 text-xs text-yevia-gray-400">
                    No recent searches in history.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {recentSearches.map((term) => (
                      <div
                        key={term}
                        className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                      >
                        <div className="flex items-center space-x-2">
                          <Clock className="w-3.5 h-3.5 text-yevia-gray-400" />
                          <span className="font-medium">{term}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeRecentSearch(term)}
                          className="p-1 text-yevia-gray-400 hover:text-rose-400 transition-colors"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={logoutUser}
                className="flex items-center space-x-1.5 text-xs text-rose-400 hover:text-rose-300 transition-colors font-semibold"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>

              <a
                href="/login"
                onClick={() => setIsAccountModalOpen(false)}
                className="text-xs text-yevia-sky hover:underline font-semibold"
              >
                Switch Account →
              </a>
            </div>

            <GlassButton variant="primary" size="sm" onClick={() => setIsAccountModalOpen(false)}>
              Done
            </GlassButton>
          </div>
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <CancelMembershipModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onCancelled={() => setSubscription(SubscriptionService.getSubscription())}
      />

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
      />
    </>
  );
};
