import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { getReports } from '../services/api';
import type { Report } from '../types';
import { FileText, CheckCircle2, AlertTriangle, Calendar } from 'lucide-react';

export default function Timeline() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => { loadReports(); }, []);

  const loadReports = async () => {
    const res = await getReports();
    if (res.success && res.data) {
      setReports(res.data.sort((a, b) => new Date(b.report_date).getTime() - new Date(a.report_date).getTime()));
    }
    setLoading(false);
  };

  const filtered = filter === 'all' ? reports : reports.filter(r =>
    r.report_type.toLowerCase().includes(filter.toLowerCase())
  );

  const groupedByYear = filtered.reduce((acc, report) => {
    const year = new Date(report.report_date).getFullYear().toString();
    if (!acc[year]) acc[year] = [];
    acc[year].push(report);
    return acc;
  }, {} as Record<string, Report[]>);

  const reportTypes = [...new Set(reports.map(r => r.report_type))];

  return (
    <DashboardLayout title="Health Timeline">
      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={() => setFilter('all')}
          className="px-4 py-2 rounded-xl text-sm font-medium cursor-pointer border-none transition-all"
          style={{ background: filter === 'all' ? 'var(--color-primary-500)' : 'var(--bg-card)', color: filter === 'all' ? 'white' : 'var(--text-secondary)', border: filter === 'all' ? 'none' : '1px solid var(--border-primary)' }}>
          All
        </button>
        {reportTypes.map(type => (
          <button key={type} onClick={() => setFilter(type)}
            className="px-4 py-2 rounded-xl text-sm font-medium cursor-pointer border-none transition-all"
            style={{ background: filter === type ? 'var(--color-primary-500)' : 'var(--bg-card)', color: filter === type ? 'white' : 'var(--text-secondary)', border: filter === type ? 'none' : '1px solid var(--border-primary)' }}>
            {type}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-6">{Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-24 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <Calendar className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-tertiary)' }} />
          <p className="font-medium">No reports yet</p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Your health timeline will appear here as you upload reports.</p>
        </div>
      ) : (
        <div className="relative max-w-2xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ background: 'var(--border-primary)' }} />

          {Object.entries(groupedByYear).map(([year, yearReports]) => (
            <div key={year} className="mb-8">
              <div className="flex items-center gap-3 mb-4 relative">
                <div className="w-12 h-12 rounded-full flex items-center justify-center z-10 font-bold text-sm" style={{ background: 'var(--gradient-accent)', color: 'white' }}>
                  {year.slice(2)}
                </div>
                <h3 className="text-lg font-bold">{year}</h3>
              </div>

              {yearReports.map((report, i) => {
                const metrics = report.metrics || [];
                const outsideRange = metrics.filter(m => m.status === 'outside_range').length;
                const withinRange = metrics.filter(m => m.status === 'within_range').length;
                const date = new Date(report.report_date);

                return (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="relative pl-16 pb-6"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4.5 top-2 w-3 h-3 rounded-full z-10"
                      style={{ background: outsideRange > 0 ? 'var(--color-attention-500)' : 'var(--color-safe-500)', border: '2px solid var(--bg-secondary)' }} />

                    <Link to={`/reports/${report.id}`} className="card p-4 block no-underline group" style={{ color: 'var(--text-primary)' }}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-tertiary)' }}>
                            {date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                          </p>
                          <p className="font-semibold">{report.report_type}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{metrics.length} metrics</span>
                            {withinRange > 0 && <span className="badge badge-safe text-xs"><CheckCircle2 className="w-3 h-3" /> {withinRange}</span>}
                            {outsideRange > 0 && <span className="badge badge-attention text-xs"><AlertTriangle className="w-3 h-3" /> {outsideRange}</span>}
                          </div>
                        </div>
                        <FileText className="w-5 h-5 transition-transform group-hover:scale-110" style={{ color: 'var(--text-tertiary)' }} />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
