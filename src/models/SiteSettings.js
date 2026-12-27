import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: 'main' },
    companyName: { type: String, default: 'techAyask' },
    tagline: { type: String, default: 'Build • Innovate • Grow' },
    contactEmail: { type: String, default: 'suraj@techayask.com' },
    contactPhone: { type: String, default: '+91 98765 43210' },
    headquarters: { type: String, default: 'India — Serving Clients Worldwide' },
    stats: {
      projectsDelivered: { type: String, default: '100%' },
      clientRetention: { type: String, default: '24/7' },
      uptimeSla: { type: String, default: '< 4 hrs' },
      avgResponseTime: { type: String, default: 'NDA' },
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);
