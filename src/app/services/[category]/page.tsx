import { notFound } from 'next/navigation';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { ServiceRegistry } from '@/lib/services/service-registry';
import { ServiceBookingAction } from '@/components/services/ServiceBookingAction';
import { CheckCircle2, Clock, MapPin, Sparkles, UserCheck } from 'lucide-react';
import { CatalogItem } from '@/lib/catalog/types';

interface PageProps {
  params: {
    category: string;
  };
}

export default async function CategoryServicesPage({ params }: PageProps) {
  const categorySlug = params.category;
  const categories = await ServiceRegistry.getCategoriesWithType().catch(() => []);
  const currentCategory = categories.find((c) => c.slug === categorySlug);

  if (!currentCategory) {
    return notFound();
  }

  const providers = await ServiceRegistry.findProvidersForService('mock-id').catch(() => []);

  return (
    <div className="space-y-8 pb-12">
      {/* Category Header */}
      <div className="liquid-glass rounded-3xl p-8 space-y-4 border-white/15">
        <div className="flex items-center space-x-3">
          <GlassBadge variant="default">{currentCategory.type}</GlassBadge>
          <span className="text-xs text-yevia-gray-400">Data-Driven Category</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white">{currentCategory.name}</h1>
        <p className="text-yevia-gray-300 text-sm sm:text-base max-w-2xl">{currentCategory.description}</p>
      </div>

      {/* Available Services Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white">Available Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentCategory.services.map((svc) => {
            const catalogItem: CatalogItem = {
              id: svc.id,
              slug: svc.slug,
              name: svc.name,
              category: currentCategory.slug as any,
              categoryName: currentCategory.name,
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
              tags: [currentCategory.slug, 'verified', 'instant'],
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
              <GlassCard key={svc.id} className="flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">{svc.name}</h3>
                    {svc.isPremiumOnly ? (
                      <GlassBadge variant="premium">YEVIA Black Exclusive</GlassBadge>
                    ) : (
                      <GlassBadge variant="emerald">Standard & Premium</GlassBadge>
                    )}
                  </div>

                  <p className="text-xs text-yevia-gray-300 leading-relaxed">{svc.description}</p>

                  <div className="flex items-center space-x-4 text-xs text-yevia-gray-400 pt-2">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-yevia-sky" />
                      <span>ETA: {svc.estimatedTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Live GPS Matching</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] text-yevia-gray-400 uppercase font-semibold">Starting From</div>
                    <div className="text-2xl font-black text-white">₹{svc.basePrice.toLocaleString('en-IN')}</div>
                  </div>

                  <div className="w-full sm:w-auto">
                    <ServiceBookingAction item={catalogItem} />
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* Recommended Providers Section */}
      <div className="space-y-4 pt-6">
        <h2 className="text-xl font-bold text-white">Verified Local Service Providers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {providers.map((p) => (
            <GlassCard key={p.id} className="p-4 flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-bold text-white text-lg">
                {p.businessName[0]}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center space-x-1.5">
                  <span className="font-bold text-sm text-white">{p.businessName}</span>
                  {p.isVerified && <UserCheck className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="text-xs text-yevia-gray-400">
                  Rating: <span className="text-yevia-gold font-bold">★ {p.rating}</span> ({p.totalCompleted} jobs)
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
