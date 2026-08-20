import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RBACService } from '@/lib/rbac';

export async function GET(req: NextRequest) {
  const { authorized, user, errorReason } = RBACService.verifyAccess(req);

  if (!authorized || !user) {
    if (errorReason === 'FORBIDDEN') return ApiResponse.forbidden();
    return ApiResponse.unauthorized();
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: user.userId },
    include: {
      profile: true,
      wallet: true,
      premiumSub: true,
      providerProfile: true,
    },
  });

  if (!dbUser) {
    return ApiResponse.notFound('User record no longer exists.');
  }

  return ApiResponse.success({
    id: dbUser.id,
    email: dbUser.email,
    name: dbUser.name,
    role: dbUser.role,
    phone: dbUser.phone,
    avatarUrl: dbUser.avatarUrl,
    profile: dbUser.profile,
    wallet: dbUser.wallet,
    premiumSub: dbUser.premiumSub,
    providerProfile: dbUser.providerProfile,
  }, 'Authenticated session active');
}
