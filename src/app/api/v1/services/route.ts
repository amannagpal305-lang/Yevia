import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { ServiceRegistry } from '@/lib/services/service-registry';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const categorySlug = searchParams.get('category') || undefined;

    const priceComparisons = await ServiceRegistry.compareServicePrices(categorySlug);
    return ApiResponse.success(priceComparisons, 'Services loaded successfully');
  } catch (err: any) {
    return ApiResponse.internalError(err?.message);
  }
}
