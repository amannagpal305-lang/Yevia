import { NextRequest, NextResponse } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { AuthService } from '@/lib/auth';

export async function POST(req: NextRequest) {
  return handleDelete(req);
}

export async function DELETE(req: NextRequest) {
  return handleDelete(req);
}

async function handleDelete(req: NextRequest) {
  try {
    let targetUserId: string | null = null;
    let targetEmail: string | null = null;

    // 1. Try resolving authenticated user from Bearer Token or Cookie
    const authUser = AuthService.getAuthUser(req);
    if (authUser) {
      targetUserId = authUser.userId;
      targetEmail = authUser.email;
    }

    // 2. Read optional body for explicit identifier
    try {
      const body = await req.json();
      if (body?.userId) targetUserId = body.userId;
      if (body?.email) targetEmail = body.email;
    } catch {
      // Body may be empty in simple DELETE requests
    }

    if (!targetUserId && !targetEmail) {
      return ApiResponse.unauthorized('No active session or valid user identifier provided.');
    }

    // 3. Find and delete user record in Prisma database if it exists
    let existingUser = null;
    if (targetUserId) {
      existingUser = await prisma.user.findUnique({
        where: { id: targetUserId },
      });
    }

    if (!existingUser && targetEmail) {
      existingUser = await prisma.user.findUnique({
        where: { email: targetEmail },
      });
    }

    if (existingUser) {
      // Cascade delete user data
      await prisma.user.delete({
        where: { id: existingUser.id },
      });
    }

    // 4. Return success response with cleared cookies
    const response = ApiResponse.success(
      {
        deleted: true,
        email: targetEmail || existingUser?.email,
      },
      'User account and all associated platform records have been permanently deleted.'
    );

    // Expire authentication cookie
    response.cookies.set('yevia_token', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });

    return response;
  } catch (error: any) {
    console.error('Failed to delete account:', error);
    return ApiResponse.internalError(
      error?.message || 'An unexpected error occurred while deleting the account.'
    );
  }
}
