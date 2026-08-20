'use client';

import React, { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { AlertTriangle, ShieldAlert, Truck, HeartPulse, PhoneCall, CheckCircle2 } from 'lucide-react';

export default function EmergencyPage() {
  const [dispatched, setDispatched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedType, setSelectedType] = useState<'SOS' | 'ACCIDENT' | 'TOWING' | 'MEDICAL'>('SOS');

  const handleTriggerSOS = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/v1/emergency/trigger', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: selectedType,
          latitude: 25.7781,
          longitude: -80.1313,
          notes: 'Emergency SOS activated from YEVIA Web Client',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setDispatched(true);
      }
    } catch (err) {
      alert('Error triggering emergency request.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Disclaimer Alert */}
      <GlassCard className="p-4 border-amber-500/40 bg-amber-950/20 text-amber-200 text-xs leading-relaxed">
        <strong className="text-white block font-bold mb-1">DEVELOPMENT INTEGRATION NOTICE:</strong>
        This Emergency SOS system operates in <strong>Mock Adapter Mode</strong>. In live production, this connects to licensed local emergency dispatchers, GPS telemetry, and towing partners.
      </GlassCard>

      {/* Main SOS Trigger Card */}
      <GlassCard glow className="p-8 sm:p-12 text-center space-y-6 border-rose-500/40 bg-rose-950/20">
        <div className="inline-flex items-center space-x-2">
          <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />
          <GlassBadge variant="rose">24/7 PRIORITY ASSISTANCE</GlassBadge>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white">Emergency Response Center</h1>
        <p className="text-yevia-gray-300 text-xs sm:text-sm max-w-md mx-auto">
          Select emergency type and press SOS to instantly broadcast your GPS coordinates to our rapid dispatch unit.
        </p>

        {/* Option Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto text-xs">
          {[
            { type: 'SOS', label: 'Instant SOS', icon: AlertTriangle },
            { type: 'ACCIDENT', label: 'Accident Alert', icon: ShieldAlert },
            { type: 'TOWING', label: 'Roadside Tow', icon: Truck },
            { type: 'MEDICAL', label: 'Urgent Care', icon: HeartPulse },
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = selectedType === item.type;
            return (
              <button
                key={item.type}
                onClick={() => setSelectedType(item.type as any)}
                className={`p-3 rounded-xl border flex flex-col items-center space-y-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-rose-500/30 border-rose-400 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]'
                    : 'bg-white/5 border-white/10 text-yevia-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Big Emergency SOS Button */}
        {!dispatched ? (
          <div className="pt-4">
            <button
              onClick={handleTriggerSOS}
              disabled={loading}
              className="w-48 h-48 rounded-full bg-gradient-to-br from-rose-600 to-red-800 text-white font-black text-3xl tracking-widest shadow-[0_0_60px_rgba(244,63,94,0.6)] hover:scale-105 active:scale-95 transition-all mx-auto flex flex-col items-center justify-center space-y-2 border-4 border-rose-400/50 cursor-pointer disabled:opacity-50"
            >
              <span>SOS</span>
              <span className="text-[10px] tracking-normal font-normal text-rose-200 uppercase">
                {loading ? 'Dispatching...' : 'Tap to Trigger'}
              </span>
            </button>
          </div>
        ) : (
          <GlassCard className="p-6 border-emerald-500/40 bg-emerald-950/30 space-y-4 max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-bold text-lg text-white">DISPATCH ACTIVATED</h3>
            <p className="text-xs text-emerald-200">
              YEVIA Rapid Response Unit #409 has been assigned. ETA to your GPS location is <strong>4 minutes</strong>.
            </p>
            <div className="text-[11px] text-yevia-gray-400">Request ID: req_sos_88412</div>
          </GlassCard>
        )}
      </GlassCard>
    </div>
  );
}
