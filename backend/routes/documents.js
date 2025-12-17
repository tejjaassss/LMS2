import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import Document from '../models/Document.js'
import auth from '../middleware/auth.js'

const router = express.Router()

// Configure multer storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const clientId = req.body.clientId || 'general'
        const uploadPath = `uploads/${clientId}`

        // Create directory if it doesn't exist
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true })
        }
        cb(null, uploadPath)
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`
        cb(null, uniqueName)
    }
})

// File filter for allowed file types
const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/png',
        'image/jpg'
    ]

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true)
    } else {
        cb(new Error('Invalid file type. Only PDF, DOC, DOCX, JPG, PNG allowed'))
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
})

// Upload document
router.post('/upload', auth, upload.single('document'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' })
        }

        const { clientId, description } = req.body

        const doc = await Document.create({
            filename: req.file.originalname,
            storedName: req.file.filename,
            mimeType: req.file.mimetype,
            size: req.file.size,
            path: req.file.path,
            client: clientId,
            uploadedBy: req.user.id,
            description: description || ''
        })

        await doc.populate('client')
        res.status(201).json(doc)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// Get documents for a client
router.get('/client/:clientId', auth, async (req, res) => {
    try {
        const docs = await Document.find({ client: req.params.clientId })
            .populate('uploadedBy', 'name email')
            .sort({ createdAt: -1 })
        res.json(docs)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// View/Serve document (for preview) - No auth required for viewing with document ID
router.get('/:id/view', async (req, res) => {
    try {
        const doc = await Document.findById(req.params.id)
        if (!doc) return res.status(404).json({ error: 'Document not found' })

        res.sendFile(doc.path, { root: '.' })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// Download document
router.get('/:id/download', auth, async (req, res) => {
    try {
        const doc = await Document.findById(req.params.id)
        if (!doc) return res.status(404).json({ error: 'Document not found' })

        res.download(doc.path, doc.filename)
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

// Delete document
router.delete('/:id', auth, async (req, res) => {
    try {
        const doc = await Document.findById(req.params.id)
        if (!doc) return res.status(404).json({ error: 'Document not found' })

        // Delete file from filesystem
        if (fs.existsSync(doc.path)) {
            fs.unlinkSync(doc.path)
        }

        await Document.findByIdAndDelete(req.params.id)
        res.json({ success: true })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
