import { Router, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// GET /api/trends
router.get('/', async (req: AuthenticatedRequest, res: Response) => {
  try {
    // In production, aggregate from Supabase
    res.json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch trends' });
  }
});

export { router as trendRoutes };
