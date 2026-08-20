'use client';

import React, { useState, useEffect } from 'react';
import { RequestService } from '@/services/request.service';
import { ServiceBookingRequest, RequestStatus } from '@/lib/models';
import { useApp } from '@/lib/context/AppContext';
import {
  Clock,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Calendar,
  ShieldCheck,
  XCircle,
  RefreshCw,
  ArrowRight,
  Phone,
  FileText,
  DollarSign,
} from 'lucide-react';
import { GlassBadge } from '../ui/GlassBadge';
import { GlassButton } from '../ui/GlassButton';

export const RequestTrackingView: React.FC = () => {
  const { showToast } = useApp();
  const [requests, setRequests] = useState<ServiceBookingRequest[]>([]);
  const [selectedStatusTab, setSelectedStatusTab] = useState<'ALL' | RequestStatus>('ALL');
  const [activeRequestDetail, setActiveRequestDetail] = useState<ServiceBookingRequest | null>(null);

  const loadRequests = () => {
    const all = RequestService.getRequests();
    setRequests(all);
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleCancel = (requestId: string) => {
    if (confirm('Are you sure you want to cancel this request? Zero cancellation fee applies.')) {
      RequestService.cancelRequest(requestId);
      loadRequests();
      showToast(`Request ${requestId} has been cancelled`, 'info');
      if (activeRequestDetail?.id === requestId) {
        setActiveRequestDetail(null);
      }
    }
  };

  const filteredRequests = requests.filter((r) => {
    if (selectedStatusTab === 'ALL') return true;
    return r.status === selectedStatusTab;
  });

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case 'IN_PROGRESS':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-yevia-sky/20 text-yevia-sky border border-yevia-sky/30">In Progress</span>;
      case 'CONFIRMED':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Confirmed</span>;
      case 'COMPLETED':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-white/15 text-white border border-white/20">Completed</span>;
      case 'CANCELLED':
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-rose-500/20 text-rose-300 border border-rose-500/30">Cancelled</span>;
      default:
        return <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/30">Pending Match</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">My Requests & Orders</h1>
          <p className="text-xs text-yevia-gray-400">
            Real-time status tracking, verified provider dispatches, and service receipts
          </p>
        </div>

        <button
          type="button"
          onClick={loadRequests}
          className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-white flex items-center space-x-1.5 border border-white/10 transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex space-x-2 border-b border-white/10 pb-2 overflow-x-auto">
        {[
          { id: 'ALL', label: `All (${requests.length})` },
          { id: 'IN_PROGRESS', label: `In Progress (${requests.filter((r) => r.status === 'IN_PROGRESS').length})` },
          { id: 'CONFIRMED', label: `Confirmed (${requests.filter((r) => r.status === 'CONFIRMED').length})` },
          { id: 'COMPLETED', label: `Completed (${requests.filter((r) => r.status === 'COMPLETED').length})` },
          { id: 'CANCELLED', label: `Cancelled (${requests.filter((r) => r.status === 'CANCELLED').length})` },
        ].map((tab) => {
          const isSelected = selectedStatusTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedStatusTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-yevia-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="liquid-glass rounded-3xl p-12 text-center space-y-4 border border-white/10">
          <FileText className="w-12 h-12 text-yevia-gray-600 mx-auto" />
          <div className="text-base font-bold text-white">No requests in this category</div>
          <p className="text-xs text-yevia-gray-400 max-w-sm mx-auto">
            Book any service or order items to track provider dispatch in real-time.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredRequests.map((req) => (
            <div
              key={req.id}
              className="liquid-glass-card rounded-3xl p-5 sm:p-6 border border-white/15 space-y-5 flex flex-col justify-between"
            >
              {/* Header & Status */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-wider text-white font-mono bg-white/10 px-2.5 py-1 rounded-lg">
                    {req.id}
                  </span>
                  {getStatusBadge(req.status)}
                </div>

                <div>
                  <h3 className="font-bold text-base text-white">{req.itemName}</h3>
                  <div className="flex items-center space-x-2 text-xs text-yevia-gray-400 mt-1">
                    <span>Provider: <strong className="text-white font-semibold">{req.provider.name}</strong></span>
                    {req.provider.isVerified && <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                </div>

                {/* Details pill row */}
                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center space-x-2">
                    <Calendar className="w-3.5 h-3.5 text-yevia-sky" />
                    <span className="text-white truncate">{req.scheduledDate}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center space-x-2">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-white truncate">{req.scheduledTimeSlot}</span>
                  </div>
                </div>

                {/* Clean Status Timeline (Request Created -> Provider Found -> Confirmed -> Completed) */}
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <div className="text-[11px] font-bold text-yevia-gray-400 uppercase tracking-wider">
                    Progress Timeline
                  </div>
                  <div className="relative pl-5 space-y-3 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/20">
                    {req.timeline.map((evt, idx) => (
                      <div key={idx} className="relative text-xs">
                        <div
                          className={`absolute -left-5 top-0.5 w-3 h-3 rounded-full border-2 ${
                            evt.isDone
                              ? 'bg-emerald-400 border-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                              : 'bg-zinc-800 border-white/30'
                          }`}
                        />
                        <div className="flex justify-between items-baseline">
                          <span className={`font-semibold ${evt.isDone ? 'text-white' : 'text-yevia-gray-400'}`}>
                            {evt.title}
                          </span>
                          <span className="text-[10px] text-yevia-gray-500">{evt.timestamp}</span>
                        </div>
                        <p className="text-[11px] text-yevia-gray-400">{evt.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Price & Actions */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">Total Price</div>
                  <div className="text-xl font-black text-white">
                    ₹{req.priceDetails.estimatedTotal.toLocaleString('en-IN')}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {req.status !== 'COMPLETED' && req.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={() => handleCancel(req.id)}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-colors border border-transparent hover:border-rose-500/30"
                    >
                      Cancel
                    </button>
                  )}

                  <GlassButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      showToast(`Calling provider ${req.provider.name}...`, 'info');
                    }}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Contact</span>
                  </GlassButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
