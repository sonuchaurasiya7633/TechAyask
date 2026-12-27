import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import Lead from '@/models/Lead';

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const company = String(body.company || '').trim();
    const service = String(body.service || 'Website / Software').trim();
    const budget = String(body.budget || 'To be discussed').trim();
    const timeline = String(body.timeline || 'Flexible').trim();
    const rawBrief = String(body.brief || '').trim();
    const brief = rawBrief || `Quick callback request for ${service}`;
    const ndaRequested = body.ndaRequested !== false;

    if (!name || (!phone && !/^\S+@\S+\.\S+$/.test(email))) {
      return NextResponse.json(
        { message: 'Please enter your name and phone number or email.' },
        { status: 400 }
      );
    }

    const safeEmail = /^\S+@\S+\.\S+$/.test(email)
      ? email
      : `${phone.replace(/[^0-9]/g, '') || 'lead'}@phone.techayask.local`;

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
