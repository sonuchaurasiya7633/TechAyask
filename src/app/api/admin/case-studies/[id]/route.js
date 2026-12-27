import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import CaseStudy from '@/models/CaseStudy';
import { destroyCloudinaryAsset } from '@/lib/cloudinary';

export async function DELETE(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const existing = await CaseStudy.findByIdAndDelete(id);
    if (existing?.imagePublicId) await destroyCloudinaryAsset(existing.imagePublicId);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
