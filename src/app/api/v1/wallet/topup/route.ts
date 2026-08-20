import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RBACService } from '@/lib/rbac';
import { WalletTopupSchema } from '@/lib/validations';
import { PaymentGatewayAdapter } from '@/lib/payments/adapter';

export async function POST(req: NextRequest) {
  const { authorized, user } = RBACService.verifyAccess(req);
  if (!authorized || !user) return ApiResponse.unauthorized();

  try {
    const body = await req.json();
    const validated = WalletTopupSchema.parse(body);

    const paymentResult = await PaymentGatewayAdapter.processPayment(
      validated.amount,
      'USD',
      user.userId,
      'CARD'
    );

    if (!paymentResult.success) {
      return ApiResponse.error('Payment gateway declined topup', 'PAYMENT_FAILED', 400);
    }

    // Update Wallet Balance & add Transaction record
    let wallet = await prisma.wallet.findUnique({
      where: { userId: user.userId },
    });

    if (!wallet) {
      wallet = await prisma.wallet.create({
        data: { userId: user.userId, balance: 0, coinsBalance: 0 },
      });
    }

    const updatedWallet = await prisma.wallet.update({
      where: { id: wallet.id },
      data: {
        balance: { increment: validated.amount },
        transactions: {
          create: {
            amount: validated.amount,
            type: 'CREDIT',
            category: 'TOPUP',
            description: `Wallet top-up via ${paymentResult.provider}`,
            referenceId: paymentResult.transactionId,
          },
        },
      },
      include: {
        transactions: { orderBy: { createdAt: 'desc' }, take: 10 },
      },
    });

    return ApiResponse.success(updatedWallet, `Successfully added $${validated.amount.toFixed(2)} to wallet!`);
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return ApiResponse.error('Invalid topup amount', 'VALIDATION_ERROR', 400, err.errors);
    }
    return ApiResponse.internalError(err?.message);
  }
}
