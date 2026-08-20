import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { LoginSchema } from '@/lib/validations';
import { AuthService } from '@/lib/auth';
import bcrypt from 'bcryptjs';
import { Role } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = LoginSchema.parse(body);

    const user = await prisma.user.findUnique({
      where: { email: validated.email },
      include: {
        wallet: true,
        premiumSub: true,
      },
    });

    if (!user) {
      return ApiResponse.error('Invalid email or password', 'INVALID_CREDENTIALS', 401);
    }

    const isValidPassword = await bcrypt.compare(validated.password, user.passwordHash);
    if (!isValidPassword) {
      return ApiResponse.error('Invalid email or password', 'INVALID_CREDENTIALS', 401);
    }

    const token = AuthService.generateToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
    });

    const userPayload = {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      avatarUrl: user.avatarUrl,
      walletBalance: user.wallet?.balance || 0,
      coinsBalance: user.wallet?.coinsBalance || 0,
      isPremium: user.role === 'PREMIUM_CUSTOMER' || user.premiumSub?.status === 'ACTIVE',
    };

    const response = ApiResponse.success({ user: userPayload, token }, 'Login successful');

    // Set cookie for web browser
    response.cookies.set('yevia_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return ApiResponse.error('Invalid login payload', 'VALIDATION_ERROR', 400, err.errors);
    }
    return ApiResponse.internalError(err?.message);
  }
}
