import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Project from '@/models/Project';

export async function PATCH(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();
    const updates = { ...body };
    if (updates.progress !== undefined) updates.progress = Number(updates.progress);
    if (updates.totalAmount !== undefined) updates.totalAmount = Number(updates.totalAmount);
    if (updates.paidAmount !== undefined) updates.paidAmount = Number(updates.paidAmount);

    const project = await Project.findByIdAndUpdate(id, updates, { new: true });
    if (!project) return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    return NextResponse.json({ project });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    await Project.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
