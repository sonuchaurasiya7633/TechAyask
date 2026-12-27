import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import CaseStudy from '@/models/CaseStudy';
import { destroyCloudinaryAsset } from '@/lib/cloudinary';

export async function PATCH(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    const body = await request.json();
    const existing = await CaseStudy.findById(id);
    if (!existing) return NextResponse.json({ message: 'Case study not found.' }, { status: 404 });

    if (body.imagePublicId && existing.imagePublicId && body.imagePublicId !== existing.imagePublicId) {
      await destroyCloudinaryAsset(existing.imagePublicId);
    }

    const cs = await CaseStudy.findByIdAndUpdate(id, body, { new: true });
    return NextResponse.json({ caseStudy: cs });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}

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
