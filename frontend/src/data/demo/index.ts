/* ============================================
   CareGuard AI — Synthetic Demo Data
   ============================================
   This data is entirely fictional and created
   for demonstration purposes only.
   No real patient information is used.
   ============================================ */

import type {
  Report, Metric, AIAnalysis, DoctorQuestion,
  DashboardStats, MetricTrend, ReportComparison
} from '../../types';

// ============================================
// Demo Metrics — Blood Test (August 2026)
// ============================================

const bloodTestMetrics: Metric[] = [
  {
    id: 'metric-001',
    report_id: 'report-001',
    name: 'Hemoglobin',
    value: '14.2',
    unit: 'g/dL',
    reference_min: '13.0',
    reference_max: '17.0',
    reference_text: '13.0 – 17.0 g/dL',
    status: 'within_range',
    category: 'Hematology',
    extraction_confidence: 0.95,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-002',
    report_id: 'report-001',
    name: 'White Blood Cells (WBC)',
    value: '7.2',
    unit: '×10³/µL',
    reference_min: '4.5',
    reference_max: '11.0',
    reference_text: '4.5 – 11.0 ×10³/µL',
    status: 'within_range',
    category: 'Hematology',
    extraction_confidence: 0.93,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-003',
    report_id: 'report-001',
    name: 'Platelet Count',
    value: '245',
    unit: '×10³/µL',
    reference_min: '150',
    reference_max: '400',
    reference_text: '150 – 400 ×10³/µL',
    status: 'within_range',
    category: 'Hematology',
    extraction_confidence: 0.94,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-004',
    report_id: 'report-001',
    name: 'Fasting Glucose',
    value: '92',
    unit: 'mg/dL',
    reference_min: '70',
    reference_max: '100',
    reference_text: '70 – 100 mg/dL',
    status: 'within_range',
    category: 'Metabolic',
    extraction_confidence: 0.96,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-005',
    report_id: 'report-001',
    name: 'Total Cholesterol',
    value: '215',
    unit: 'mg/dL',
    reference_min: '0',
    reference_max: '200',
    reference_text: '< 200 mg/dL (desirable)',
    status: 'outside_range',
    category: 'Lipid Panel',
    extraction_confidence: 0.95,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-006',
    report_id: 'report-001',
    name: 'LDL Cholesterol',
    value: '142',
    unit: 'mg/dL',
    reference_min: '0',
    reference_max: '130',
    reference_text: '< 130 mg/dL (near optimal)',
    status: 'outside_range',
    category: 'Lipid Panel',
    extraction_confidence: 0.94,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-007',
    report_id: 'report-001',
    name: 'HDL Cholesterol',
    value: '52',
    unit: 'mg/dL',
    reference_min: '40',
    reference_max: '60',
    reference_text: '40 – 60 mg/dL',
    status: 'within_range',
    category: 'Lipid Panel',
    extraction_confidence: 0.93,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-008',
    report_id: 'report-001',
    name: 'Triglycerides',
    value: '148',
    unit: 'mg/dL',
    reference_min: '0',
    reference_max: '150',
    reference_text: '< 150 mg/dL (normal)',
    status: 'within_range',
    category: 'Lipid Panel',
    extraction_confidence: 0.92,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-009',
    report_id: 'report-001',
    name: 'Vitamin D',
    value: '18',
    unit: 'ng/mL',
    reference_min: '30',
    reference_max: '100',
    reference_text: '30 – 100 ng/mL',
    status: 'outside_range',
    category: 'Vitamins',
    extraction_confidence: 0.97,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-010',
    report_id: 'report-001',
    name: 'Vitamin B12',
    value: '380',
    unit: 'pg/mL',
    reference_min: '200',
    reference_max: '900',
    reference_text: '200 – 900 pg/mL',
    status: 'within_range',
    category: 'Vitamins',
    extraction_confidence: 0.91,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-011',
    report_id: 'report-001',
    name: 'TSH',
    value: '2.8',
    unit: 'mIU/L',
    reference_min: '0.4',
    reference_max: '4.0',
    reference_text: '0.4 – 4.0 mIU/L',
    status: 'within_range',
    category: 'Thyroid',
    extraction_confidence: 0.95,
    created_at: '2026-08-14T10:00:00Z',
  },
  {
    id: 'metric-012',
    report_id: 'report-001',
    name: 'Creatinine',
    value: '0.9',
    unit: 'mg/dL',
    reference_min: '0.7',
    reference_max: '1.3',
    reference_text: '0.7 – 1.3 mg/dL',
    status: 'within_range',
    category: 'Kidney',
    extraction_confidence: 0.94,
    created_at: '2026-08-14T10:00:00Z',
  },
];

