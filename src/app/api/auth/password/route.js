import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import User from '@/models/User';

export async function PUT(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const currentPassword = String(body.currentPassword || '');
    const newPassword = String(body.newPassword || '');

    if (newPassword.length < 8) {
      return NextResponse.json(
        { message: 'New password must be at least 8 characters.' },
        { status: 400 }
      );
    }

    const user = await User.findById(admin._id);
    if (!user || !(await user.comparePassword(currentPassword))) {
      return NextResponse.json({ message: 'Current password is incorrect.' }, { status: 401 });
    }

    user.password = newPassword;
    await user.save();
    return NextResponse.json({ ok: true, message: 'CMS password updated successfully.' });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}
