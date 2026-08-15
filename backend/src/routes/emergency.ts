import { Router, Response } from 'express';
import { AuthenticatedRequest } from '../middleware/auth';
import { screenSymptoms, isAIConfigured } from '../services/gemini.service';

const router = Router();

// POST /api/emergency/screen
router.post('/screen', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { symptoms } = req.body;

    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({ success: false, error: 'Symptoms are required' });
    }

    // Critical symptoms that always trigger emergency response
    const criticalSymptoms = ['chest_pain', 'breathing', 'consciousness', 'stroke', 'severe_bleeding', 'allergic_reaction'];
    const hasCritical = symptoms.some((s: string) => criticalSymptoms.includes(s));

    if (hasCritical) {
      // Don't wait for AI — immediate response for critical symptoms
      return res.json({
        success: true,
        data: {
          severity: 'critical',
          guidance: 'Based on the symptoms you selected, this may require immediate professional medical attention. Please contact emergency services or go to your nearest emergency department immediately.',
          action: 'CALL_EMERGENCY',
        },
      });
    }

    if (isAIConfigured()) {
      const result = await screenSymptoms(symptoms);
      return res.json({ success: true, data: result });
    }

    // Fallback
    res.json({
      success: true,
      data: {
        severity: 'moderate',
        guidance: 'The symptoms you described may benefit from professional medical evaluation. Please contact your healthcare provider for proper assessment.',
        action: 'CONTACT_PROVIDER',
      },
    });
  } catch (error: any) {
    console.error('Emergency screening error:', error);
    // Always provide a safe fallback in emergency scenarios
    res.json({
      success: true,
      data: {
        severity: 'serious',
        guidance: 'We could not complete the screening. If you are experiencing symptoms that concern you, please contact your healthcare provider or emergency services immediately.',
        action: 'CONTACT_PROVIDER',
      },
    });
  }
});

export { router as emergencyRoutes };
