import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Lead from '@/models/Lead';

export async function PATCH(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();

    const lead = await Lead.findById(id);
    if (!lead) return NextResponse.json({ message: 'Lead not found.' }, { status: 404 });

    const fields = [
      'name',
      'email',
      'phone',
      'company',
      'service',
      'budget',
      'timeline',
      'status',
      'priority',
      'assignedTo',
      'followUpDate',
      'adminNotes',
    ];
    for (const f of fields) {
      if (body[f] !== undefined) lead[f] = body[f];
    }
    if (body.dealValue !== undefined) lead.dealValue = Number(body.dealValue) || 0;

    if (body.newActivity && String(body.newActivity).trim()) {
      lead.activities.unshift({
        text: String(body.newActivity).trim(),
        author: admin.name || 'Admin',
        createdAt: new Date(),
      });
    }

    await lead.save();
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
