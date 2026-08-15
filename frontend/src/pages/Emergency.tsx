import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { screenEmergency } from '../services/api';
import { AlertTriangle, Phone, Heart, Activity, Brain, Wind, Droplets, Zap, Shield, ArrowLeft } from 'lucide-react';

const emergencySymptoms = [
  { id: 'chest_pain', label: 'Severe chest pain', icon: Heart, severity: 'critical' as const },
  { id: 'breathing', label: 'Difficulty breathing', icon: Wind, severity: 'critical' as const },
  { id: 'consciousness', label: 'Loss of consciousness', icon: Brain, severity: 'critical' as const },
  { id: 'severe_bleeding', label: 'Severe bleeding', icon: Droplets, severity: 'critical' as const },
  { id: 'stroke', label: 'Signs of stroke (face drooping, arm weakness, speech difficulty)', icon: Brain, severity: 'critical' as const },
  { id: 'allergic_reaction', label: 'Severe allergic reaction', icon: Zap, severity: 'critical' as const },
  { id: 'severe_pain', label: 'Severe unexplained pain', icon: Activity, severity: 'serious' as const },
  { id: 'confusion', label: 'New severe confusion', icon: Brain, severity: 'serious' as const },
  { id: 'high_fever', label: 'Very high fever', icon: Activity, severity: 'serious' as const },
];

export default function Emergency() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [screening, setScreening] = useState(false);
  const [result, setResult] = useState<{ severity: string; guidance: string; action: string } | null>(null);

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleScreen = async () => {
    if (selectedSymptoms.length === 0) return;
    setScreening(true);
    const res = await screenEmergency(selectedSymptoms);
    if (res.success && res.data) setResult(res.data);
    setScreening(false);
  };

  const reset = () => {
    setSelectedSymptoms([]);
    setResult(null);
  };

  return (
    <DashboardLayout title="Emergency Mode">
      <div className="max-w-2xl mx-auto">
        {/* Prominent Emergency Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl mb-6 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.05))', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <AlertTriangle className="w-10 h-10 mx-auto mb-3" style={{ color: 'var(--color-urgent-500)' }} />
          <h2 className="text-xl font-bold mb-2" style={{ color: 'var(--color-urgent-600)' }}>If you are experiencing a life-threatening emergency</h2>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            Call your local emergency services immediately (e.g., 911, 112, 999)
          </p>
          <a href="tel:911" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold no-underline" style={{ background: 'var(--color-urgent-500)' }}>
            <Phone className="w-5 h-5" /> Call Emergency Services
          </a>
        </motion.div>

        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div key="symptoms" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="card p-6">
                <h3 className="font-semibold mb-2">Are you experiencing any of these symptoms?</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>Select all that apply. This is not a diagnostic tool.</p>

                <div className="space-y-2 mb-6">
                  {emergencySymptoms.map((symptom) => (
                    <button key={symptom.id} onClick={() => toggleSymptom(symptom.id)}
                      className="w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm cursor-pointer transition-all"
                      style={{
                        background: selectedSymptoms.includes(symptom.id) ? 'rgba(239, 68, 68, 0.1)' : 'var(--bg-secondary)',
                        border: `1px solid ${selectedSymptoms.includes(symptom.id) ? 'var(--color-urgent-500)' : 'var(--border-primary)'}`,
                        color: 'var(--text-primary)',
                      }}>
                      <symptom.icon className="w-5 h-5 flex-shrink-0" style={{ color: selectedSymptoms.includes(symptom.id) ? 'var(--color-urgent-500)' : 'var(--text-tertiary)' }} />
                      <span className="font-medium">{symptom.label}</span>
                      {symptom.severity === 'critical' && (
                        <span className="ml-auto badge badge-urgent text-xs">Critical</span>
                      )}
                    </button>
                  ))}
                </div>

                <button onClick={handleScreen} disabled={selectedSymptoms.length === 0 || screening}
                  className="w-full py-3 rounded-xl font-semibold text-white cursor-pointer border-none transition-all disabled:opacity-50"
                  style={{ background: 'var(--color-urgent-500)' }}>
                  {screening ? 'Screening...' : 'Get Guidance'}
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="card p-6">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                    style={{ background: result.severity === 'critical' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)' }}>
                    {result.severity === 'critical' ? (
                      <AlertTriangle className="w-8 h-8" style={{ color: 'var(--color-urgent-500)' }} />
                    ) : (
                      <Shield className="w-8 h-8" style={{ color: 'var(--color-attention-500)' }} />
                    )}
                  </div>
                  <h3 className="text-lg font-bold mb-2"
                    style={{ color: result.severity === 'critical' ? 'var(--color-urgent-600)' : 'var(--color-attention-600)' }}>
                    {result.severity === 'critical' ? 'Seek Immediate Help' : 'Contact Your Healthcare Provider'}
                  </h3>
                </div>

                <p className="text-sm text-center mb-6" style={{ color: 'var(--text-secondary)' }}>
                  {result.guidance}
                </p>

                {result.action === 'CALL_EMERGENCY' && (
                  <a href="tel:911" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-white font-semibold no-underline mb-3" style={{ background: 'var(--color-urgent-500)' }}>
                    <Phone className="w-5 h-5" /> Call Emergency Services Now
                  </a>
                )}

                <div className="p-3 rounded-lg text-xs" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>
                  <p><strong>Important:</strong> This screening tool does not provide a medical diagnosis. It is designed to help you assess urgency and seek appropriate professional care. When in doubt, always seek professional medical attention.</p>
                </div>

                <button onClick={reset}
                  className="flex items-center gap-1 mx-auto mt-4 text-sm cursor-pointer border-none"
                  style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
                  <ArrowLeft className="w-4 h-4" /> Start Over
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
