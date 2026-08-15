import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { getReports } from '../services/api';
import type { Report } from '../types';
import { FileText, Search, CheckCircle2, AlertTriangle, ArrowRight, Upload } from 'lucide-react';

export default function Reports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => { loadReports(); }, []);

  const loadReports = async () => {
    const res = await getReports();
    if (res.success && res.data) setReports(res.data);
    setLoading(false);
  };

  const filtered = reports.filter(r => {
    const matchSearch = r.report_type.toLowerCase().includes(search.toLowerCase()) || r.file_name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'all') return matchSearch;
    if (filter === 'attention') return matchSearch && r.metrics?.some(m => m.status === 'outside_range');
    if (filter === 'normal') return matchSearch && r.metrics?.every(m => m.status === 'within_range');
    return matchSearch;
  });

  return (
    <DashboardLayout title="My Reports">
      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
          <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reports..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }} />
        </div>
        <div className="flex gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'attention', label: 'Needs Discussion' },
            { value: 'normal', label: 'Within Range' },
          ].map(f => (
            <button key={f.value} onClick={() => setFilter(f.value)}
              className="px-4 py-2 rounded-xl text-sm font-medium cursor-pointer border-none transition-all"
              style={{
                background: filter === f.value ? 'var(--color-primary-500)' : 'var(--bg-card)',
                color: filter === f.value ? 'white' : 'var(--text-secondary)',
                border: filter === f.value ? 'none' : '1px solid var(--border-primary)',
              }}>
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="skeleton h-44 rounded-xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-12 text-center">
          <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-tertiary)' }} />
          <p className="font-medium mb-1">{search ? 'No matching reports' : 'No Reports Yet'}</p>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            {search ? 'Try a different search term.' : 'Upload your first medical report to get started.'}
          </p>
          <Link to="/upload" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white no-underline" style={{ background: 'var(--gradient-accent)' }}>
            <Upload className="w-4 h-4" /> Upload Report
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((report, i) => {
            const metrics = report.metrics || [];
            const outsideRange = metrics.filter(m => m.status === 'outside_range').length;
            const withinRange = metrics.filter(m => m.status === 'within_range').length;

            return (
              <motion.div key={report.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <Link to={`/reports/${report.id}`} className="card p-5 block no-underline group" style={{ color: 'var(--text-primary)' }}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-card)' }}>
                      <FileText className="w-5 h-5" style={{ color: 'var(--color-primary-500)' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{report.report_type}</p>
                      <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                        {new Date(report.report_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="text-center">
                      <p className="text-lg font-bold">{metrics.length}</p>
                      <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>Metrics</p>
                    </div>
                    {withinRange > 0 && (
                      <span className="badge badge-safe"><CheckCircle2 className="w-3 h-3" /> {withinRange} in range</span>
                    )}
                    {outsideRange > 0 && (
                      <span className="badge badge-attention"><AlertTriangle className="w-3 h-3" /> {outsideRange} discuss</span>
                    )}
                  </div>

                  <div className="flex items-center justify-end text-sm font-medium" style={{ color: 'var(--color-primary-500)' }}>
                    View Analysis <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
