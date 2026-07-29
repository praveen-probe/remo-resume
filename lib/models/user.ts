import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true },
    name: { type: String },
    avatar: { type: String },
    linkedin: { type: String },
    github: { type: String }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model('User', UserSchema);
