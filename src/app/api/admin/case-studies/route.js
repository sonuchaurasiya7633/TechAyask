import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import CaseStudy from '@/models/CaseStudy';

export async function POST(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const body = await request.json();
    const title = String(body.title || '').trim();
    const slug =
      String(body.slug || title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') +
      '-' +
      Date.now().toString().slice(-4);

    const techStack = Array.isArray(body.techStack)
      ? body.techStack
      : String(body.techStack || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);

    const cs = await CaseStudy.create({
      slug,
      title,
      client: body.client || 'Business Client',
      industry: body.industry || 'E-Commerce & Retail',
      category: body.category || 'Web Application',
      summary: body.summary || '',
      challenge: body.challenge || '',
      solution: body.solution || '',
      image: body.image || '',
      imagePublicId: body.imagePublicId || '',
      metrics: body.metrics || [
        { label: 'Delivery', value: body.duration || '6 Weeks' },
        { label: 'Mobile Ready', value: '100%' },
      ],
      techStack,
      duration: body.duration || '8 Weeks',
      featured: body.featured !== false,
    });
    return NextResponse.json({ caseStudy: cs }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ message: err.message }, { status: 400 });
  }
}
