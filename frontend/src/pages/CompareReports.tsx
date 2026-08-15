import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { getReports, compareReports } from '../services/api';
import type { Report, ReportComparison } from '../types';
import { ArrowUpRight, ArrowDownRight, Minus, AlertTriangle, CheckCircle2, GitCompare, Info } from 'lucide-react';

export default function CompareReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [reportA, setReportA] = useState('');
  const [reportB, setReportB] = useState('');
  const [comparison, setComparison] = useState<ReportComparison[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getReports().then(res => {
      if (res.success && res.data) {
        setReports(res.data);
        if (res.data.length >= 2) {
          setReportA(res.data[res.data.length - 1].id);
          setReportB(res.data[0].id);
        }
      }
    });
  }, []);

  const handleCompare = async () => {
    if (!reportA || !reportB) return;
    setLoading(true);
    const res = await compareReports(reportA, reportB);
    if (res.success && res.data) setComparison(res.data);
    setLoading(false);
  };

  useEffect(() => {
    if (reportA && reportB) handleCompare();
  }, [reportA, reportB]);

  const getReportLabel = (id: string) => {
    const r = reports.find(r => r.id === id);
    return r ? `${r.report_type} — ${new Date(r.report_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}` : '';
  };

  return (
    <DashboardLayout title="Compare Reports">
      <div className="max-w-3xl mx-auto">
        {/* Selector */}
        <div className="card p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Earlier Report</label>
              <select value={reportA} onChange={(e) => setReportA(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }}>
                <option value="">Select report</option>
                {reports.map(r => (
                  <option key={r.id} value={r.id}>{r.report_type} — {new Date(r.report_date).toLocaleDateString()}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Later Report</label>
              <select value={reportB} onChange={(e) => setReportB(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm outline-none cursor-pointer"
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }}>
                <option value="">Select report</option>
                {reports.map(r => (
                  <option key={r.id} value={r.id}>{r.report_type} — {new Date(r.report_date).toLocaleDateString()}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-start gap-2 p-3 rounded-xl mb-6 text-xs" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>
          <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>Changes shown are numerical differences only. Whether changes are clinically significant should be determined by a healthcare professional.</span>
        </div>

        {/* Comparison Table */}
        {loading ? (
          <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-16 rounded-xl" />)}</div>
        ) : comparison.length === 0 ? (
          <div className="card p-12 text-center">
            <GitCompare className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-tertiary)' }} />
            <p className="font-medium">Select two reports to compare</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Choose reports with common metrics to see side-by-side comparison.</p>
          </div>
        ) : (
          <div className="card overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-4 gap-2 p-4 text-xs font-semibold" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
              <div>Metric</div>
              <div className="text-center">{getReportLabel(reportA)}</div>
              <div className="text-center">{getReportLabel(reportB)}</div>
              <div className="text-center">Change</div>
            </div>

            {comparison.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="grid grid-cols-4 gap-2 p-4 items-center text-sm"
                style={{ borderBottom: '1px solid var(--border-primary)' }}>
                <div>
                  <p className="font-medium">{item.metric_name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{item.unit}</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold">{item.report_a.value}</p>
                  <span className="badge text-xs mt-1" style={{
                    background: item.report_a.status === 'within_range' ? 'var(--color-safe-50)' : 'var(--color-attention-50)',
                    color: item.report_a.status === 'within_range' ? 'var(--color-safe-700)' : 'var(--color-attention-700)',
                  }}>
                    {item.report_a.status === 'within_range' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  </span>
                </div>
                <div className="text-center">
                  <p className="font-semibold">{item.report_b.value}</p>
                  <span className="badge text-xs mt-1" style={{
                    background: item.report_b.status === 'within_range' ? 'var(--color-safe-50)' : 'var(--color-attention-50)',
                    color: item.report_b.status === 'within_range' ? 'var(--color-safe-700)' : 'var(--color-attention-700)',
                  }}>
                    {item.report_b.status === 'within_range' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  </span>
                </div>
                <div className="text-center flex items-center justify-center gap-1">
                  {item.direction === 'up' ? (
                    <ArrowUpRight className="w-4 h-4" style={{ color: 'var(--color-attention-500)' }} />
                  ) : item.direction === 'down' ? (
                    <ArrowDownRight className="w-4 h-4" style={{ color: 'var(--color-primary-500)' }} />
                  ) : (
                    <Minus className="w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
                  )}
                  <span className="font-semibold">{item.change}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
