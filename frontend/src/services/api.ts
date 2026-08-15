import type {
  Report, AIAnalysis, DoctorQuestion,
  MetricExplanation, MetricTrend, ReportComparison,
  DashboardStats, ApiResponse, Message
} from '../types';
import { demoReports, demoDashboardStats, demoTrends, demoComparison } from '../data/demo';

const API_BASE = '/api';

// Check if we're in demo mode
const isDemoMode = () => {
  const user = localStorage.getItem('careguard-demo');
  return user === 'true' || !import.meta.env.VITE_SUPABASE_URL;
};

async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return {
        success: false,
        error: error.message || `Request failed with status ${response.status}`,
      };
    }

    const data = await response.json();
    return data;
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Network error',
    };
  }
}

// ============================================
// Reports API
// ============================================

export async function getReports(): Promise<ApiResponse<Report[]>> {
  if (isDemoMode()) {
    return { success: true, data: demoReports };
  }
  return fetchAPI<Report[]>('/reports');
}

export async function getReport(id: string): Promise<ApiResponse<Report>> {
  if (isDemoMode()) {
    const report = demoReports.find(r => r.id === id);
    if (report) return { success: true, data: report };
    return { success: false, error: 'Report not found' };
  }
  return fetchAPI<Report>(`/reports/${id}`);
}

export async function uploadReport(file: File): Promise<ApiResponse<Report>> {
  if (isDemoMode()) {
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    return { success: true, data: demoReports[0] };
  }

  const formData = new FormData();
  formData.append('file', file);

  try {
    const response = await fetch(`${API_BASE}/reports`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return { success: false, error: error.message || 'Upload failed' };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Upload failed',
    };
  }
}

export async function deleteReport(id: string): Promise<ApiResponse<void>> {
  if (isDemoMode()) {
    return { success: true };
  }
  return fetchAPI<void>(`/reports/${id}`, { method: 'DELETE' });
}

// ============================================
// AI Analysis API
// ============================================

export async function analyzeReport(reportId: string): Promise<ApiResponse<AIAnalysis>> {
  if (isDemoMode()) {
    await new Promise(resolve => setTimeout(resolve, 3000));
    const report = demoReports.find(r => r.id === reportId);
    return { success: true, data: report?.ai_analysis };
  }
  return fetchAPI<AIAnalysis>(`/reports/${reportId}/analyze`, { method: 'POST' });
}

export async function explainMetric(
  reportId: string,
  metricName: string,
  level: 'simple' | 'detailed' | 'doctor'
): Promise<ApiResponse<MetricExplanation>> {
  if (isDemoMode()) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return {
      success: true,
      data: {
        simple: `${metricName} is a measurement commonly included in health reports. Your report shows a specific value for this measurement. The reference range listed in your report helps indicate where your value falls. Please discuss this result with your healthcare professional for personalized interpretation.`,
        detailed: `${metricName} is a clinical measurement that healthcare professionals use as one of many data points when evaluating health. Your report includes this value along with a reference range from the testing laboratory. Reference ranges can vary between laboratories and may not account for individual factors such as age, medications, or other conditions. A single measurement should be interpreted by a qualified healthcare professional in the context of your complete health picture.`,
        doctor_questions: [
          `What does my ${metricName} result mean in the context of my overall health?`,
          `Should this ${metricName} value be monitored over time?`,
          `Are there any factors that could have affected this result?`,
          `Do I need any follow-up testing based on this result?`,
        ],
      },
    };
  }
  return fetchAPI<MetricExplanation>(`/reports/${reportId}/explain`, {
    method: 'POST',
    body: JSON.stringify({ metric_name: metricName, level }),
  });
}

export async function generateDoctorQuestions(
  reportId: string
): Promise<ApiResponse<DoctorQuestion[]>> {
  if (isDemoMode()) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const report = demoReports.find(r => r.id === reportId);
    return { success: true, data: report?.doctor_questions || [] };
  }
  return fetchAPI<DoctorQuestion[]>(`/reports/${reportId}/questions`, { method: 'POST' });
}

// ============================================
// Dashboard API
// ============================================

export async function getDashboardStats(): Promise<ApiResponse<DashboardStats>> {
  if (isDemoMode()) {
    return { success: true, data: demoDashboardStats };
  }
  return fetchAPI<DashboardStats>('/dashboard/stats');
}

// ============================================
// Trends API
// ============================================

