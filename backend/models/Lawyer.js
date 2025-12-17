import mongoose from 'mongoose';

const LawyerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  phone: { type: String },
  specialization: { type: String },
  notes: { type: String }
}, { timestamps: true });

export default mongoose.model('Lawyer', LawyerSchema);
