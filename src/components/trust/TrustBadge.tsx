'use client';

import React from 'react';
import { ShieldCheck, CheckCircle2, Award, Clock } from 'lucide-react';
import { VerificationLevel } from '@/lib/models';

interface TrustBadgeProps {
  level?: VerificationLevel;
  lastUpdated?: string;
  isVerified?: boolean;
  className?: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({
  level = 'GOVERNMENT_CERTIFIED_PRO',
  lastUpdated = 'Verified today',
  isVerified = true,
  className = '',
}) => {
  if (!isVerified) return null;

  const levelLabels: Record<VerificationLevel, { label: string; bg: string; text: string }> = {
    UNVERIFIED: { label: 'Unverified', bg: 'bg-zinc-800', text: 'text-zinc-400' },
    BASIC_ID_VERIFIED: { label: 'ID Verified', bg: 'bg-sky-500/15 border-sky-500/30', text: 'text-sky-300' },
    GOVERNMENT_CERTIFIED_PRO: { label: 'Verified Pro', bg: 'bg-emerald-500/15 border-emerald-500/30', text: 'text-emerald-300' },
    YEVIA_MASTER_PARTNER: { label: 'Master Partner', bg: 'bg-amber-500/15 border-amber-500/30', text: 'text-yevia-gold' },
  };

  const config = levelLabels[level] || levelLabels.GOVERNMENT_CERTIFIED_PRO;

  return (
    <div className={`inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold border backdrop-blur-md ${config.bg} ${config.text} ${className}`}>
      <ShieldCheck className="w-3 h-3 shrink-0" />
      <span>{config.label}</span>
      <span className="text-[9px] opacity-70 hidden sm:inline">• {lastUpdated}</span>
    </div>
  );
};
