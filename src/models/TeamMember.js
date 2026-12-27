import mongoose from 'mongoose';

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    tag: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    image: { type: String, default: '/team/sonu-kumar.jpg' },
    imagePublicId: { type: String, default: '' },
    bio: { type: String, required: true, trim: true },
    skills: [{ type: String }],
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.TeamMember || mongoose.model('TeamMember', teamMemberSchema);
