import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { getMetricTrends } from '../services/api';
import type { MetricTrend } from '../types';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';

export default function Trends() {
  const [trends, setTrends] = useState<MetricTrend[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => { loadTrends(); }, []);

  const loadTrends = async () => {
    const res = await getMetricTrends();
    if (res.success && res.data) {
      setTrends(res.data);
      if (res.data.length > 0) setSelected(res.data[0].metric_name);
    }
    setLoading(false);
  };

  const selectedTrend = trends.find(t => t.metric_name === selected);

  const getDirectionIcon = (dir: string) => {
    switch (dir) {
      case 'increased': return <TrendingUp className="w-4 h-4" style={{ color: 'var(--color-attention-500)' }} />;
      case 'decreased': return <TrendingDown className="w-4 h-4" style={{ color: 'var(--color-primary-500)' }} />;
      default: return <Minus className="w-4 h-4" style={{ color: 'var(--color-safe-500)' }} />;
    }
  };

  const getDirectionLabel = (dir: string) => {
    switch (dir) {
      case 'increased': return 'Increased from previous';
      case 'decreased': return 'Decreased from previous';
      default: return 'Relatively stable';
    }
  };

  return (
    <DashboardLayout title="Health Trends">
      {/* Info banner */}
      <div className="flex items-start gap-2 p-3 rounded-xl mb-6 text-xs" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>
        <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span>Trend direction is based on numerical change only. Whether a change is clinically significant requires professional interpretation.</span>
      </div>

      {loading ? (
        <div className="space-y-4">
          <div className="skeleton h-12 rounded-xl" />
          <div className="skeleton h-64 rounded-xl" />
        </div>
      ) : trends.length === 0 ? (
        <div className="card p-12 text-center">
          <TrendingUp className="w-12 h-12 mx-auto mb-3" style={{ color: 'var(--text-tertiary)' }} />
          <p className="font-medium">No Trends Available</p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Upload multiple reports with common metrics to see trends.</p>
        </div>
      ) : (
        <>
          {/* Metric selector */}
          <div className="flex flex-wrap gap-2 mb-6">
            {trends.map(t => (
              <button key={t.metric_name} onClick={() => setSelected(t.metric_name)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium cursor-pointer border-none transition-all"
                style={{
                  background: selected === t.metric_name ? 'var(--color-primary-500)' : 'var(--bg-card)',
                  color: selected === t.metric_name ? 'white' : 'var(--text-secondary)',
                  border: selected === t.metric_name ? 'none' : '1px solid var(--border-primary)',
                }}>
                {getDirectionIcon(t.direction)}
                {t.metric_name}
              </button>
            ))}
          </div>

          {/* Chart */}
          {selectedTrend && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={selected} className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold">{selectedTrend.metric_name}</h3>
                  <p className="text-sm flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                    {getDirectionIcon(selectedTrend.direction)}
                    {getDirectionLabel(selectedTrend.direction)} · Unit: {selectedTrend.unit}
                  </p>
                </div>
              </div>

              <div style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={selectedTrend.data_points.map(dp => ({
                    ...dp,
                    date: new Date(dp.date).toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
                  }))}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-primary)" />
                    <XAxis dataKey="date" fontSize={12} tick={{ fill: 'var(--text-tertiary)' }} />
                    <YAxis fontSize={12} tick={{ fill: 'var(--text-tertiary)' }}
                      domain={[
                        (dataMin: number) => Math.min(dataMin * 0.8, selectedTrend.reference_min || dataMin * 0.8),
                        (dataMax: number) => Math.max(dataMax * 1.2, selectedTrend.reference_max || dataMax * 1.2),
                      ]} />
                    <Tooltip
                      contentStyle={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-primary)',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                      labelStyle={{ color: 'var(--text-primary)' }}
                    />
                    {selectedTrend.reference_min != null && (
                      <ReferenceLine y={selectedTrend.reference_min} stroke="#22c55e" strokeDasharray="5 5" label={{ value: `Min: ${selectedTrend.reference_min}`, fill: '#22c55e', fontSize: 11 }} />
                    )}
                    {selectedTrend.reference_max != null && selectedTrend.reference_max > 0 && (
                      <ReferenceLine y={selectedTrend.reference_max} stroke="#22c55e" strokeDasharray="5 5" label={{ value: `Max: ${selectedTrend.reference_max}`, fill: '#22c55e', fontSize: 11 }} />
                    )}
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="url(#colorValue)" strokeWidth={2} dot={{ r: 5, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Data points table */}
              <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border-primary)' }}>
                <p className="text-sm font-medium mb-2">Data Points</p>
                <div className="space-y-2">
                  {selectedTrend.data_points.map((dp, i) => (
                    <div key={i} className="flex items-center justify-between text-sm py-1">
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {new Date(dp.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                      <span className="font-semibold">{dp.value} {selectedTrend.unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </>
      )}
    </DashboardLayout>
  );
}
