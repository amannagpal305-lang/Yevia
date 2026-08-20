import { NextRequest } from 'next/server';
import jwt from 'jsonwebtoken';
import { Role } from './types';

const JWT_SECRET = process.env.JWT_SECRET || 'yevia_production_superapp_jwt_secret_key_2026_change_in_prod';

export interface AuthUserPayload {
  userId: string;
  email: string;
  name: string;
  role: Role;
}

export class AuthService {
  /**
   * Generates a signed JWT token valid for 7 days
   */
  static generateToken(user: AuthUserPayload): string {
    return jwt.sign(
      {
        userId: user.userId,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
  }

  /**
   * Verifies and decodes a JWT token
   */
  static verifyToken(token: string): AuthUserPayload | null {
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as AuthUserPayload;
      return decoded;
    } catch (err) {
      return null;
    }
  }

  /**
   * Extracts authenticated user from request.
   * Checks both Authorization: Bearer <token> (Mobile / SPA) and Cookie yevia_token (Web)
   */
  static getAuthUser(req: NextRequest): AuthUserPayload | null {
    // 1. Check Bearer token in Authorization header
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7).trim();
      const decoded = this.verifyToken(token);
      if (decoded) return decoded;
    }

    // 2. Fallback to Cookie header for Web client
    const cookieToken = req.cookies.get('yevia_token')?.value;
    if (cookieToken) {
      const decoded = this.verifyToken(cookieToken);
      if (decoded) return decoded;
    }

    return null;
  }
}
