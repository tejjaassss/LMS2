import mongoose from 'mongoose'

const DocumentSchema = new mongoose.Schema({
    filename: { type: String, required: true },
    storedName: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'Client', required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    description: { type: String },
    path: { type: String, required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true })

export default mongoose.model('Document', DocumentSchema)