export async function getMetricTrends(metricName?: string): Promise<ApiResponse<MetricTrend[]>> {
  if (isDemoMode()) {
    if (metricName) {
      const trend = demoTrends.find(t => t.metric_name === metricName);
      return { success: true, data: trend ? [trend] : [] };
    }
    return { success: true, data: demoTrends };
  }
  const query = metricName ? `?metric=${encodeURIComponent(metricName)}` : '';
  return fetchAPI<MetricTrend[]>(`/trends${query}`);
}

// ============================================
// Compare API
// ============================================

export async function compareReports(
  reportIdA: string,
  reportIdB: string
): Promise<ApiResponse<ReportComparison[]>> {
  if (isDemoMode()) {
    return { success: true, data: demoComparison };
  }
  return fetchAPI<ReportComparison[]>('/reports/compare', {
    method: 'POST',
    body: JSON.stringify({ report_a: reportIdA, report_b: reportIdB }),
  });
}

// ============================================
// AI Assistant API
// ============================================

export async function sendAssistantMessage(
  conversationId: string | null,
  message: string,
  reportId?: string
): Promise<ApiResponse<{ conversation_id: string; response: Message }>> {
  if (isDemoMode()) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const responses: Record<string, string> = {
      default: "Based on the information in your uploaded report, I can help explain the values shown. Remember that all interpretations should be discussed with your healthcare professional for personalized guidance. What specific aspect of your report would you like me to explain?",
      explain: "Your report contains several measurements with their reference ranges. The reference ranges shown are from the testing laboratory and help indicate where your values fall relative to the laboratory's expected ranges. Values outside these ranges don't automatically indicate a health concern — they are data points that your healthcare professional can interpret in context.",
      doctor: "Here are some questions you might consider discussing with your healthcare professional:\n\n1. Can you help me understand what my overall results mean?\n2. Are there any values that need follow-up testing?\n3. How do these results compare to my previous tests?\n4. Are there lifestyle changes that might help improve any of these values?\n5. When should I schedule my next check-up?",
      changes: "Looking at your uploaded reports, I can identify the numerical changes between measurements. However, determining whether these changes are clinically significant requires professional interpretation that accounts for your individual health context, medications, and other factors.",
    };

    const lowerMsg = message.toLowerCase();
    let response = responses.default;
    if (lowerMsg.includes('explain') || lowerMsg.includes('mean')) response = responses.explain;
    if (lowerMsg.includes('doctor') || lowerMsg.includes('question') || lowerMsg.includes('ask')) response = responses.doctor;
    if (lowerMsg.includes('change') || lowerMsg.includes('compare') || lowerMsg.includes('trend')) response = responses.changes;

    return {
      success: true,
      data: {
        conversation_id: conversationId || 'demo-conv-001',
        response: {
          id: `msg-${Date.now()}`,
          conversation_id: conversationId || 'demo-conv-001',
          role: 'assistant',
          content: response,
          created_at: new Date().toISOString(),
        },
      },
    };
  }
  return fetchAPI('/assistant/chat', {
    method: 'POST',
    body: JSON.stringify({
      conversation_id: conversationId,
      message,
      report_id: reportId,
    }),
  });
}

// ============================================
// Emergency API
// ============================================

export async function screenEmergency(
  symptoms: string[]
): Promise<ApiResponse<{ severity: 'critical' | 'serious' | 'moderate' | 'low'; guidance: string; action: string }>> {
  if (isDemoMode()) {
    const criticalSymptoms = ['chest_pain', 'breathing', 'consciousness', 'stroke', 'severe_bleeding', 'allergic_reaction'];
    const hasCritical = symptoms.some(s => criticalSymptoms.includes(s));

    return {
      success: true,
      data: {
        severity: hasCritical ? 'critical' : 'moderate',
        guidance: hasCritical
          ? 'Based on the symptoms you selected, this may require immediate professional medical attention. Please contact emergency services or go to your nearest emergency department immediately.'
          : 'The symptoms you described may benefit from professional medical evaluation. Please contact your healthcare provider or visit an urgent care facility for proper assessment.',
        action: hasCritical ? 'CALL_EMERGENCY' : 'CONTACT_PROVIDER',
      },
    };
  }
  return fetchAPI('/emergency/screen', {
    method: 'POST',
    body: JSON.stringify({ symptoms }),
  });
}
