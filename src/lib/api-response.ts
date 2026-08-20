import { NextResponse } from 'next/server';

export interface ApiSuccessPayload<T> {
  success: true;
  data: T;
  message?: string;
  timestamp: string;
}

export interface ApiErrorPayload {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

export class ApiResponse {
  static success<T>(data: T, message?: string, status = 200) {
    const payload: ApiSuccessPayload<T> = {
      success: true,
      data,
      message,
      timestamp: new Date().toISOString(),
    };
    return NextResponse.json(payload, { status });
  }

  static error(message: string, code = 'BAD_REQUEST', status = 400, details?: any) {
    const payload: ApiErrorPayload = {
      success: false,
      error: {
        code,
        message,
        details: process.env.NODE_ENV === 'development' ? details : undefined,
      },
      timestamp: new Date().toISOString(),
    };
    return NextResponse.json(payload, { status });
  }

  static unauthorized(message = 'Authentication required. Missing or invalid Bearer token / session.') {
    return this.error(message, 'UNAUTHORIZED', 401);
  }

  static forbidden(message = 'Access denied. You do not have permission for this resource.') {
    return this.error(message, 'FORBIDDEN', 403);
  }

  static notFound(message = 'Requested resource not found.') {
    return this.error(message, 'NOT_FOUND', 404);
  }

  static internalError(message = 'An unexpected server error occurred. Please try again later.') {
    return this.error(message, 'INTERNAL_SERVER_ERROR', 500);
  }
}
