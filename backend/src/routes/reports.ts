import { Router, Response } from 'express';
import multer from 'multer';
import { AuthenticatedRequest } from '../middleware/auth';
import { extractFromDocument, analyzeMetrics, explainMetric, generateQuestions, isAIConfigured } from '../services/gemini.service';

const router = Router();

// File upload config
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'text/plain'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type'));
    }
  },
});

// GET /api/reports — List user's reports
router.get('/', async (req: AuthenticatedRequest, res: Response) => {
  try {
    // In production, query from Supabase with RLS
    res.json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch reports' });
  }
});

// POST /api/reports — Upload and process report
router.post('/', upload.single('file'), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ success: false, error: 'No file uploaded' });
    }

    if (!isAIConfigured()) {
      return res.status(503).json({
        success: false,
        error: 'AI service not configured. Please add GEMINI_API_KEY to your .env file.',
      });
    }

    // Step 1: Extract data from document using Gemini multimodal
    const extracted = await extractFromDocument(file.buffer, file.mimetype);

    // Step 2: Analyze the extracted metrics
    const analysis = await analyzeMetrics(extracted);

    // Step 3: Generate doctor questions
    const questions = await generateQuestions(extracted);

    // Combine into response
    const report = {
      id: `report-${Date.now()}`,
      user_id: req.userId,
      file_name: file.originalname,
      file_path: `uploads/${req.userId}/${file.originalname}`,
      report_type: extracted.report_type || 'Medical Report',
      report_date: extracted.report_date || new Date().toISOString().split('T')[0],
      processing_status: 'completed',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      metrics: (extracted.metrics || []).map((m: any, i: number) => ({
        id: `metric-${Date.now()}-${i}`,
        report_id: `report-${Date.now()}`,
        name: m.name,
        value: m.value,
        unit: m.unit,
        reference_min: m.reference_min,
        reference_max: m.reference_max,
        reference_text: m.reference_text,
        status: m.status,
        category: m.category,
        extraction_confidence: m.extraction_confidence,
        created_at: new Date().toISOString(),
      })),
      ai_analysis: {
        id: `analysis-${Date.now()}`,
        report_id: `report-${Date.now()}`,
        summary: analysis.summary,
        discussion_points: analysis.discussion_points || [],
        positive_findings: analysis.positive_findings || [],
        unclear_findings: analysis.unclear_findings || [],
        safety_notes: analysis.safety_notes || 'This analysis is informational. Consult a healthcare professional.',
        model_name: 'gemini-2.0-flash',
        created_at: new Date().toISOString(),
      },
      doctor_questions: (questions.questions || []).map((q: any, i: number) => ({
        id: `q-${Date.now()}-${i}`,
        report_id: `report-${Date.now()}`,
        question: q.question,
        category: q.category,
        created_at: new Date().toISOString(),
      })),
    };

    // In production, save to Supabase here
    res.json({ success: true, data: report });
  } catch (error: any) {
    console.error('Report processing error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process report. Please try again.',
      ...(process.env.NODE_ENV === 'development' && { details: error.message }),
    });
  }
});

// GET /api/reports/:id — Get specific report
router.get('/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    // In production, query from Supabase with RLS
    res.json({ success: true, data: null });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to fetch report' });
  }
});

// DELETE /api/reports/:id — Delete report
router.delete('/:id', async (req: AuthenticatedRequest, res: Response) => {
  try {
    // In production, delete from Supabase (RLS ensures ownership)
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to delete report' });
  }
});

// POST /api/reports/:id/analyze — Re-analyze a report
router.post('/:id/analyze', async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({ success: true, data: null });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Analysis failed' });
  }
});

// POST /api/reports/:id/explain — Explain a metric
router.post('/:id/explain', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { metric_name, level } = req.body;

    if (!isAIConfigured()) {
      return res.status(503).json({ success: false, error: 'AI service not configured' });
    }

    const explanation = await explainMetric(metric_name, '', '', null);
    res.json({ success: true, data: explanation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: 'Explanation failed' });
  }
});

// POST /api/reports/:id/questions — Generate doctor questions
router.post('/:id/questions', async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!isAIConfigured()) {
      return res.status(503).json({ success: false, error: 'AI service not configured' });
    }

    const questions = await generateQuestions(req.body);
    res.json({
      success: true,
      data: (questions.questions || []).map((q: any, i: number) => ({
        id: `q-${Date.now()}-${i}`,
        report_id: req.params.id,
        question: q.question,
        category: q.category,
        created_at: new Date().toISOString(),
      })),
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Question generation failed' });
  }
});

// POST /api/reports/compare — Compare two reports
router.post('/compare', async (req: AuthenticatedRequest, res: Response) => {
  try {
    res.json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Comparison failed' });
  }
});

export { router as reportRoutes };
