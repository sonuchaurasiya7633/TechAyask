import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import CaseStudy from '@/models/CaseStudy';
import Testimonial from '@/models/Testimonial';
import SiteSettings from '@/models/SiteSettings';
import TeamMember from '@/models/TeamMember';
import Service from '@/models/Service';
import { FALLBACK_BOOTSTRAP } from '@/data/companyData';

export const dynamic = 'force-dynamic';

export async function GET() {
  await connectDB();
  if (mongoose.connection.readyState !== 1) {
    return NextResponse.json({ ...FALLBACK_BOOTSTRAP, previewMode: true });
  }

  try {
    const [settings, caseStudies, testimonials, teamMembers, services] = await Promise.all([
      SiteSettings.findOne({ key: 'main' }).lean(),
      CaseStudy.find().sort({ featured: -1, createdAt: -1 }).lean(),
      Testimonial.find({ verified: true }).sort({ createdAt: -1 }).lean(),
      TeamMember.find().sort({ order: 1, createdAt: 1 }).lean(),
      Service.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    return NextResponse.json({
      settings: settings || FALLBACK_BOOTSTRAP.settings,
      caseStudies: caseStudies.length ? caseStudies : FALLBACK_BOOTSTRAP.caseStudies,
      testimonials: testimonials.length ? testimonials : FALLBACK_BOOTSTRAP.testimonials,
      teamMembers: teamMembers.length ? teamMembers : FALLBACK_BOOTSTRAP.teamMembers,
      services: services.length ? services : FALLBACK_BOOTSTRAP.services,
    });
  } catch (err) {
    console.error('Bootstrap error:', err);
    return NextResponse.json({ ...FALLBACK_BOOTSTRAP, previewMode: true });
  }
}
