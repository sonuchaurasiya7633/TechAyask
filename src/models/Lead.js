import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    author: { type: String, default: 'Admin' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    company: { type: String, trim: true, default: '' },
    service: { type: String, trim: true, default: 'Business Website' },
    budget: { type: String, trim: true, default: 'To be discussed' },
    timeline: { type: String, trim: true, default: 'Flexible' },
    dealValue: { type: Number, default: 0 },
    priority: {
      type: String,
      enum: ['Hot', 'Warm', 'Normal'],
      default: 'Warm',
    },
    assignedTo: { type: String, default: 'Suraj Kumar' },
    followUpDate: { type: String, default: '' },
    source: { type: String, default: 'Website' },
    ndaRequested: { type: Boolean, default: true },
    brief: { type: String, required: true, trim: true, maxlength: 5000 },
    status: {
      type: String,
      enum: ['New', 'Discovery', 'Proposal Sent', 'Negotiation', 'Won', 'Lost', 'Archived'],
      default: 'New',
    },
    adminNotes: { type: String, default: '' },
    activities: [activitySchema],
  },
  { timestamps: true }
);

export default mongoose.models.Lead || mongoose.model('Lead', leadSchema);
