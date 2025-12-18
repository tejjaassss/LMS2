import mongoose from 'mongoose'

const HearingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  case: { type: mongoose.Schema.Types.ObjectId, ref: 'Case' },
  notes: { type: String },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true })

export default mongoose.model('Hearing', HearingSchema)
