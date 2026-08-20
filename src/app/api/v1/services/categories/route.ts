import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { ServiceRegistry } from '@/lib/services/service-registry';

export async function GET(req: NextRequest) {
  try {
    const categories = await ServiceRegistry.getCategoriesWithType();
    return ApiResponse.success(categories, 'Service categories loaded');
  } catch (err: any) {
    return ApiResponse.internalError(err?.message);
  }
}
