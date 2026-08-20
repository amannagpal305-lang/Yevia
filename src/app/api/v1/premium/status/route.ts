import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RBACService } from '@/lib/rbac';

export async function GET(req: NextRequest) {
  const { authorized, user } = RBACService.verifyAccess(req);
  if (!authorized || !user) return ApiResponse.unauthorized();

  try {
    const sub = await prisma.premiumSubscription.findUnique({
      where: { userId: user.userId },
    });

    const isPremium = user.role === 'PREMIUM_CUSTOMER' || sub?.status === 'ACTIVE';

    return ApiResponse.success({
      isPremium,
      subscription: sub,
      benefits: [
        'Personal AI Agent Integration',
        '15% Flat Discount across Home & Lifestyle services',
        'First 2 eligible rides FREE every month',
        'Electricity & Utility AutoPay',
        'Priority SOS & Emergency Dispatch',
        '2x YEVIA Coin Rewards on all bookings',
        'Dedicated Chauffeur & Scooter Rental Access',
      ],
    }, 'Premium status retrieved');
  } catch (err: any) {
    return ApiResponse.internalError(err?.message);
  }
}
