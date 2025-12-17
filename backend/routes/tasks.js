import express from 'express'
import Task from '../models/Task.js'
import auth from '../middleware/auth.js'
import { body, validationResult } from 'express-validator'

const router = express.Router()

router.post('/', auth, [body('title').notEmpty().withMessage('Title required')], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
  try {
    const t = await Task.create(req.body)
    res.status(201).json(t)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

router.get('/', auth, async (req, res) => {
  try {
    const list = await Task.find().populate('assignedTo').sort({ dueDate: 1 })
    res.json(list)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const item = await Task.findById(req.params.id).populate('assignedTo')
    if (!item) return res.status(404).json({ error: 'Not found' })
    res.json(item)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.put('/:id', auth, async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) { res.status(400).json({ error: err.message }) }
})

router.delete('/:id', auth, async (req, res) => {
  try { await Task.findByIdAndDelete(req.params.id); res.json({ success: true }) } catch (err) { res.status(500).json({ error: err.message }) }
})

export default router
