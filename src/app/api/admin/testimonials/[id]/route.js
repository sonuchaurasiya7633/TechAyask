import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Testimonial from '@/models/Testimonial';

export async function DELETE(request, { params }) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const { id } = await params;
    await Testimonial.findByIdAndDelete(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
