import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    // Test database connection
    await prisma.$queryRaw`SELECT 1`;

    return ApiResponse.success({
      status: 'HEALTHY',
      platform: 'YEVIA Multi-Service Super-App API',
      apiVersion: 'v1.0.0',
      database: 'CONNECTED',
      environment: process.env.NODE_ENV || 'development',
      uptime: process.uptime(),
    }, 'YEVIA API System Operational');
  } catch (error: any) {
    return ApiResponse.error(
      'Database connection failed during health check.',
      'DATABASE_ERROR',
      500,
      error?.message
    );
  }
}
