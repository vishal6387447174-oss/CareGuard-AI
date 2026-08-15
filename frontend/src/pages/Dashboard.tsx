import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import {
  Activity, FileText, AlertTriangle, CheckCircle2, Clock,
  Upload, MessageSquare, ArrowRight
} from 'lucide-react';
import { getDashboardStats, getReports } from '../services/api';
import type { DashboardStats, Report } from '../types';

export default function Dashboard() {
  const { profile, user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentReports, setRecentReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const [statsRes, reportsRes] = await Promise.all([getDashboardStats(), getReports()]);
    if (statsRes.success && statsRes.data) setStats(statsRes.data);
    if (reportsRes.success && reportsRes.data) setRecentReports(reportsRes.data.slice(0, 3));
    setLoading(false);
  };

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
  };

  const name = profile?.display_name || user?.full_name || 'there';

  return (
    <DashboardLayout title="Dashboard">
      {/* Greeting */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-10 relative z-10">
        <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight mb-2">
          {greeting()}, <span className="gradient-text">{name}</span> 👋
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Here's your health information overview.</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton h-32 rounded-xl" />
          ))
        ) : (
          <>
            <motion.div variants={fadeUp} custom={0} initial="hidden" animate="visible" className="card p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40" style={{ background: 'var(--color-primary-400)' }} />
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:-rotate-3" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
                  <Activity className="w-6 h-6" style={{ color: 'var(--color-primary-500)' }} />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>Summary</span>
              </div>
              <p className="text-4xl font-bold font-display tracking-tight">{stats?.completeness_score || 0}%</p>
              <p className="text-sm mt-1 font-medium" style={{ color: 'var(--text-secondary)' }}>Information Completeness</p>
            </motion.div>

            <motion.div variants={fadeUp} custom={1} initial="hidden" animate="visible" className="card p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40" style={{ background: 'var(--color-safe-400)' }} />
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3" style={{ background: 'rgba(34, 197, 94, 0.1)' }}>
                  <FileText className="w-6 h-6" style={{ color: 'var(--color-safe-500)' }} />
                </div>
              </div>
              <p className="text-4xl font-bold font-display tracking-tight">{stats?.total_reports || 0}</p>
              <p className="text-sm mt-1 font-medium" style={{ color: 'var(--text-secondary)' }}>
                Total Reports · <span style={{ color: 'var(--color-safe-500)' }}>{stats?.within_range || 0} within range</span>
              </p>
            </motion.div>

            <motion.div variants={fadeUp} custom={2} initial="hidden" animate="visible" className="card p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40" style={{ background: 'var(--color-attention-400)' }} />
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:-rotate-3" style={{ background: 'rgba(245, 158, 11, 0.1)' }}>
                  <AlertTriangle className="w-6 h-6" style={{ color: 'var(--color-attention-500)' }} />
                </div>
              </div>
              <p className="text-4xl font-bold font-display tracking-tight">{stats?.attention_items || 0}</p>
              <p className="text-sm mt-1 font-medium" style={{ color: 'var(--text-secondary)' }}>Items to Discuss</p>
            </motion.div>

            <motion.div variants={fadeUp} custom={3} initial="hidden" animate="visible" className="card p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40" style={{ background: 'var(--color-accent-400)' }} />
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3" style={{ background: 'rgba(20, 184, 166, 0.1)' }}>
                  <Clock className="w-6 h-6" style={{ color: 'var(--color-accent-500)' }} />
                </div>
              </div>
              <p className="text-xl font-bold font-display tracking-tight leading-tight mt-1">{stats?.last_analysis_type || 'None yet'}</p>
              <p className="text-sm mt-2 font-medium" style={{ color: 'var(--text-secondary)' }}>
                {stats?.last_analysis_date ? `Last analyzed ${new Date(stats.last_analysis_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}` : 'Upload your first report'}
              </p>
            </motion.div>
          </>
        )}
      </div>

      {/* Quick Actions */}
      <motion.div variants={fadeUp} custom={4} initial="hidden" animate="visible" className="mb-10">
        <h3 className="text-xl font-semibold font-display mb-5">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon: Upload, label: 'Analyze Report', path: '/upload', color: '#3b82f6' },
            { icon: MessageSquare, label: 'Ask AI', path: '/assistant', color: '#14b8a6' },
            { icon: Clock, label: 'View Timeline', path: '/timeline', color: '#8b5cf6' },
            { icon: AlertTriangle, label: 'Emergency Mode', path: '/emergency', color: '#ef4444' },
          ].map((action, i) => (
            <Link key={i} to={action.path}
              className="card p-4 flex flex-col items-center gap-2 no-underline text-center group"
              style={{ color: 'var(--text-primary)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                style={{ background: `${action.color}15` }}>
                <action.icon className="w-5 h-5" style={{ color: action.color }} />
              </div>
              <span className="text-sm font-medium">{action.label}</span>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Reports */}
      <motion.div variants={fadeUp} custom={5} initial="hidden" animate="visible" className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-semibold font-display">Recent Reports</h3>
          <Link to="/reports" className="text-sm font-medium no-underline flex items-center gap-1" style={{ color: 'var(--color-primary-500)' }}>
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
          </div>
        ) : recentReports.length === 0 ? (
          <div className="card p-8 text-center">
            <FileText className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-tertiary)' }} />
            <p className="font-medium mb-1">No Reports Yet</p>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>Upload your first medical report to get started.</p>
            <Link to="/upload" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white no-underline" style={{ background: 'var(--gradient-accent)' }}>
              <Upload className="w-4 h-4" /> Upload Report
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentReports.map((report) => {
              const metrics = report.metrics || [];
              const outsideRange = metrics.filter(m => m.status === 'outside_range').length;
              const withinRange = metrics.filter(m => m.status === 'within_range').length;

              return (
                <Link key={report.id} to={`/reports/${report.id}`}
                  className="card flex items-center justify-between p-5 no-underline group hover:-translate-y-1 transition-all duration-300"
                  style={{ color: 'var(--text-primary)' }}>
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-sm" style={{ background: 'var(--gradient-card)' }}>
                      <FileText className="w-6 h-6" style={{ color: 'var(--color-primary-500)' }} />
                    </div>
                    <div>
                      <p className="font-semibold text-base mb-0.5">{report.report_type}</p>
                      <p className="text-sm font-medium" style={{ color: 'var(--text-tertiary)' }}>
                        {new Date(report.report_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="hidden sm:flex items-center gap-2">
                      {withinRange > 0 && (
                        <span className="badge badge-safe">
                          <CheckCircle2 className="w-3 h-3" /> {withinRange}
                        </span>
                      )}
                      {outsideRange > 0 && (
                        <span className="badge badge-attention">
                          <AlertTriangle className="w-3 h-3" /> {outsideRange}
                        </span>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4" style={{ color: 'var(--text-tertiary)' }} />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </motion.div>

      {/* AI Insights */}
      {recentReports.length > 0 && recentReports[0].ai_analysis && (
        <motion.div variants={fadeUp} custom={6} initial="hidden" animate="visible" className="mb-10">
          <h3 className="text-xl font-semibold font-display mb-5">Latest AI Insights</h3>
          <div className="card p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-accent)' }}>
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">AI Summary</p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {recentReports[0].ai_analysis.summary}
                </p>
              </div>
            </div>
            {recentReports[0].ai_analysis.discussion_points.length > 0 && (
              <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border-primary)' }}>
                <p className="text-sm font-medium mb-2" style={{ color: 'var(--color-attention-600)' }}>Items to Discuss with Your Doctor:</p>
                <ul className="space-y-2">
                  {recentReports[0].ai_analysis.discussion_points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                      <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-attention-500)' }} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex gap-3 mt-4">
              <Link to={`/reports/${recentReports[0].id}`} className="text-sm font-semibold no-underline flex items-center gap-1" style={{ color: 'var(--color-primary-500)' }}>
                View Full Analysis <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </DashboardLayout>
  );
}
