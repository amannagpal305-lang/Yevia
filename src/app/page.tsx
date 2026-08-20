import { ServiceRegistry } from '@/lib/services/service-registry';
import { MainProductExperience } from '@/components/experience/MainProductExperience';
import { HomeScrollShowcase } from '@/components/home/HomeScrollShowcase';
import { SciFiHeroGreeting } from '@/components/home/SciFiHeroGreeting';
import { FoundersShowcase } from '@/components/home/FoundersShowcase';

export default async function HomePage() {
  const priceComparisons = await ServiceRegistry.compareServicePrices().catch(() => []);

  return (
    <div className="space-y-12 pb-16">
      {/* Sci-Fi Hologram Welcome Back Banner */}
      <SciFiHeroGreeting />

      {/* Central YEVIA Core Product Experience (Search, Intent Box, Live Options, Filters) */}
      <MainProductExperience />

      {/* Overly Sci-Fi Scroll-Animated Showcase: Statistics, 4-Step Interactive Workflow & Member Advantage */}
      <HomeScrollShowcase priceComparisons={priceComparisons} />

      {/* Founders Leadership Showcase: Gurvansh Singh & Aman Nagpal */}
      <FoundersShowcase />
    </div>
  );
}
