import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import TeamMember from '@/models/TeamMember';

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const skills = Array.isArray(body.skills)
      ? body.skills
      : String(body.skills || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    const count = await TeamMember.countDocuments();
    const member = await TeamMember.create({
      name: body.name,
      tag: body.tag,
      role: body.role,
      image: body.image || '/team/sonu-kumar.jpg',
      imagePublicId: body.imagePublicId || '',
      bio: body.bio,
      skills,
      order: body.order !== undefined ? Number(body.order) : count,
    });
    return NextResponse.json({ member }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
