import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    company: { type: String, trim: true, default: '' },
    service: { type: String, trim: true, default: 'Business Website' },
    budget: { type: String, trim: true, default: 'To be discussed' },
    timeline: { type: String, trim: true, default: 'Flexible' },
    ndaRequested: { type: Boolean, default: true },
    brief: { type: String, required: true, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ['New', 'Discovery', 'Proposal Sent', 'Negotiation', 'Won', 'Archived'],
      default: 'New',
    },
    adminNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model('Lead', leadSchema);
