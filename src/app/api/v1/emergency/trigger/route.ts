import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { RBACService } from '@/lib/rbac';
import { EmergencyRequestSchema } from '@/lib/validations';
import { EmergencyServiceAdapter } from '@/lib/emergency/adapter';

export async function POST(req: NextRequest) {
  const { authorized, user } = RBACService.verifyAccess(req);
  if (!authorized || !user) return ApiResponse.unauthorized();

  try {
    const body = await req.json();
    const validated = EmergencyRequestSchema.parse(body);

    const dispatchResult = await EmergencyServiceAdapter.triggerEmergency(
      user.userId,
      validated.type as any,
      validated.latitude,
      validated.longitude,
      validated.notes
    );

    return ApiResponse.success(
      dispatchResult,
      '🚨 EMERGENCY DISPATCH ACTIVATED: Response team has been alerted and live GPS tracking is active.'
    );
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return ApiResponse.error('Invalid emergency request payload', 'VALIDATION_ERROR', 400, err.errors);
    }
    return ApiResponse.internalError(err?.message);
  }
}
