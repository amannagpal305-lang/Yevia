import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RBACService } from '@/lib/rbac';

export async function GET(req: NextRequest) {
  const { authorized, user } = RBACService.verifyAccess(req);
  if (!authorized || !user) return ApiResponse.unauthorized();

  try {
    let wallet = await prisma.wallet.findUnique({
      where: { userId: user.userId },
      include: {
        transactions: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
        coinTxns: {
          orderBy: { createdAt: 'desc' },
          take: 20,
        },
      },
    });

    if (!wallet) {
      wallet = await prisma.wallet.create({
        data: {
          userId: user.userId,
          balance: 0.0,
          coinsBalance: 100,
        },
        include: {
          transactions: true,
          coinTxns: true,
        },
      });
    }

    return ApiResponse.success(wallet, 'Wallet details retrieved');
  } catch (err: any) {
    return ApiResponse.internalError(err?.message);
  }
}
