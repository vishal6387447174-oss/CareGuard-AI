import { Router, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { chatWithAssistant, isAIConfigured } from '../services/gemini.service';

const router = Router();

// POST /api/assistant/chat
router.post('/chat', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { message, conversation_id, report_id } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ success: false, error: 'Message is required' });
    }

    if (!isAIConfigured()) {
      return res.json({
        success: true,
        data: {
          conversation_id: conversation_id || `conv-${Date.now()}`,
          response: {
            id: `msg-${Date.now()}`,
            conversation_id: conversation_id || `conv-${Date.now()}`,
            role: 'assistant',
            content: 'AI service is not configured. Please add your GEMINI_API_KEY to the .env file to enable the AI assistant.',
            created_at: new Date().toISOString(),
          },
        },
      });
    }

    const responseText = await chatWithAssistant(message, null, []);

    res.json({
      success: true,
      data: {
        conversation_id: conversation_id || `conv-${Date.now()}`,
        response: {
          id: `msg-${Date.now()}`,
          conversation_id: conversation_id || `conv-${Date.now()}`,
          role: 'assistant',
          content: responseText,
          created_at: new Date().toISOString(),
        },
      },
    });
  } catch (error: any) {
    console.error('Assistant error:', error);
    res.status(500).json({ success: false, error: 'Assistant is temporarily unavailable' });
  }
});

export { router as assistantRoutes };
