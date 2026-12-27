import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    title: { type: String, required: true, trim: true },
    shortDesc: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    deliverables: [{ type: String }],
    idealFor: { type: String, default: '' },
    timeline: { type: String, default: '2 – 6 Weeks' },
    icon: { type: String, default: 'Globe' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.Service || mongoose.model('Service', serviceSchema);
