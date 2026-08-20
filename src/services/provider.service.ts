import { ProviderProfileModel } from '@/lib/models';
import { PROVIDERS, CATALOG_ITEMS } from '@/lib/catalog/data';
import { CatalogItem, CategorySlug } from '@/lib/catalog/types';

export const DETAILED_PROVIDERS: ProviderProfileModel[] = [
  {
    id: 'p-quickfix',
    name: 'QuickFix Pro Masters',
    businessName: 'QuickFix Multi-Service Enterprises LLP',
    logo: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=150&auto=format&fit=crop&q=80',
    description: 'Premier home maintenance and electronics repair specialists with over 12 verified master technicians.',
    category: 'home-services',
    services: ['AC Deep Servicing', 'Plumbing Diagnostics', 'Electrical Safety Checks'],
    products: [],
    city: 'Bengaluru',
    area: 'Indiranagar & Koramangala',
    coordinates: { lat: 12.9784, lng: 77.6408 },
    rating: 4.85,
    reviewCount: 342,
    verificationStatus: true,
    verificationLevel: 'YEVIA_MASTER_PARTNER',
    lastVerifiedAt: 'Verified 2 days ago',
    responseRate: '99% in < 5 mins',
    completedCount: 1420,
    isAvailableToday: true,
    phone: '+91 98450 12345',
    emergencyAvailable: true,
  },
  {
    id: 'p-aquacare',
    name: 'AquaCare Elite Plumbing',
    businessName: 'AquaCare Engineering & Hydraulic Services',
    logo: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=150&auto=format&fit=crop&q=80',
    description: 'Certified master plumbers with acoustic leak detectors and rapid 20-minute emergency arrival guarantee.',
    category: 'plumbing',
    services: ['High Pressure Leak Fix', 'Bathroom Fixtures', 'Water Motor Restoration'],
    products: [],
    city: 'Bengaluru',
    area: 'Koramangala & HSR Layout',
    coordinates: { lat: 12.9352, lng: 77.6245 },
    rating: 4.92,
    reviewCount: 512,
    verificationStatus: true,
    verificationLevel: 'GOVERNMENT_CERTIFIED_PRO',
    lastVerifiedAt: 'Verified today',
    responseRate: '98% in < 3 mins',
    completedCount: 2890,
    isAvailableToday: true,
    phone: '+91 98450 99881',
    emergencyAvailable: true,
  },
  {
    id: 'p-voltcraft',
    name: 'VoltCraft Certified Electricians',
    businessName: 'VoltCraft Electrical Infra Pvt Ltd',
    logo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80',
    description: 'Licensed industrial and residential electricians equipped with 1000V insulated gear and digital multimeters.',
    category: 'electrical',
    services: ['Short Circuit Troubleshooting', 'Breaker Setup', 'Inverter Wiring'],
    products: [],
    city: 'Bengaluru',
    area: 'Domlur & Old Airport Road',
    coordinates: { lat: 12.9609, lng: 77.6387 },
    rating: 4.78,
    reviewCount: 219,
    verificationStatus: true,
    verificationLevel: 'GOVERNMENT_CERTIFIED_PRO',
    lastVerifiedAt: 'Verified 5 days ago',
    responseRate: '95% in < 10 mins',
    completedCount: 890,
    isAvailableToday: true,
    phone: '+91 98450 77112',
    emergencyAvailable: true,
  },
  {
    id: 'p-techzen',
    name: 'TechZenith Official Hub',
    businessName: 'TechZenith Retail & Logistics',
    logo: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=150&auto=format&fit=crop&q=80',
    description: 'Authorized retailer for laptops, premium headphones, and commuter gear with 2-hour express delivery.',
    category: 'electronics',
    services: [],
    products: ['ZenBook Developer Edition', 'SonicPod Wave ANC', 'AeroShield Tech Backpack'],
    city: 'Bengaluru',
    area: 'MG Road Central',
    coordinates: { lat: 12.9756, lng: 77.6066 },
    rating: 4.9,
    reviewCount: 840,
    verificationStatus: true,
    verificationLevel: 'YEVIA_MASTER_PARTNER',
    lastVerifiedAt: 'Verified 1 day ago',
    responseRate: '100% within 1 hr dispatch',
    completedCount: 5200,
    isAvailableToday: true,
  },
  {
    id: 'p-yeviadrive',
    name: 'YEVIA Premier Mobility Fleet',
    businessName: 'YEVIA Mobility Global Operations',
    logo: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=150&auto=format&fit=crop&q=80',
    description: 'Dedicated fleet of verified executive drivers with zero surge pricing and flight synchronization.',
    category: 'travel',
    services: ['Airport Express Sedan', 'Full Day Chauffeur', 'City Go Cab'],
    products: [],
    city: 'Bengaluru',
    area: 'Metro Wide',
    coordinates: { lat: 12.9784, lng: 77.6408 },
    rating: 4.96,
    reviewCount: 2310,
    verificationStatus: true,
    verificationLevel: 'YEVIA_MASTER_PARTNER',
    lastVerifiedAt: 'Verified live',
    responseRate: 'Instant Dispatch (3-6 mins)',
    completedCount: 14500,
    isAvailableToday: true,
  },
];

export class ProviderService {
  static getAllProviders(): ProviderProfileModel[] {
    return DETAILED_PROVIDERS;
  }

  static getProviderById(id: string): ProviderProfileModel | null {
    return DETAILED_PROVIDERS.find((p) => p.id === id) || null;
  }

  /**
   * Smart Alternatives Engine:
   * Finds 2-4 alternative options if a provider/item is unavailable
   */
  static findSmartAlternatives(
    targetCategory: CategorySlug,
    excludeItemId?: string,
    limit = 3
  ): CatalogItem[] {
    return CATALOG_ITEMS.filter(
      (item) => item.category === targetCategory && item.id !== excludeItemId
    ).slice(0, limit);
  }
}
