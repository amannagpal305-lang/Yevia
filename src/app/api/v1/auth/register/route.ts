import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { RegisterSchema } from '@/lib/validations';
import { AuthService } from '@/lib/auth';
import bcrypt from 'bcryptjs';
import { Role } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = RegisterSchema.parse(body);

    // Check existing email
    const existing = await prisma.user.findUnique({
      where: { email: validated.email },
    });

    if (existing) {
      return ApiResponse.error('Email address is already registered', 'EMAIL_EXISTS', 400);
    }

    const passwordHash = await bcrypt.hash(validated.password, 10);

    const newUser = await prisma.user.create({
      data: {
        email: validated.email,
        passwordHash,
        name: validated.name,
        phone: validated.phone,
        role: validated.role as Role,
        profile: {
          create: {},
        },
        wallet: {
          create: {
            balance: 50.0, // Welcome bonus balance
            coinsBalance: 500, // Welcome bonus coins
          },
        },
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
      },
    });

    const token = AuthService.generateToken({
      userId: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role as Role,
    });

    const response = ApiResponse.success(
      { user: newUser, token },
      'Registration successful. Welcome to YEVIA!',
      201
    );

    // Also set HTTP-Only cookie for web browser clients
    response.cookies.set('yevia_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    return response;
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return ApiResponse.error('Invalid input data', 'VALIDATION_ERROR', 400, err.errors);
    }
    return ApiResponse.internalError(err?.message);
  }
}
