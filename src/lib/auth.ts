import jwt from 'jsonwebtoken';
import type { NextRequest } from 'next/server';
import type { UserRole } from '@/models/User';

export const COOKIE_NAME = 'shopspinco_session';
// The session cookie is persistent (survives closing the browser) and expires a fixed 30 days
// after login, at which point the user is logged out automatically and must log in again.
export const SESSION_MAX_AGE_SECONDS = 30 * 24 * 60 * 60; // 30 days

export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge: SESSION_MAX_AGE_SECONDS,
};

export interface SessionPayload {
  id: string;
  email: string;
  role: UserRole;
}

// Decoded token: the payload plus the standard JWT expiry (seconds since epoch).
export interface VerifiedSession extends SessionPayload {
  exp?: number;
}

function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not set');
  return secret;
}

export function signSession(payload: SessionPayload, expiresInSeconds: number = SESSION_MAX_AGE_SECONDS): string {
  const { id, email, role } = payload;
  return jwt.sign({ id, email, role }, getJwtSecret(), { expiresIn: expiresInSeconds });
}

// Seconds left until an existing session's original 30-day expiry. Used when re-issuing a token
// (e.g. after a role change) so the re-issue doesn't push the forced logout further out.
export function remainingSessionSeconds(session: VerifiedSession): number {
  if (!session.exp) return SESSION_MAX_AGE_SECONDS;
  return Math.max(1, Math.min(SESSION_MAX_AGE_SECONDS, session.exp - Math.floor(Date.now() / 1000)));
}

export class AuthError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export function getSession(req: NextRequest): VerifiedSession {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) {
    throw new AuthError('Missing or invalid session', 401);
  }
  try {
    return jwt.verify(token, getJwtSecret()) as VerifiedSession;
  } catch {
    throw new AuthError('Invalid or expired session', 401);
  }
}

export function requireAuth(req: NextRequest): SessionPayload {
  return getSession(req);
}

export function requireSuperAdmin(req: NextRequest): SessionPayload {
  const session = getSession(req);
  if (session.role !== 'superAdmin') {
    throw new AuthError('Forbidden', 403);
  }
  return session;
}

// Quiz hosting (Cytiva Day / Lab Essentials / Nitrosamines dashboards) is open to superAdmins and to the
// quiz-only "admin" role.
export function requireQuizHost(req: NextRequest): SessionPayload {
  const session = getSession(req);
  if (session.role !== 'superAdmin' && session.role !== 'admin') {
    throw new AuthError('Forbidden', 403);
  }
  return session;
}
