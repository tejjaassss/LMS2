import express from 'express'
import CaseModel from '../models/Case.js'
import Client from '../models/Client.js'
import Task from '../models/Task.js'
import Hearing from '../models/Hearing.js'

const router = express.Router()

// GET /api/dashboard/summary
router.get('/summary', async (req, res) => {
  try {
    const activeCases = await CaseModel.countDocuments({ status: { $in: ['open', 'pending'] } })
    const totalClients = await Client.countDocuments()
    const now = new Date()
    const upcomingWindow = new Date()
    upcomingWindow.setDate(now.getDate() + 30)
    const upcomingHearings = await Hearing.find({ date: { $gte: now, $lte: upcomingWindow } }).sort({ date: 1 }).limit(5).populate('case')
    const upcomingCount = await Hearing.countDocuments({ date: { $gte: now } })
    const overdueTasks = await Task.countDocuments({ dueDate: { $lt: now }, completed: false })
    const recentCases = await CaseModel.find().sort({ updatedAt: -1 }).limit(5).populate('lawyer client')

    // Calculate this month's statistics
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
    const newClientsThisMonth = await Client.countDocuments({ createdAt: { $gte: startOfMonth } })
    const newCasesThisMonth = await CaseModel.countDocuments({ createdAt: { $gte: startOfMonth } })

    res.json({
      activeCases,
      totalClients,
      upcomingCount,
      upcomingHearings,
      overdueTasks,
      recentCases,
      newClientsThisMonth,
      newCasesThisMonth
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

export default router