// ============================================
// Demo Metrics — Earlier Blood Test (Jan 2026)
// ============================================

const earlierBloodTestMetrics: Metric[] = [
  {
    id: 'metric-101',
    report_id: 'report-003',
    name: 'Hemoglobin',
    value: '13.9',
    unit: 'g/dL',
    reference_min: '13.0',
    reference_max: '17.0',
    reference_text: '13.0 – 17.0 g/dL',
    status: 'within_range',
    category: 'Hematology',
    extraction_confidence: 0.95,
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'metric-102',
    report_id: 'report-003',
    name: 'Fasting Glucose',
    value: '96',
    unit: 'mg/dL',
    reference_min: '70',
    reference_max: '100',
    reference_text: '70 – 100 mg/dL',
    status: 'within_range',
    category: 'Metabolic',
    extraction_confidence: 0.96,
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'metric-103',
    report_id: 'report-003',
    name: 'Total Cholesterol',
    value: '198',
    unit: 'mg/dL',
    reference_min: '0',
    reference_max: '200',
    reference_text: '< 200 mg/dL (desirable)',
    status: 'within_range',
    category: 'Lipid Panel',
    extraction_confidence: 0.95,
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'metric-104',
    report_id: 'report-003',
    name: 'Vitamin D',
    value: '24',
    unit: 'ng/mL',
    reference_min: '30',
    reference_max: '100',
    reference_text: '30 – 100 ng/mL',
    status: 'outside_range',
    category: 'Vitamins',
    extraction_confidence: 0.97,
    created_at: '2026-01-20T10:00:00Z',
  },
  {
    id: 'metric-105',
    report_id: 'report-003',
    name: 'LDL Cholesterol',
    value: '125',
    unit: 'mg/dL',
    reference_min: '0',
    reference_max: '130',
    reference_text: '< 130 mg/dL (near optimal)',
    status: 'within_range',
    category: 'Lipid Panel',
    extraction_confidence: 0.94,
    created_at: '2026-01-20T10:00:00Z',
  },
];

// ============================================
// Demo AI Analyses
// ============================================

const bloodTestAnalysis: AIAnalysis = {
  id: 'analysis-001',
  report_id: 'report-001',
  summary: 'Your blood test report contains 12 measurements. Most values (9 of 12) fall within the reference ranges provided by the laboratory. Three values — Total Cholesterol, LDL Cholesterol, and Vitamin D — are outside their respective reference ranges and may be worth discussing with your healthcare professional. This summary is informational and is not a medical diagnosis.',
  discussion_points: [
    'Total Cholesterol at 215 mg/dL is above the laboratory\'s listed desirable range of < 200 mg/dL.',
    'LDL Cholesterol at 142 mg/dL exceeds the near-optimal reference of < 130 mg/dL listed in the report.',
    'Vitamin D at 18 ng/mL is below the laboratory\'s reference range of 30 – 100 ng/mL.',
  ],
  positive_findings: [
    'Hemoglobin, WBC, and Platelet Count are all within the laboratory\'s listed ranges.',
    'Fasting Glucose at 92 mg/dL is within the normal range.',
    'TSH, Creatinine, and Vitamin B12 values are within reference ranges.',
    'HDL Cholesterol and Triglycerides are within acceptable ranges.',
  ],
  unclear_findings: [],
  safety_notes: 'This analysis is based on the reference ranges provided in your report. Reference ranges may vary between laboratories. A single report should be interpreted by a qualified healthcare professional in the context of your individual health history, symptoms, and medications.',
  model_name: 'gemini-2.0-flash',
  created_at: '2026-08-14T10:05:00Z',
};

