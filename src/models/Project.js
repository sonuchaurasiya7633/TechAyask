import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    clientName: { type: String, required: true, trim: true },
    clientPhone: { type: String, trim: true, default: '' },
    clientEmail: { type: String, trim: true, default: '' },
    service: { type: String, default: 'Business Website' },
    status: {
      type: String,
      enum: ['Kickoff', 'Design', 'In Progress', 'QA Review', 'Delivered', 'Maintenance'],
      default: 'Kickoff',
    },
    progress: { type: Number, min: 0, max: 100, default: 10 },
    totalAmount: { type: Number, default: 0 },
    paidAmount: { type: Number, default: 0 },
    assignedLead: { type: String, default: 'Udit Ranjan' },
    deadline: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.Project || mongoose.model('Project', projectSchema);
