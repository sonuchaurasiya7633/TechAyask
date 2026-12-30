import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { AUTH_COOKIE, getCookieOptions, signToken } from '@/lib/auth';
import { getClientIp, checkRateLimit, sanitizeText } from '@/lib/security';

export async function POST(request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit({
      key: `cms-login:${ip}`,
      max: 7,
      windowMs: 15 * 60 * 1000,
    });

    if (!limit.allowed) {
      return NextResponse.json(
        {
          message: `Too many login attempts. Please wait ${Math.ceil(limit.retryAfterSec / 60)} minutes and try again.`,
        },
        { status: 429 }
      );
    }

    await connectDB();
    if (mongoose.connection.readyState !== 1) {
      return NextResponse.json(
        { message: 'Service temporarily unavailable. Please try again shortly.' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const email = sanitizeText(body.email, 160).toLowerCase();
    const password = String(body.password || '').slice(0, 128);

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
    }

    const user = await User.findOne({ email, role: 'admin' });
    if (!user || !(await user.comparePassword(password))) {
      return NextResponse.json({ message: 'Invalid CMS email or password.' }, { status: 401 });
    }

    const token = signToken(user);
    const res = NextResponse.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        company: user.company,
        role: user.role,
      },
    });
    res.cookies.set(AUTH_COOKIE, token, getCookieOptions());
    return res;
  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json({ message: 'Unable to sign in right now.' }, { status: 500 });
  }
}