const vitaminReportAnalysis: AIAnalysis = {
  id: 'analysis-002',
  report_id: 'report-002',
  summary: 'Your vitamin panel contains 5 measurements. Four values are within the laboratory\'s reference ranges. Vitamin D remains below the listed range. Consider discussing supplementation or follow-up testing with your healthcare professional.',
  discussion_points: [
    'Vitamin D at 22 ng/mL is below the reference range of 30 – 100 ng/mL.',
  ],
  positive_findings: [
    'Vitamin B12, Iron, Folate, and Calcium are all within normal ranges.',
  ],
  unclear_findings: [],
  safety_notes: 'This is an informational summary. Please consult your healthcare professional.',
  model_name: 'gemini-2.0-flash',
  created_at: '2026-04-10T10:05:00Z',
};

// ============================================
// Demo Doctor Questions
// ============================================

const bloodTestQuestions: DoctorQuestion[] = [
  {
    id: 'q-001',
    report_id: 'report-001',
    question: 'My total cholesterol is 215 mg/dL, which is above the laboratory\'s desirable range. What could explain this, and should I be concerned?',
    category: 'Lipid Panel',
    created_at: '2026-08-14T10:06:00Z',
  },
  {
    id: 'q-002',
    report_id: 'report-001',
    question: 'My LDL cholesterol is 142 mg/dL. What steps would you recommend to help bring this within the optimal range?',
    category: 'Lipid Panel',
    created_at: '2026-08-14T10:06:00Z',
  },
  {
    id: 'q-003',
    report_id: 'report-001',
    question: 'My Vitamin D level is 18 ng/mL, below the reference range. Should I consider supplementation, and if so, what dosage would you recommend?',
    category: 'Vitamins',
    created_at: '2026-08-14T10:06:00Z',
  },
  {
    id: 'q-004',
    report_id: 'report-001',
    question: 'Should I schedule a follow-up blood test to monitor these values? If so, how soon?',
    category: 'General',
    created_at: '2026-08-14T10:06:00Z',
  },
  {
    id: 'q-005',
    report_id: 'report-001',
    question: 'Are there any lifestyle changes — diet, exercise, or otherwise — that you would recommend based on these results?',
    category: 'General',
    created_at: '2026-08-14T10:06:00Z',
  },
  {
    id: 'q-006',
    report_id: 'report-001',
    question: 'Considering my Vitamin D has been below the reference range in my previous report as well, is there an underlying cause I should explore?',
    category: 'Vitamins',
    created_at: '2026-08-14T10:06:00Z',
  },
];

// ============================================
// Demo Reports
// ============================================

