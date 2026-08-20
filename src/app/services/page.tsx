import React from 'react';
import Link from 'next/link';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { ServiceRegistry } from '@/lib/services/service-registry';
import { ServiceBookingAction } from '@/components/services/ServiceBookingAction';
import { CatalogItem } from '@/lib/catalog/types';
import { Sparkles, ArrowRight, ShieldCheck, Clock, MapPin } from 'lucide-react';

export default async function ServicesMainPage() {
  const categories = await ServiceRegistry.getCategoriesWithType().catch(() => []);

  return (
    <div className="space-y-12 pb-20">
      {/* Services Hub Header */}
      <div className="liquid-glass rounded-3xl p-8 sm:p-12 space-y-4 border-white/15 text-center sm:text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-yevia-gold" />
            <span className="text-[11px] font-bold text-white uppercase tracking-wider">
              Comprehensive Service Catalog
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Explore All Everyday Services
          </h1>

          <p className="text-xs sm:text-sm text-yevia-gray-300 leading-relaxed">
            From premier cab bookings and gourmet chefs to home maintenance, electricians, and AC sanitization.
          </p>
        </div>
      </div>

      {/* Categorized Services List */}
      <div className="space-y-12">
        {categories.map((cat) => (
          <section key={cat.id} className="space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <h2 className="text-xl sm:text-2xl font-black text-white">{cat.name}</h2>
                <GlassBadge variant="default">{cat.type}</GlassBadge>
              </div>

              <Link
                href={`/services/${cat.slug}`}
                className="text-xs font-bold text-yevia-sky hover:underline flex items-center space-x-1"
              >
                <span>View All {cat.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cat.services.map((svc) => {
                const catalogItem: CatalogItem = {
                  id: svc.id,
                  slug: svc.slug,
                  name: svc.name,
                  category: cat.slug as any,
                  categoryName: cat.name,
                  type: 'service',
                  shortDescription: svc.description,
                  fullDescription: svc.description,
                  price: svc.basePrice,
                  currency: 'INR',
                  priceUnit: 'fixed',
                  rating: 4.9,
                  reviewCount: 240,
                  distanceKm: 2.5,
                  estimatedTime: svc.estimatedTime,
                  availability: 'Available Now',
                  images: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80'],
                  features: ['Instant Booking', 'Verified Professional', 'Service Warranty'],
                  tags: [cat.slug, 'verified', 'instant'],
                  reviews: [],
                  provider: {
                    id: 'p-1',
                    name: 'YEVIA Verified Network',
                    logo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
                    rating: 4.9,
                    reviewCount: 240,
                    isVerified: true,
                    city: 'Bengaluru',
                    area: 'Indiranagar',
                    responseRate: '99%',
                    completedCount: 500,
                  },
                };

                return (
                  <GlassCard key={svc.id} className="flex flex-col justify-between space-y-5 p-6 hover:border-white/30 transition-all">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white">{svc.name}</h3>
                        {svc.isPremiumOnly && (
                          <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-yevia-gold border border-amber-500/30">
                            VIP
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-yevia-gray-300 line-clamp-2">{svc.description}</p>

                      <div className="flex items-center space-x-3 text-xs text-yevia-gray-400 pt-1">
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-yevia-sky" />
                          <span>ETA: {svc.estimatedTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 space-y-3">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[10px] text-yevia-gray-400 uppercase font-semibold">Price</span>
                        <span className="text-xl font-black text-white">₹{svc.basePrice.toLocaleString('en-IN')}</span>
                      </div>

                      <ServiceBookingAction item={catalogItem} />
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
