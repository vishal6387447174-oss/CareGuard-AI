import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { reportRoutes } from './routes/reports';
import { assistantRoutes } from './routes/assistant';
import { emergencyRoutes } from './routes/emergency';
import { dashboardRoutes } from './routes/dashboard';
import { trendRoutes } from './routes/trends';
import { errorHandler } from './middleware/errorHandler';
import { authMiddleware } from './middleware/auth';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? process.env.FRONTEND_URL
    : ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
}));
app.use(express.json({ limit: '50mb' }));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'CareGuard AI API', timestamp: new Date().toISOString() });
});

// Routes (auth middleware applied per route group)
app.use('/api/reports', authMiddleware, reportRoutes);
app.use('/api/assistant', authMiddleware, assistantRoutes);
app.use('/api/emergency', authMiddleware, emergencyRoutes);
app.use('/api/dashboard', authMiddleware, dashboardRoutes);
app.use('/api/trends', authMiddleware, trendRoutes);

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`\n🛡️  CareGuard AI API running on http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);

  if (!process.env.GEMINI_API_KEY) {
    console.warn('⚠️  GEMINI_API_KEY not set — AI features will use fallback responses');
  }
  if (!process.env.VITE_SUPABASE_URL) {
    console.warn('⚠️  Supabase not configured — running in demo mode');
  }
});

export default app;