export const demoReports: Report[] = [
  {
    id: 'report-001',
    user_id: 'demo-user-001',
    file_name: 'Blood_Test_Aug_2026.pdf',
    file_path: 'demo/blood-test-aug-2026.pdf',
    report_type: 'Blood Test',
    report_date: '2026-08-14',
    processing_status: 'completed',
    created_at: '2026-08-14T09:30:00Z',
    updated_at: '2026-08-14T10:05:00Z',
    metrics: bloodTestMetrics,
    ai_analysis: bloodTestAnalysis,
    doctor_questions: bloodTestQuestions,
  },
  {
    id: 'report-002',
    user_id: 'demo-user-001',
    file_name: 'Vitamin_Panel_Apr_2026.pdf',
    file_path: 'demo/vitamin-panel-apr-2026.pdf',
    report_type: 'Vitamin Panel',
    report_date: '2026-04-10',
    processing_status: 'completed',
    created_at: '2026-04-10T09:30:00Z',
    updated_at: '2026-04-10T10:05:00Z',
    metrics: [
      {
        id: 'metric-020',
        report_id: 'report-002',
        name: 'Vitamin D',
        value: '22',
        unit: 'ng/mL',
        reference_min: '30',
        reference_max: '100',
        reference_text: '30 – 100 ng/mL',
        status: 'outside_range',
        category: 'Vitamins',
        extraction_confidence: 0.97,
        created_at: '2026-04-10T10:00:00Z',
      },
      {
        id: 'metric-021',
        report_id: 'report-002',
        name: 'Vitamin B12',
        value: '410',
        unit: 'pg/mL',
        reference_min: '200',
        reference_max: '900',
        reference_text: '200 – 900 pg/mL',
        status: 'within_range',
        category: 'Vitamins',
        extraction_confidence: 0.95,
        created_at: '2026-04-10T10:00:00Z',
      },
      {
        id: 'metric-022',
        report_id: 'report-002',
        name: 'Iron',
        value: '85',
        unit: 'µg/dL',
        reference_min: '60',
        reference_max: '170',
        reference_text: '60 – 170 µg/dL',
        status: 'within_range',
        category: 'Minerals',
        extraction_confidence: 0.93,
        created_at: '2026-04-10T10:00:00Z',
      },
      {
        id: 'metric-023',
        report_id: 'report-002',
        name: 'Folate',
        value: '12.5',
        unit: 'ng/mL',
        reference_min: '3.0',
        reference_max: '20.0',
        reference_text: '3.0 – 20.0 ng/mL',
        status: 'within_range',
        category: 'Vitamins',
        extraction_confidence: 0.91,
        created_at: '2026-04-10T10:00:00Z',
      },
      {
        id: 'metric-024',
        report_id: 'report-002',
        name: 'Calcium',
        value: '9.4',
        unit: 'mg/dL',
        reference_min: '8.5',
        reference_max: '10.5',
        reference_text: '8.5 – 10.5 mg/dL',
        status: 'within_range',
        category: 'Minerals',
        extraction_confidence: 0.94,
        created_at: '2026-04-10T10:00:00Z',
      },
    ],
    ai_analysis: vitaminReportAnalysis,
    doctor_questions: [],
  },
  {
    id: 'report-003',
    user_id: 'demo-user-001',
    file_name: 'Blood_Test_Jan_2026.pdf',
    file_path: 'demo/blood-test-jan-2026.pdf',
    report_type: 'Blood Test',
    report_date: '2026-01-20',
    processing_status: 'completed',
    created_at: '2026-01-20T09:30:00Z',
    updated_at: '2026-01-20T10:05:00Z',
    metrics: earlierBloodTestMetrics,
    ai_analysis: {
      id: 'analysis-003',
      report_id: 'report-003',
      summary: 'Your blood test from January shows mostly values within the reference ranges. Vitamin D is below the listed range.',
      discussion_points: ['Vitamin D at 24 ng/mL is below the reference range of 30 – 100 ng/mL.'],
      positive_findings: ['Hemoglobin, Glucose, Total Cholesterol, and LDL are all within acceptable ranges.'],
      unclear_findings: [],
      safety_notes: 'This is an informational summary. Please consult your healthcare professional.',
      model_name: 'gemini-2.0-flash',
      created_at: '2026-01-20T10:05:00Z',
    },
    doctor_questions: [],
  },
];

// ============================================
// Demo Dashboard Stats
// ============================================

export const demoDashboardStats: DashboardStats = {
  total_reports: 3,
  needs_discussion: 2,
  within_range: 1,
  last_analysis_date: '2026-08-14',
  last_analysis_type: 'Blood Test',
  completeness_score: 82,
  attention_items: 3,
};

// ============================================
// Demo Trends
// ============================================

