import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Project from '@/models/Project';

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const project = await Project.create({
      title: body.title,
      clientName: body.clientName,
      clientPhone: body.clientPhone || '',
      clientEmail: body.clientEmail || '',
      service: body.service || 'Business Website',
      status: body.status || 'Kickoff',
      progress: Number(body.progress) || 10,
      totalAmount: Number(body.totalAmount) || 0,
      paidAmount: Number(body.paidAmount) || 0,
      assignedLead: body.assignedLead || 'Udit Ranjan',
      deadline: body.deadline || '',
      liveUrl: body.liveUrl || '',
      notes: body.notes || '',
    });
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
