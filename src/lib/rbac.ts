import { NextRequest } from 'next/server';
import { Role } from './types';
import { AuthService, AuthUserPayload } from './auth';

export interface RBACResult {
  authorized: boolean;
  user: AuthUserPayload | null;
  errorReason?: 'UNAUTHENTICATED' | 'FORBIDDEN';
}

export class RBACService {
  /**
   * Enforces server-side authentication and role requirements
   */
  static verifyAccess(req: NextRequest, allowedRoles?: Role[]): RBACResult {
    const user = AuthService.getAuthUser(req);
    if (!user) {
      return { authorized: false, user: null, errorReason: 'UNAUTHENTICATED' };
    }

    if (!allowedRoles || allowedRoles.length === 0) {
      return { authorized: true, user };
    }

    // Role hierarchy check: ADMIN has universal access
    if (user.role === Role.ADMIN) {
      return { authorized: true, user };
    }

    // Check specific role inclusion
    const isRoleAllowed = allowedRoles.includes(user.role);
    if (!isRoleAllowed) {
      return { authorized: false, user, errorReason: 'FORBIDDEN' };
    }

    return { authorized: true, user };
  }

  /**
   * Helper check if user has Premium level access (PREMIUM_CUSTOMER or ADMIN)
   */
  static isPremiumUser(role: Role): boolean {
    return role === Role.PREMIUM_CUSTOMER || role === Role.ADMIN;
  }
}
