import mongoose from 'mongoose';

const caseStudySchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    client: { type: String, required: true, trim: true },
    industry: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    challenge: { type: String, required: true, trim: true },
    solution: { type: String, required: true, trim: true },
    metrics: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    techStack: [{ type: String }],
    image: { type: String, default: '' },
    imagePublicId: { type: String, default: '' },
    duration: { type: String, default: '8 Weeks' },
    accentColor: { type: String, default: '#5CE614' },
    featured: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.CaseStudy || mongoose.model('CaseStudy', caseStudySchema);
