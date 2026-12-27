import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { connectDB } from './db';
import User from '@/models/User';

const getSecret = () =>
  process.env.JWT_SECRET || 'techayask_prod_jwt_secret_key_change_in_production_2026';

export const AUTH_COOKIE = 'techayask_token';

export function signToken(user) {
  return jwt.sign(
    { id: user._id.toString(), email: user.email, role: user.role },
    getSecret(),
    { expiresIn: '7d' }
  );
}

export function getCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production' && process.env.SECURE_COOKIE === '1',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  };
}

export async function getAuthUser(request) {
  try {
    await connectDB();
    let token = null;

    const authHeader = request?.headers?.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.slice(7).trim();
    }

    if (!token) {
      const cookieStore = await cookies();
      token = cookieStore.get(AUTH_COOKIE)?.value || null;
    }

    if (!token) return null;

    const decoded = jwt.verify(token, getSecret());
    const user = await User.findById(decoded.id).select('-password');
    return user || null;
  } catch {
    return null;
  }
}

export async function requireAdminUser(request) {
  const user = await getAuthUser(request);
  if (!user || user.role !== 'admin') return null;
  return user;
}
