import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Lead from '@/models/Lead';
import TeamMember from '@/models/TeamMember';
import Service from '@/models/Service';
import CaseStudy from '@/models/CaseStudy';
import Testimonial from '@/models/Testimonial';
import SiteSettings from '@/models/SiteSettings';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const admin = await requireAdminUser(request);
  if (!admin) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  try {
    const [leads, teamMembers, services, caseStudies, testimonials, settings] = await Promise.all([
      Lead.find().sort({ createdAt: -1 }).lean(),
      TeamMember.find().sort({ order: 1, createdAt: 1 }).lean(),
      Service.find().sort({ order: 1, createdAt: 1 }).lean(),
      CaseStudy.find().sort({ createdAt: -1 }).lean(),
      Testimonial.find().sort({ createdAt: -1 }).lean(),
      SiteSettings.findOne({ key: 'main' }).lean(),
    ]);

    return NextResponse.json({
      stats: {
        totalLeads: leads.length,
        newLeads: leads.filter((l) => l.status === 'New').length,
        teamCount: teamMembers.length,
        serviceCount: services.length,
        publishedCases: caseStudies.length,
        reviewCount: testimonials.length,
      },
      leads,
      teamMembers,
      services,
      caseStudies,
      testimonials,
      settings,
    });
  } catch (err) {
    console.error('CMS overview error:', err);
    return NextResponse.json({ message: 'Failed to load CMS data.' }, { status: 500 });
  }
}
