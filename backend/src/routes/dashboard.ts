import { Router, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// GET /api/dashboard/stats
router.get('/stats', async (req: AuthenticatedRequest, res: Response) => {
  try {
    // In production, aggregate from Supabase
    res.json({
      success: true,
      data: {
        total_reports: 0,
        needs_discussion: 0,
        within_range: 0,
        last_analysis_date: null,
        last_analysis_type: null,
        completeness_score: 0,
        attention_items: 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch dashboard stats' });
  }
});

export { router as dashboardRoutes };
