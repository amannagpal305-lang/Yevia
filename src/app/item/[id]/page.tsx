import { notFound } from 'next/navigation';
import { CatalogService } from '@/lib/catalog/service';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlassButton } from '@/components/ui/GlassButton';
import { GlassBadge } from '@/components/ui/GlassBadge';
import { Star, MapPin, Clock, ShieldCheck, Check, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: {
    id: string;
  };
}

export default function ItemDetailPage({ params }: PageProps) {
  const item = CatalogService.getItemById(params.id);

  if (!item) {
    return notFound();
  }

  const similarItems = CatalogService.getSimilarItems(item, 3);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center space-x-2 text-xs font-semibold text-yevia-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Search & Recommendations</span>
      </Link>

      <div className="liquid-glass rounded-3xl p-6 sm:p-8 border border-white/15 space-y-8 shadow-2xl">
        {/* Top Info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-6 relative h-80 rounded-2xl overflow-hidden bg-zinc-900 border border-white/15">
            <img
              src={item.images[0]}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            {item.isBestValue && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-black uppercase bg-emerald-400 text-black shadow-lg">
                Best Value
              </span>
            )}
          </div>

          <div className="md:col-span-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs text-yevia-gray-400">
                <span className="font-semibold text-white">{item.provider.name}</span>
                {item.provider.isVerified && <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                <span>•</span>
                <span className="text-yevia-gold font-bold flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-current inline" />
                  <span>{item.rating} ({item.reviewCount})</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                {item.name}
              </h1>

              <p className="text-xs text-yevia-gray-300 leading-relaxed">
                {item.shortDescription}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-baseline space-x-3">
                <span className="text-3xl font-black text-white">
                  ₹{item.price.toLocaleString('en-IN')}
                </span>
                {item.originalPrice && (
                  <span className="text-sm text-yevia-gray-500 line-through">
                    ₹{item.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs text-yevia-gray-400 capitalize">
                  ({item.priceUnit.replace('_', ' ')})
                </span>
              </div>

              <div className="flex items-center space-x-4 text-xs text-yevia-gray-300">
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{item.distanceKm} km away</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-yevia-sky" />
                  <span>{item.estimatedTime}</span>
                </div>
              </div>

              <Link href="/">
                <GlassButton variant="primary" size="lg" className="w-full justify-center">
                  <span>{item.type === 'service' ? 'Book Service Now' : 'Choose This'}</span>
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </Link>
            </div>
          </div>
        </div>

        {/* Detailed Overview */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <h2 className="text-xl font-bold text-white">Full Overview</h2>
          <p className="text-sm text-yevia-gray-300 leading-relaxed">{item.fullDescription}</p>

          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Key Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {item.features.map((feat, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-yevia-gray-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="space-y-4 pt-6 border-t border-white/10">
          <h2 className="text-xl font-bold text-white">Customer Reviews</h2>
          <div className="space-y-3">
            {item.reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">{rev.author}</span>
                  <span className="text-yevia-gold font-bold">★ {rev.rating}</span>
                </div>
                <p className="text-xs text-yevia-gray-300">“{rev.comment}”</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
