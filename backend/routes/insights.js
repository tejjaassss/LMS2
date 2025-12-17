import express from 'express'
import CaseModel from '../models/Case.js'
import Client from '../models/Client.js'

const router = express.Router()

// GET /api/insights/monthly
router.get('/monthly', async (req, res) => {
    try {
        const now = new Date()
        const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1)

        // Aggregate new clients by month
        const clientsByMonth = await Client.aggregate([
            {
                $match: {
                    createdAt: { $gte: sixMonthsAgo }
                }
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 }
            }
        ])

        // Aggregate new cases by month
        const casesByMonth = await CaseModel.aggregate([
            {
                $match: {
                    createdAt: { $gte: sixMonthsAgo }
                }
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$createdAt' },
                        month: { $month: '$createdAt' }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 }
            }
        ])

        // Format the data
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

        // Create array for last 6 months
        const months = []
        for (let i = 5; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
            months.push({
                year: date.getFullYear(),
                month: date.getMonth() + 1,
                name: monthNames[date.getMonth()],
                clients: 0,
                cases: 0
            })
        }

        // Fill in actual data
        clientsByMonth.forEach(item => {
            const monthData = months.find(m => m.year === item._id.year && m.month === item._id.month)
            if (monthData) monthData.clients = item.count
        })

        casesByMonth.forEach(item => {
            const monthData = months.find(m => m.year === item._id.year && m.month === item._id.month)
            if (monthData) monthData.cases = item.count
        })

        res.json({ months })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

export default router
