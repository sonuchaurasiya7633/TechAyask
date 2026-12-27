import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import TeamMember from '@/models/TeamMember';
import { destroyCloudinaryAsset } from '@/lib/cloudinary';

export async function PATCH(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();
    const existing = await TeamMember.findById(id);
    if (!existing) return NextResponse.json({ message: 'Team member not found.' }, { status: 404 });

    if (body.imagePublicId && existing.imagePublicId && body.imagePublicId !== existing.imagePublicId) {
      await destroyCloudinaryAsset(existing.imagePublicId);
    }

    const updates = { ...body };
    if (typeof updates.skills === 'string') {
      updates.skills = updates.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }

    const member = await TeamMember.findByIdAndUpdate(id, updates, { new: true });
    return NextResponse.json({ member });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const existing = await TeamMember.findByIdAndDelete(id);
    if (existing?.imagePublicId) await destroyCloudinaryAsset(existing.imagePublicId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
