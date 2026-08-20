import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RBACService } from '@/lib/rbac';
import { PaymentGatewayAdapter } from '@/lib/payments/adapter';

export async function POST(req: NextRequest) {
  const { authorized, user } = RBACService.verifyAccess(req);
  if (!authorized || !user) return ApiResponse.unauthorized();

  try {
    const body = await req.json().catch(() => ({}));
    const planType = body.planType === 'ANNUAL' ? 'ANNUAL' : 'MONTHLY';
    const price = planType === 'ANNUAL' ? 149.00 : 14.99;

    const paymentResult = await PaymentGatewayAdapter.processPayment(
      price,
      'USD',
      user.userId,
      'CARD'
    );

    if (!paymentResult.success) {
      return ApiResponse.error('Payment failed for Premium subscription', 'PAYMENT_FAILED', 400);
    }

    // Upsert subscription and upgrade user role to PREMIUM_CUSTOMER
    const expiresAt = new Date(
      Date.now() + (planType === 'ANNUAL' ? 365 : 30) * 24 * 60 * 60 * 1000
    );

    const subscription = await prisma.premiumSubscription.upsert({
      where: { userId: user.userId },
      update: {
        planType,
        status: 'ACTIVE',
        freeRidesRemaining: 2,
        autoPayElectricity: true,
        expiresAt,
      },
      create: {
        userId: user.userId,
        planType,
        status: 'ACTIVE',
        freeRidesRemaining: 2,
        autoPayElectricity: true,
        startsAt: new Date(),
        expiresAt,
      },
    });

    await prisma.user.update({
      where: { id: user.userId },
      data: { role: 'PREMIUM_CUSTOMER' },
    });

    return ApiResponse.success(subscription, `🎉 Welcome to YEVIA Premium! Plan active until ${expiresAt.toLocaleDateString()}`);
  } catch (err: any) {
    return ApiResponse.internalError(err?.message);
  }
}
