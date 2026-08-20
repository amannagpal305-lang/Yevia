import { NextRequest } from 'next/server';
import { ApiResponse } from '@/lib/api-response';
import { AIServiceAbstraction } from '@/lib/ai/provider';
import { AIChatSchema } from '@/lib/validations';
import { AuthService } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = AIChatSchema.parse(body);
    const authUser = AuthService.getAuthUser(req);

    const aiResponse = await AIServiceAbstraction.processPrompt({
      messages: [
        { role: 'user', content: validated.message }
      ],
      userId: authUser?.userId,
      userRole: authUser?.role,
    });

    return ApiResponse.success(aiResponse, 'AI response generated securely server-side');
  } catch (err: any) {
    if (err.name === 'ZodError') {
      return ApiResponse.error('Invalid message input', 'VALIDATION_ERROR', 400, err.errors);
    }
    return ApiResponse.internalError(err?.message);
  }
}
