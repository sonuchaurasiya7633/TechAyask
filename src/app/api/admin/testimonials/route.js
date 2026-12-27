import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Testimonial from '@/models/Testimonial';

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const item = await Testimonial.create({
      name: body.name,
      role: body.role,
      company: body.company,
      location: body.location || 'India',
      quote: body.quote,
      rating: Number(body.rating) || 5,
      projectType: body.projectType || 'Custom Software',
      verified: true,
    });
    return NextResponse.json({ testimonial: item }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
