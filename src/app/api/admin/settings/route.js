import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import SiteSettings from '@/models/SiteSettings';

export async function PUT(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const settings = await SiteSettings.findOneAndUpdate(
      { key: 'main' },
      { $set: body },
      { new: true, upsert: true }
    );
    return NextResponse.json({ settings });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
