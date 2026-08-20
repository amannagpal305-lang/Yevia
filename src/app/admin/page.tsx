'use client';

import React, { useState, useEffect } from 'react';
import { RequestService } from '@/services/request.service';
import { ProviderService } from '@/services/provider.service';
import { ReportService } from '@/services/report.service';
import { ServiceBookingRequest, ProviderProfileModel, InformationReport } from '@/lib/models';
import { useApp } from '@/lib/context/AppContext';
import {
  Shield,
  Users,
  Briefcase,
  FileCheck,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
  DollarSign,
  Activity,
  Layers,
} from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { GlassButton } from '@/components/ui/GlassButton';

export default function AdminPage() {
  const { showToast } = useApp();
  const [requests, setRequests] = useState<ServiceBookingRequest[]>([]);
  const [providers, setProviders] = useState<ProviderProfileModel[]>([]);
  const [reports, setReports] = useState<InformationReport[]>([]);
  const [activeTab, setActiveTab] = useState<'requests' | 'providers' | 'reports'>('requests');

  const loadData = () => {
    setRequests(RequestService.getRequests());
    setProviders(ProviderService.getAllProviders());
    setReports(ReportService.getReports());
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdvanceStatus = (req: ServiceBookingRequest) => {
    const nextStatusMap: Record<string, any> = {
      PENDING: 'PROVIDER_FOUND',
      PROVIDER_FOUND: 'CONFIRMED',
      CONFIRMED: 'IN_PROGRESS',
      IN_PROGRESS: 'COMPLETED',
    };

    const nextStatus = nextStatusMap[req.status];
    if (nextStatus) {
      const all = RequestService.getRequests();
      const updated = all.map((r) =>
        r.id === req.id
          ? {
              ...r,
              status: nextStatus,
              timeline: [
                ...r.timeline,
                {
                  status: nextStatus,
                  title: `Status: ${nextStatus}`,
                  description: 'Advanced by YEVIA Platform Admin',
                  timestamp: 'Just now',
                  isDone: true,
                },
              ],
            }
          : r
      );
      RequestService.saveRequests(updated);
      loadData();
      showToast(`Request ${req.id} advanced to ${nextStatus}`, 'success');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-3xl font-black text-white">YEVIA Admin Control Center</h1>
            <GlassBadge variant="premium">ADMIN PRIVILEGE</GlassBadge>
          </div>
          <p className="text-xs text-yevia-gray-400">
            Real-time platform operations, provider verification, and request dispatch
          </p>
        </div>

        <GlassBadge variant="emerald">Live Operational State</GlassBadge>
      </div>

      {/* Metric Counters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Active Requests</span>
            <Activity className="w-4 h-4 text-yevia-sky" />
          </div>
          <div className="text-2xl font-black text-white">
            {requests.filter((r) => r.status !== 'COMPLETED' && r.status !== 'CANCELLED').length} Live
          </div>
          <p className="text-[11px] text-emerald-400">99.2% on-time dispatch rate</p>
        </GlassCard>

        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Verified Partners</span>
            <Briefcase className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {providers.filter((p) => p.verificationStatus).length} Verified
          </div>
          <p className="text-[11px] text-yevia-gray-400">100% ID & criminal record audited</p>
        </GlassCard>

        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Gross Volume</span>
            <DollarSign className="w-4 h-4 text-yevia-gold" />
          </div>
          <div className="text-2xl font-black text-white">₹1,84,500</div>
          <p className="text-[11px] text-emerald-400">+18% WoW growth</p>
        </GlassCard>

        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Reported Discrepancies</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-white">
            {reports.filter((r) => r.status === 'PENDING_REVIEW').length} Pending
          </div>
          <p className="text-[11px] text-amber-400">Trust & Safety review queue</p>
        </GlassCard>
      </div>

      {/* Admin Tabs */}
      <div className="flex space-x-2 border-b border-white/10 pb-2">
        {[
          { id: 'requests', label: `Manage Requests (${requests.length})`, icon: Activity },
          { id: 'providers', label: `Service Providers (${providers.length})`, icon: Briefcase },
          { id: 'reports', label: `Trust Reports (${reports.length})`, icon: AlertTriangle },
        ].map((t) => {
          const isSelected = activeTab === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/5 hover:bg-white/10 text-yevia-gray-400 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Requests Management */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          <div className="liquid-glass rounded-3xl p-6 border border-white/15 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-yevia-gray-400 uppercase font-semibold">
                  <th className="pb-3">Request ID</th>
                  <th className="pb-3">Item / Service</th>
                  <th className="pb-3">Provider</th>
                  <th className="pb-3">Total Amount</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right">Admin Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {requests.map((r) => (
                  <tr key={r.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 font-mono font-bold text-white">{r.id}</td>
                    <td className="py-3 text-white font-medium">{r.itemName}</td>
                    <td className="py-3 text-yevia-gray-300">{r.provider.name}</td>
                    <td className="py-3 font-bold text-white">
                      ₹{r.priceDetails.estimatedTotal.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white/10 text-white">
                        {r.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      {r.status !== 'COMPLETED' && r.status !== 'CANCELLED' ? (
                        <button
                          type="button"
                          onClick={() => handleAdvanceStatus(r)}
                          className="px-3 py-1.5 rounded-xl bg-white text-black font-extrabold text-[11px] hover:bg-zinc-200"
                        >
                          Advance Status
                        </button>
                      ) : (
                        <span className="text-[10px] text-yevia-gray-500 font-semibold">Locked</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Providers Table */}
      {activeTab === 'providers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {providers.map((p) => (
            <div
              key={p.id}
              className="liquid-glass rounded-2xl p-5 border border-white/15 space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <img src={p.logo} alt={p.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold text-sm text-white">{p.name}</h4>
                    <p className="text-[11px] text-yevia-gray-400">{p.area}, {p.city}</p>
                  </div>
                </div>

                <GlassBadge variant={p.verificationStatus ? 'emerald' : 'default'}>
                  {p.verificationLevel.replace(/_/g, ' ')}
                </GlassBadge>
              </div>

              <p className="text-xs text-yevia-gray-300 line-clamp-2">{p.description}</p>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-yevia-gray-400">
                <span>Completed: <strong className="text-white">{p.completedCount}+ jobs</strong></span>
                <span className="text-yevia-gold font-bold">★ {p.rating} ({p.reviewCount})</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Reported Discrepancies */}
      {activeTab === 'reports' && (
        <div className="space-y-3">
          {reports.map((rep) => (
            <div
              key={rep.id}
              className="liquid-glass rounded-2xl p-5 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-xs text-white bg-white/10 px-2 py-0.5 rounded">
                    {rep.id}
                  </span>
                  <span className="text-xs font-bold text-amber-300 uppercase">{rep.issueType.replace(/_/g, ' ')}</span>
                  <span className="text-[10px] text-yevia-gray-400">• {rep.timestamp}</span>
                </div>
                <h4 className="font-bold text-sm text-white">{rep.itemName}</h4>
                <p className="text-xs text-yevia-gray-300">“{rep.description}”</p>
                <div className="text-[10px] text-yevia-gray-500">Submitted by: {rep.submittedBy}</div>
              </div>

              <div className="shrink-0 flex items-center space-x-2">
                <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                  {rep.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
