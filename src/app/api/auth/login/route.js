import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { AUTH_COOKIE, getCookieOptions, signToken } from '@/lib/auth';

export async function POST(request) {
  try {
    await connectDB();
    if (mongoose.connection.readyState !== 1) {
      return NextResponse.json(
        { message: 'Database unavailable. Check MONGODB_URI / IP whitelist.' },
        { status: 503 }
      );
    }

    const body = await request.json();
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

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
