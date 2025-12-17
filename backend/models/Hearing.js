import mongoose from 'mongoose'

const HearingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  case: { type: mongoose.Schema.Types.ObjectId, ref: 'Case' },
  notes: { type: String }
}, { timestamps: true })

export default mongoose.model('Hearing', HearingSchema)
