import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Service from '@/models/Service';

export async function PATCH(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();
    const updates = { ...body };
    if (typeof updates.deliverables === 'string') {
      updates.deliverables = updates.deliverables
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    }
    const service = await Service.findByIdAndUpdate(id, updates, { new: true });
    if (!service) return NextResponse.json({ message: 'Service not found.' }, { status: 404 });
    return NextResponse.json({ service });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    await Service.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
