import { GoogleGenerativeAI } from '@google/generative-ai';
import {
  EXTRACTION_PROMPT, ANALYSIS_PROMPT, EXPLANATION_PROMPT,
  DOCTOR_QUESTIONS_PROMPT, ASSISTANT_PROMPT, EMERGENCY_PROMPT
} from '../ai/prompts';

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const MODEL_NAME = 'gemini-2.0-flash';

function getModel() {
  if (!genAI) throw new Error('Gemini API key not configured');
  return genAI.getGenerativeModel({ model: MODEL_NAME });
}

function parseJsonResponse(text: string): any {
  // Strip markdown code fences if present
  const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
  return JSON.parse(cleaned);
}

// ============================================
// Extract metrics from a document
// ============================================
export async function extractFromDocument(
  fileBuffer: Buffer,
  mimeType: string
): Promise<any> {
  const model = getModel();

  const result = await model.generateContent([
    { text: EXTRACTION_PROMPT },
    {
      inlineData: {
        data: fileBuffer.toString('base64'),
        mimeType: mimeType,
      },
    },
  ]);

  const text = result.response.text();
  return parseJsonResponse(text);
}

// ============================================
// Analyze extracted metrics
// ============================================
export async function analyzeMetrics(metricsData: any): Promise<any> {
  const model = getModel();

  const result = await model.generateContent([
    { text: ANALYSIS_PROMPT },
    { text: `\nReport data:\n${JSON.stringify(metricsData, null, 2)}` },
  ]);

  const text = result.response.text();
  return parseJsonResponse(text);
}

// ============================================
// Explain a specific metric
// ============================================
export async function explainMetric(
  metricName: string,
  metricValue: string,
  unit: string,
  referenceRange: string | null
): Promise<any> {
  const model = getModel();

  const context = `Metric: ${metricName}\nValue: ${metricValue} ${unit}\nReference Range: ${referenceRange || 'Not provided in report'}`;

  const result = await model.generateContent([
    { text: EXPLANATION_PROMPT },
    { text: `\n${context}` },
  ]);

  const text = result.response.text();
  return parseJsonResponse(text);
}

// ============================================
// Generate doctor questions
// ============================================
export async function generateQuestions(metricsData: any): Promise<any> {
  const model = getModel();

  const result = await model.generateContent([
    { text: DOCTOR_QUESTIONS_PROMPT },
    { text: `\nReport data:\n${JSON.stringify(metricsData, null, 2)}` },
  ]);

  const text = result.response.text();
  return parseJsonResponse(text);
}

// ============================================
// AI Assistant chat
// ============================================
export async function chatWithAssistant(
  message: string,
  reportContext: any | null,
  conversationHistory: Array<{ role: string; content: string }>
): Promise<string> {
  const model = getModel();

  const contextText = reportContext
    ? `\n\nUser's report data:\n${JSON.stringify(reportContext, null, 2)}`
    : '\n\nNo report data is currently loaded.';

  const parts: any[] = [
    { text: ASSISTANT_PROMPT + contextText },
  ];

  // Add conversation history
  for (const msg of conversationHistory.slice(-10)) {
    parts.push({ text: `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}` });
  }

  parts.push({ text: `User: ${message}` });

  const result = await model.generateContent(parts);
  return result.response.text();
}

// ============================================
// Emergency screening
// ============================================
export async function screenSymptoms(symptoms: string[]): Promise<any> {
  const model = getModel();

  const result = await model.generateContent([
    { text: EMERGENCY_PROMPT },
    { text: `\nSymptoms reported: ${symptoms.join(', ')}` },
  ]);

  const text = result.response.text();
  return parseJsonResponse(text);
}

// ============================================
// Check if AI is configured
// ============================================
export function isAIConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY);
}
