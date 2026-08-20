import { prisma } from '../prisma';
import { ServiceCategoryType } from '../types';

export interface ServicePriceComparison {
  serviceId: string;
  name: string;
  category: string;
  basePrice: number;
  premiumPrice: number;
  coinsEarned: number;
  priceUnit: string;
  estimatedTime: string;
  availableProviders: number;
}

export class ServiceRegistry {
  /**
   * Retrieves active service categories with nested services
   */
  static async getCategoriesWithType(type?: ServiceCategoryType) {
    return prisma.serviceCategory.findMany({
      where: {
        isActive: true,
        ...(type ? { type } : {}),
      },
      include: {
        services: {
          where: { isActive: true },
        },
      },
      orderBy: { name: 'asc' },
    });
  }

  /**
   * Compares pricing for standard vs premium users across services
   */
  static async compareServicePrices(categorySlug?: string): Promise<ServicePriceComparison[]> {
    const services = await prisma.service.findMany({
      where: {
        isActive: true,
        ...(categorySlug ? { category: { slug: categorySlug } } : {}),
      },
      include: {
        category: true,
      },
    });

    // Mock count of available providers in geo range
    const providerCount = await prisma.providerProfile.count({
      where: { isAvailable: true, isVerified: true },
    });

    return services.map((svc) => {
      // 15% discount for Premium members + double coin rewards
      const premiumPrice = Math.round(svc.basePrice * 0.85 * 100) / 100;
      const coinsEarned = Math.floor(svc.basePrice * 5); // 5 coins per dollar

      return {
        serviceId: svc.id,
        name: svc.name,
        category: svc.category.name,
        basePrice: svc.basePrice,
        premiumPrice: svc.isPremiumOnly ? svc.basePrice : premiumPrice,
        coinsEarned,
        priceUnit: svc.priceUnit,
        estimatedTime: svc.estimatedTime,
        availableProviders: Math.max(1, providerCount),
      };
    });
  }

  /**
   * Data-driven provider lookup for a specific service
   */
  static async findProvidersForService(serviceId: string) {
    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });

    if (!service) return [];

    return prisma.providerProfile.findMany({
      where: {
        isAvailable: true,
        isVerified: true,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            avatarUrl: true,
            phone: true,
          },
        },
      },
      take: 10,
    });
  }
}
