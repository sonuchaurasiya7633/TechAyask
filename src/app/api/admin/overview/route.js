import { NextResponse } from 'next/server';
import { requireAdminUser } from '@/lib/auth';
import Lead from '@/models/Lead';
import Project from '@/models/Project';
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
    const [leads, projects, teamMembers, services, caseStudies, testimonials, settings] =
      await Promise.all([
        Lead.find().sort({ createdAt: -1 }).lean(),
        Project.find().sort({ updatedAt: -1 }).lean(),
        TeamMember.find().sort({ order: 1, createdAt: 1 }).lean(),
        Service.find().sort({ order: 1, createdAt: 1 }).lean(),
        CaseStudy.find().sort({ createdAt: -1 }).lean(),
        Testimonial.find().sort({ createdAt: -1 }).lean(),
        SiteSettings.findOne({ key: 'main' }).lean(),
      ]);

    const pipelineValue = leads
      .filter((l) => !['Lost', 'Archived'].includes(l.status))
      .reduce((sum, l) => sum + (Number(l.dealValue) || 0), 0);

    const wonLeads = leads.filter((l) => l.status === 'Won').length;
    const totalContracted = projects.reduce((s, p) => s + (Number(p.totalAmount) || 0), 0);
    const totalCollected = projects.reduce((s, p) => s + (Number(p.paidAmount) || 0), 0);

    return NextResponse.json({
      stats: {
        totalLeads: leads.length,
        newLeads: leads.filter((l) => l.status === 'New').length,
        hotLeads: leads.filter((l) => l.priority === 'Hot' && l.status !== 'Won').length,
        wonLeads,
        conversionRate: leads.length ? Math.round((wonLeads / leads.length) * 100) : 0,
        pipelineValue,
        activeProjects: projects.filter((p) => p.status !== 'Delivered').length,
        totalContracted,
        totalCollected,
        pendingReceivables: Math.max(0, totalContracted - totalCollected),
        teamCount: teamMembers.length,
        serviceCount: services.length,
        publishedCases: caseStudies.length,
        reviewCount: testimonials.length,
      },
      leads,
      projects,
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
