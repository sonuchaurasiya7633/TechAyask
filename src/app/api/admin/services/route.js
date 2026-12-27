import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Service from '@/models/Service';

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const title = String(body.title || '').trim();
    const slug =
      String(body.slug || title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
      '-' +
      Date.now().toString().slice(-3);

    const deliverables = Array.isArray(body.deliverables)
      ? body.deliverables
      : String(body.deliverables || '')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);

    const count = await Service.countDocuments();
    const service = await Service.create({
      slug,
      title,
      shortDesc: body.shortDesc,
      description: body.description || body.shortDesc,
      deliverables,
      idealFor: body.idealFor || '',
      timeline: body.timeline || '2 – 6 Weeks',
      icon: body.icon || 'Globe',
      order: count,
    });
    return NextResponse.json({ service }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
