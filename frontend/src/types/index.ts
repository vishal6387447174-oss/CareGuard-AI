/* ============================================
   CareGuard AI — TypeScript Type Definitions
   ============================================ */

// User & Profile
export interface User {
  id: string;
  email: string;
  full_name?: string;
  created_at: string;
}

export interface Profile {
  id: string;
  user_id: string;
  display_name: string;
  age_range?: string;
  preferred_language: string;
  explanation_level: 'simple' | 'detailed' | 'technical';
  created_at: string;
  updated_at: string;
}

// Reports
export interface Report {
  id: string;
  user_id: string;
  file_name: string;
  file_path: string;
  report_type: string;
  report_date: string;
  processing_status: 'uploading' | 'processing' | 'analyzing' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
  metrics?: Metric[];
  ai_analysis?: AIAnalysis;
  doctor_questions?: DoctorQuestion[];
}

// Metrics
export type MetricStatus = 'within_range' | 'outside_range' | 'needs_review' | 'no_reference';

export interface Metric {
  id: string;
  report_id: string;
  name: string;
  value: string;
  unit: string;
  reference_min?: string;
  reference_max?: string;
  reference_text?: string;
  status: MetricStatus;
  category?: string;
  extraction_confidence: number;
  created_at: string;
}

// AI Analysis
export interface AIAnalysis {
  id: string;
  report_id: string;
  summary: string;
  discussion_points: string[];
  positive_findings: string[];
  unclear_findings: string[];
  safety_notes: string;
  model_name: string;
  created_at: string;
}

// Doctor Questions
export interface DoctorQuestion {
  id: string;
  report_id: string;
  question: string;
  category?: string;
  created_at: string;
}

// AI Assistant
export interface Conversation {
  id: string;
  user_id: string;
  title: string;
  report_id?: string;
  created_at: string;
  updated_at: string;
  messages?: Message[];
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  created_at: string;
}

// Metric Explanation
export interface MetricExplanation {
  simple: string;
  detailed: string;
  doctor_questions: string[];
}

// Trend Data
export interface TrendDataPoint {
  date: string;
  value: number;
  report_id: string;
  report_name: string;
}

export interface MetricTrend {
  metric_name: string;
  unit: string;
  data_points: TrendDataPoint[];
  direction: 'increased' | 'decreased' | 'stable' | 'variable';
  reference_min?: number;
  reference_max?: number;
}

// Compare
export interface ReportComparison {
  metric_name: string;
  unit: string;
  report_a: {
    value: string;
    reference_text?: string;
    status: MetricStatus;
    date: string;
  };
  report_b: {
    value: string;
    reference_text?: string;
    status: MetricStatus;
    date: string;
  };
  change?: string;
  direction?: 'up' | 'down' | 'same';
}

// Emergency
export interface EmergencySymptom {
  id: string;
  label: string;
  severity: 'critical' | 'serious' | 'moderate';
  description: string;
}

// Notifications
export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  created_at: string;
}

// API Response
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Dashboard Stats
export interface DashboardStats {
  total_reports: number;
  needs_discussion: number;
  within_range: number;
  last_analysis_date?: string;
  last_analysis_type?: string;
  completeness_score: number;
  attention_items: number;
}
