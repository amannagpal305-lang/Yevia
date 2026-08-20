import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { User, Shield, Briefcase, Sparkles, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">YEVIA Portal Dashboard</h1>
          <p className="text-xs text-yevia-gray-400">Server-side Role & Permission Enforcement active</p>
        </div>
        <div className="flex items-center space-x-2">
          <GlassBadge variant="premium">Active Role: PREMIUM_CUSTOMER</GlassBadge>
          <GlassBadge variant="emerald">Verified Session</GlassBadge>
        </div>
      </div>

      {/* Role Switcher Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Customer View</span>
            <User className="w-4 h-4 text-yevia-sky" />
          </div>
          <div className="text-2xl font-black text-white">4 Active</div>
          <div className="text-[11px] text-yevia-gray-400">Rides & Bookings</div>
        </GlassCard>

        <GlassCard glow className="p-4 space-y-2 border-amber-500/30 bg-amber-950/10">
          <div className="flex items-center justify-between text-xs text-amber-300">
            <span>Premium Black</span>
            <Sparkles className="w-4 h-4 text-yevia-gold" />
          </div>
          <div className="text-2xl font-black text-white">2 Free Rides</div>
          <div className="text-[11px] text-amber-400/80">AutoPay Enabled</div>
        </GlassCard>

        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Provider Hub</span>
            <Briefcase className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white">★ 4.95</div>
          <div className="text-[11px] text-emerald-400/80">342 Completed</div>
        </GlassCard>

        <GlassCard className="p-4 space-y-2 border-white/20">
          <div className="flex items-center justify-between text-xs text-yevia-gray-400">
            <span>Admin Control</span>
            <Shield className="w-4 h-4 text-rose-400" />
          </div>
          <div className="text-2xl font-black text-white">100% Core</div>
          <div className="text-[11px] text-yevia-gray-400">RBAC Secured</div>
        </GlassCard>
      </div>

      {/* Live Active Bookings & History */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Active Service Activity</h2>
        <div className="space-y-3">
          <GlassCard className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center font-bold text-white">
                <Clock className="w-6 h-6 text-yevia-gold animate-spin" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-base text-white">Private Chauffeur Executive Hire</span>
                  <GlassBadge variant="premium">YEVIA Black</GlassBadge>
                </div>
                <p className="text-xs text-yevia-gray-300 mt-1">Provider: Marcus Vance • Arriving in 8 minutes (GPS live)</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-xs text-yevia-gray-400">Total Price</div>
                <div className="text-lg font-black text-white">$38.25</div>
              </div>
              <GlassButton variant="primary" size="sm">
                <span>Track Driver</span>
              </GlassButton>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
