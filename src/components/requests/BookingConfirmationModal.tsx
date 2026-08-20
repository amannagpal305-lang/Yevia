'use client';

import React, { useState } from 'react';
import { CatalogItem } from '@/lib/catalog/types';
import { useApp } from '@/lib/context/AppContext';
import { RequestService } from '@/services/request.service';
import { NotificationService } from '@/services/notification.service';
import { PricingService } from '@/services/pricing.service';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  Coins,
  CheckCircle2,
  ArrowRight,
  Info,
  Sparkles,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { GlassButton } from '../ui/GlassButton';
import { PriceBreakdownModal } from '../pricing/PriceBreakdownModal';

interface BookingConfirmationModalProps {
  item: CatalogItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (requestId: string) => void;
}

export const BookingConfirmationModal: React.FC<BookingConfirmationModalProps> = ({
  item,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const router = useRouter();
  const { currentLocation, showToast, formatPrice } = useApp();

  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM - 12:00 PM');
  const [addressLine, setAddressLine] = useState('#402 Palm View, 12th Main Road');
  const [notes, setNotes] = useState('');
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedRequestId, setConfirmedRequestId] = useState<string | null>(null);

  if (!isOpen || !item) return null;

  const priceBreakdown = PricingService.calculateBreakdown(item.price, item.currency, item.priceUnit);

  const handleConfirm = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const created = RequestService.createRequest(
        item,
        selectedDate,
        selectedTimeSlot,
        `${currentLocation.name} (${addressLine})`,
        notes
      );

      // Trigger notification
      NotificationService.addNotification(
        `${item.type === 'service' ? 'Booking' : 'Order'} Confirmed (${created.id})`,
        `Your request for "${item.name}" with ${item.provider.name} is scheduled for ${selectedDate}, ${selectedTimeSlot}.`,
        'BOOKING',
        '/requests',
        created.id
      );

      setIsSubmitting(false);
      setConfirmedRequestId(created.id);
      showToast(`Request ${created.id} confirmed!`, 'success');
    }, 600);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-lg animate-in fade-in duration-200">
        <div
          className="w-full max-w-2xl max-h-[92vh] liquid-glass rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl flex flex-col justify-between overflow-hidden animate-in zoom-in-95 duration-200 relative"
          onClick={(e) => e.stopPropagation()}
        >
          {confirmedRequestId ? (
            /* Confirmed Celebration Screen */
            <div className="text-center py-10 space-y-5 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-black uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                  Request ID: {confirmedRequestId}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white pt-2">
                  {item.type === 'service' ? 'Service Scheduled & Confirmed!' : 'Order Placed & Confirmed!'}
                </h3>
                <p className="text-xs sm:text-sm text-yevia-gray-300 max-w-md mx-auto">
                  {item.provider.name} has reserved your slot for {selectedDate} ({selectedTimeSlot}).
                </p>
              </div>

              {/* Summary pill */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/15 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-yevia-gray-400">Destination / Address:</span>
                  <span className="font-semibold text-white truncate max-w-[200px]">{addressLine}, {currentLocation.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-yevia-gray-400">Total Payable:</span>
                  <span className="font-bold text-white text-sm">
                    {PricingService.formatPriceString(priceBreakdown.estimatedTotal, item.currency)}
                  </span>
                </div>
                <div className="flex justify-between text-yevia-gold font-semibold pt-1 border-t border-white/10">
                  <span>YEVIA Rewards Earned:</span>
                  <span>+{priceBreakdown.coinsReward} Coins</span>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <GlassButton
                  variant="primary"
                  size="md"
                  onClick={() => {
                    onSuccess(confirmedRequestId);
                    onClose();
                  }}
                >
                  <span>Track in My Requests</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>

                <GlassButton
                  variant="secondary"
                  size="md"
                  onClick={onClose}
                >
                  Back to Search
                </GlassButton>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10 shrink-0">
                <div>
                  <h3 className="text-lg font-black text-white">
                    {item.type === 'service' ? 'Confirm Service Booking' : 'Confirm Product Order'}
                  </h3>
                  <p className="text-xs text-yevia-gray-400">No advance payment required. Pay upon completion.</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-yevia-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Content Body */}
              <div className="overflow-y-auto py-5 pr-1 flex-1 space-y-5">
                {/* Item Summary Card */}
                <div className="p-4 rounded-2xl bg-white/5 border border-white/15 flex items-center space-x-3.5">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover border border-white/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-1.5 text-xs text-yevia-gray-400">
                      <span>{item.provider.name}</span>
                      {item.provider.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                    </div>
                    <h4 className="font-bold text-sm text-white truncate">{item.name}</h4>
                    <div className="text-xs font-black text-white mt-0.5">
                      {formatPrice(item.price)}
                    </div>
                  </div>
                </div>

                {/* Scheduling Date Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-yevia-sky" />
                    <span>Select Date</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Today', 'Tomorrow', 'This Weekend'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDate(d)}
                        className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all ${selectedDate === d
                            ? 'bg-white text-black font-extrabold shadow'
                            : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                          }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slot Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Preferred Time Slot</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {['09:00 AM - 11:00 AM', '11:00 AM - 01:00 PM', '02:00 PM - 04:00 PM', '04:00 PM - 06:00 PM', '06:00 PM - 08:00 PM', 'Immediate Dispatch'].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedTimeSlot(slot)}
                        className={`p-2.5 rounded-xl text-xs font-semibold text-center transition-all ${selectedTimeSlot === slot
                            ? 'bg-white text-black font-extrabold shadow'
                            : 'bg-white/5 hover:bg-white/10 text-yevia-gray-300 border border-white/10'
                          }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery / Address Input */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white uppercase tracking-wider flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    <span>Service Address / Doorstep Location</span>
                  </label>
                  <input
                    type="text"
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    placeholder="Apartment number, street name, landmarks..."
                    className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-yevia-gray-500 focus:outline-none focus:border-white/40"
                  />
                  <div className="text-[11px] text-yevia-gray-400 flex items-center space-x-1">
                    <span>Area: {currentLocation.name}</span>
                  </div>
                </div>

                {/* Notes Input */}
                <div className="space-y-1.5">
                  <label className="text-xs text-yevia-gray-400 font-semibold">
                    Special Instructions / Notes (Optional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Call upon arrival, bring tall ladder..."
                    className="w-full bg-zinc-900 border border-white/20 rounded-xl px-3.5 py-2 text-xs text-white placeholder-yevia-gray-500 focus:outline-none"
                  />
                </div>

                {/* Price Breakdown Preview Bar */}
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-between text-xs">
                  <div>
                    <div className="text-yevia-gray-400">Estimated Total (Taxes & Fees Included)</div>
                    <div className="text-xl font-black text-white">
                      {PricingService.formatPriceString(priceBreakdown.estimatedTotal, item.currency)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsBreakdownOpen(true)}
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold flex items-center space-x-1 border border-white/15"
                  >
                    <Info className="w-3.5 h-3.5 text-yevia-sky" />
                    <span>Price Details</span>
                  </button>
                </div>
              </div>

              {/* Sticky Action Footer */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between shrink-0">
                <div className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Guaranteed Satisfaction</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      router.push(`/checkout?itemId=${item.id}`);
                    }}
                    className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-white font-bold transition-all active:scale-95"
                  >
                    Custom Address & Wallet →
                  </button>

                  <button
                    type="button"
                    onClick={handleConfirm}
                    disabled={isSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-white text-black font-extrabold text-xs hover:bg-zinc-200 transition-all flex items-center space-x-1.5 shadow-xl active:scale-95 disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Confirming...' : '1-Click Confirm'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Transparent Price Breakdown Modal */}
      <PriceBreakdownModal
        breakdown={priceBreakdown}
        itemName={item.name}
        isOpen={isBreakdownOpen}
        onClose={() => setIsBreakdownOpen(false)}
      />
    </>
  );
};
