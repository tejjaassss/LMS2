import mongoose from 'mongoose';

const CaseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, default: 'open' },
  lawyer: { type: mongoose.Schema.Types.ObjectId, ref: 'Lawyer' },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
  openedAt: { type: Date, default: Date.now },
  closedAt: { type: Date },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

export default mongoose.model('Case', CaseSchema);
