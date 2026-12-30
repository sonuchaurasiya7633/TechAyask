import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import Lead from '@/models/Lead';
import {
  getClientIp,
  checkRateLimit,
  sanitizeText,
  detectLeadSpam,
  isAllowedOrigin,
} from '@/lib/security';

export async function POST(request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ message: 'Forbidden origin.' }, { status: 403 });
    }

    const ip = getClientIp(request);
    const limit = checkRateLimit({
      key: `lead:${ip}`,
      max: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!limit.allowed) {
      return NextResponse.json(
        {
          message: `Too many requests. Please wait ${Math.ceil(limit.retryAfterSec / 60)} minutes or call us directly.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160).toLowerCase();
    const phone = sanitizeText(body.phone, 32);
    const company = sanitizeText(body.company, 120);
    const service = sanitizeText(body.service || 'Website / Software', 100);
    const budget = sanitizeText(body.budget || 'To be discussed', 80);
    const timeline = sanitizeText(body.timeline || 'Flexible', 80);
    const rawBrief = sanitizeText(body.brief, 1200);
    const brief = rawBrief || `Quick callback request for ${service}`;
    const ndaRequested = body.ndaRequested !== false;

    // Silent anti-spam verification (bots get a fake 200 OK without polluting CRM)
    const spamCheck = detectLeadSpam({
      name,
      email,
      phone,
      brief: rawBrief,
      honeypot: body.company_website || body._hp,
      startedAt: body._startedAt,
    });

    if (spamCheck.isSpam) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: `TA-${Date.now().toString(36).slice(-6).toUpperCase()}`,
          message: 'Thank you! Your inquiry has been received.',
        },
        { status: 201 }
      );
    }

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneDigits = phone.replace(/\D/g, '');
    const validPhone = phoneDigits.length >= 7 && phoneDigits.length <= 15;

    if (!name || name.length < 2 || (!validPhone && !validEmail)) {
      return NextResponse.json(
        { message: 'Please enter your name and a valid phone number or email.' },
        { status: 400 }
      );
    }

    const safeEmail = validEmail
      ? email
      : `${phoneDigits || 'lead'}@phone.techayask.local`;

    await connectDB();

    if (mongoose.connection.readyState !== 1) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: `TA-${Date.now().toString(36).slice(-6).toUpperCase()}`,
          message: 'Thank you! Our team will call or message you within 4 business hours.',
        },
        { status: 201 }
      );
    }

    const lead = await Lead.create({
      name,
      email: safeEmail,
      phone,
      company,
      service,
      budget,
      timeline,
      ndaRequested,
      brief,
      source: 'Website Form',
    });

    return NextResponse.json(
      {
        ok: true,
        referenceId: `TA-${lead._id.toString().slice(-6).toUpperCase()}`,
        message: 'Inquiry received! Our team will respond within 4 business hours.',
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Lead error:', err);
    return NextResponse.json(
      { message: 'Could not submit inquiry. Please try again.' },
      { status: 500 }
    );
  }
}
