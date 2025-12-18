import express from 'express'
import Hearing from '../models/Hearing.js'
import auth from '../middleware/auth.js'
import { body, validationResult } from 'express-validator'

const router = express.Router()

router.post('/', auth, [body('title').notEmpty(), body('date').notEmpty()], async (req, res) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
  try {
    // Sanitize the case field - convert empty string to undefined
    const data = { ...req.body, user: req.user.id }
    if (!data.case || data.case === '') {
      delete data.case
    }
    const h = await Hearing.create(data)
    res.status(201).json(h)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.get('/', auth, async (req, res) => {
  try {
    const list = await Hearing.find({ user: req.user.id }).sort({ date: 1 }).populate('case')
    res.json(list)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.get('/:id', auth, async (req, res) => {
  try {
    const item = await Hearing.findOne({ _id: req.params.id, user: req.user.id }).populate('case')
    if (!item) return res.status(404).json({ error: 'Not found' })
    res.json(item)
  } catch (err) { res.status(500).json({ error: err.message }) }
})

router.put('/:id', auth, async (req, res) => {
  try {
    // Sanitize the case field - convert empty string to undefined (same as POST route)
    const data = { ...req.body }
    if (!data.case || data.case === '') {
      delete data.case
    }
    const updated = await Hearing.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      data,
      { new: true }
    )
    if (!updated) return res.status(404).json({ error: 'Not found or unauthorized' })
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const deleted = await Hearing.findOneAndDelete({ _id: req.params.id, user: req.user.id })
    if (!deleted) return res.status(404).json({ error: 'Not found or unauthorized' })
    res.json({ success: true })
  } catch (err) { res.status(500).json({ error: err.message }) }
})

export default router