export const demoTrends: MetricTrend[] = [
  {
    metric_name: 'Vitamin D',
    unit: 'ng/mL',
    data_points: [
      { date: '2026-01-20', value: 24, report_id: 'report-003', report_name: 'Blood Test Jan 2026' },
      { date: '2026-04-10', value: 22, report_id: 'report-002', report_name: 'Vitamin Panel Apr 2026' },
      { date: '2026-08-14', value: 18, report_id: 'report-001', report_name: 'Blood Test Aug 2026' },
    ],
    direction: 'decreased',
    reference_min: 30,
    reference_max: 100,
  },
  {
    metric_name: 'Fasting Glucose',
    unit: 'mg/dL',
    data_points: [
      { date: '2026-01-20', value: 96, report_id: 'report-003', report_name: 'Blood Test Jan 2026' },
      { date: '2026-08-14', value: 92, report_id: 'report-001', report_name: 'Blood Test Aug 2026' },
    ],
    direction: 'decreased',
    reference_min: 70,
    reference_max: 100,
  },
  {
    metric_name: 'Hemoglobin',
    unit: 'g/dL',
    data_points: [
      { date: '2026-01-20', value: 13.9, report_id: 'report-003', report_name: 'Blood Test Jan 2026' },
      { date: '2026-08-14', value: 14.2, report_id: 'report-001', report_name: 'Blood Test Aug 2026' },
    ],
    direction: 'stable',
    reference_min: 13,
    reference_max: 17,
  },
  {
    metric_name: 'Total Cholesterol',
    unit: 'mg/dL',
    data_points: [
      { date: '2026-01-20', value: 198, report_id: 'report-003', report_name: 'Blood Test Jan 2026' },
      { date: '2026-08-14', value: 215, report_id: 'report-001', report_name: 'Blood Test Aug 2026' },
    ],
    direction: 'increased',
    reference_min: 0,
    reference_max: 200,
  },
  {
    metric_name: 'LDL Cholesterol',
    unit: 'mg/dL',
    data_points: [
      { date: '2026-01-20', value: 125, report_id: 'report-003', report_name: 'Blood Test Jan 2026' },
      { date: '2026-08-14', value: 142, report_id: 'report-001', report_name: 'Blood Test Aug 2026' },
    ],
    direction: 'increased',
    reference_min: 0,
    reference_max: 130,
  },
];

// ============================================
// Demo Comparison
// ============================================

export const demoComparison: ReportComparison[] = [
  {
    metric_name: 'Hemoglobin',
    unit: 'g/dL',
    report_a: { value: '13.9', reference_text: '13.0 – 17.0 g/dL', status: 'within_range', date: '2026-01-20' },
    report_b: { value: '14.2', reference_text: '13.0 – 17.0 g/dL', status: 'within_range', date: '2026-08-14' },
    change: '+0.3',
    direction: 'up',
  },
  {
    metric_name: 'Fasting Glucose',
    unit: 'mg/dL',
    report_a: { value: '96', reference_text: '70 – 100 mg/dL', status: 'within_range', date: '2026-01-20' },
    report_b: { value: '92', reference_text: '70 – 100 mg/dL', status: 'within_range', date: '2026-08-14' },
    change: '-4',
    direction: 'down',
  },
  {
    metric_name: 'Total Cholesterol',
    unit: 'mg/dL',
    report_a: { value: '198', reference_text: '< 200 mg/dL', status: 'within_range', date: '2026-01-20' },
    report_b: { value: '215', reference_text: '< 200 mg/dL', status: 'outside_range', date: '2026-08-14' },
    change: '+17',
    direction: 'up',
  },
  {
    metric_name: 'Vitamin D',
    unit: 'ng/mL',
    report_a: { value: '24', reference_text: '30 – 100 ng/mL', status: 'outside_range', date: '2026-01-20' },
    report_b: { value: '18', reference_text: '30 – 100 ng/mL', status: 'outside_range', date: '2026-08-14' },
    change: '-6',
    direction: 'down',
  },
  {
    metric_name: 'LDL Cholesterol',
    unit: 'mg/dL',
    report_a: { value: '125', reference_text: '< 130 mg/dL', status: 'within_range', date: '2026-01-20' },
    report_b: { value: '142', reference_text: '< 130 mg/dL', status: 'outside_range', date: '2026-08-14' },
    change: '+17',
    direction: 'up',
  },
];
