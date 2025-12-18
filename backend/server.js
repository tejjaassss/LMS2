import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/db.js';
import lawyersRouter from './routes/lawyers.js';
import clientsRouter from './routes/clients.js';
import casesRouter from './routes/cases.js';
import authRouter from './routes/auth.js';
import dashboardRouter from './routes/dashboard.js';
import tasksRouter from './routes/tasks.js';
import hearingsRouter from './routes/hearings.js';
import documentsRouter from './routes/documents.js';
import insightsRouter from './routes/insights.js';
import notificationsRouter from './routes/notifications.js';
import { initNotificationService } from './services/notificationService.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('Please set MONGO_URI in .env');
  process.exit(1);
}

connectDB(MONGO_URI);

app.use('/api/lawyers', lawyersRouter);
app.use('/api/clients', clientsRouter);
app.use('/api/cases', casesRouter);
app.use('/api/auth', authRouter);
app.use('/api/dashboard', dashboardRouter);
app.use('/api/tasks', tasksRouter);
app.use('/api/hearings', hearingsRouter);
app.use('/api/documents', documentsRouter);
app.use('/api/insights', insightsRouter);
app.use('/api/notifications', notificationsRouter);

app.get('/', (req, res) => res.send('Lawyer Management API running'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  // Initialize notification service
  initNotificationService();
});
