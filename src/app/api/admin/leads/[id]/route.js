import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Lead from '@/models/Lead';

export async function PATCH(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();
    const updates = {};
    if (body.status) updates.status = body.status;
    if (typeof body.adminNotes === 'string') updates.adminNotes = body.adminNotes;
    const lead = await Lead.findByIdAndUpdate(id, updates, { new: true });
    if (!lead) return NextResponse.json({ message: 'Lead not found.' }, { status: 404 });
    return NextResponse.json({ lead });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    await Lead.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
