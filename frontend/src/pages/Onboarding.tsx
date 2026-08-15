import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { Shield, ChevronRight, ChevronLeft, User, Globe, BookOpen, CheckCircle2 } from 'lucide-react';

const steps = [
  { id: 'profile', title: 'Your Profile', icon: User },
  { id: 'preferences', title: 'Preferences', icon: Globe },
  { id: 'consent', title: 'Consent', icon: BookOpen },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayName, setDisplayName] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [explanationLevel, setExplanationLevel] = useState<'simple' | 'detailed' | 'technical'>('simple');
  const { updateProfile } = useAuth();
  const navigate = useNavigate();

  const handleComplete = async () => {
    await updateProfile({
      display_name: displayName || 'User',
      age_range: ageRange,
      explanation_level: explanationLevel,
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{ background: 'var(--bg-primary)' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg">CareGuard AI</span>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((step, i) => (
            <div key={step.id} className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{
                background: i <= currentStep ? 'var(--gradient-accent)' : 'var(--bg-tertiary)',
                color: i <= currentStep ? '#fff' : 'var(--text-tertiary)',
              }}>
                {i < currentStep ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              {i < steps.length - 1 && <div className="w-8 h-0.5" style={{ background: i < currentStep ? 'var(--color-primary-500)' : 'var(--border-primary)' }} />}
            </div>
          ))}
        </div>

        <div className="card p-8">
          <AnimatePresence mode="wait">
            {currentStep === 0 && (
              <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-xl font-bold mb-2">Welcome! Tell us about yourself</h2>
                <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>This helps us personalize your experience. All fields are optional.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Display Name</label>
                    <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="How should we call you?"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Age Range</label>
                    <select value={ageRange} onChange={(e) => setAgeRange(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none cursor-pointer" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }}>
                      <option value="">Prefer not to say</option>
                      <option value="18-25">18-25</option>
                      <option value="26-35">26-35</option>
                      <option value="36-45">36-45</option>
                      <option value="46-55">46-55</option>
                      <option value="56-65">56-65</option>
                      <option value="65+">65+</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {currentStep === 1 && (
              <motion.div key="preferences" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-xl font-bold mb-2">How detailed should explanations be?</h2>
                <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>You can always change this later in settings.</p>
                <div className="space-y-3">
                  {[
                    { value: 'simple' as const, label: 'Simple', desc: 'Easy-to-understand language for everyone' },
                    { value: 'detailed' as const, label: 'Detailed', desc: 'More context and technical information' },
                    { value: 'technical' as const, label: 'Technical', desc: 'Full clinical terminology and detail' },
                  ].map((option) => (
                    <button key={option.value} onClick={() => setExplanationLevel(option.value)}
                      className="w-full text-left p-4 rounded-xl transition-all cursor-pointer"
                      style={{
                        background: explanationLevel === option.value ? 'var(--gradient-card)' : 'var(--bg-secondary)',
                        border: `2px solid ${explanationLevel === option.value ? 'var(--color-primary-500)' : 'var(--border-primary)'}`,
                        color: 'var(--text-primary)',
                      }}>
                      <p className="font-semibold text-sm">{option.label}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{option.desc}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div key="consent" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h2 className="text-xl font-bold mb-2">Before You Begin</h2>
                <p className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>Please read and acknowledge the following:</p>
                <div className="space-y-4 text-sm p-4 rounded-xl" style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                  <p>• Uploaded reports may contain sensitive health information and will be processed by AI to provide informational insights.</p>
                  <p>• AI-generated results are <strong>informational only</strong> and do not constitute medical advice or diagnosis.</p>
                  <p>• Always verify medical decisions with qualified healthcare professionals.</p>
                  <p>• You can delete your data at any time from the Settings page.</p>
                  <p>• For medical emergencies, please contact your local emergency services immediately.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8">
            {currentStep > 0 ? (
              <button onClick={() => setCurrentStep(currentStep - 1)}
                className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer border-none"
                style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            {currentStep < steps.length - 1 ? (
              <button onClick={() => setCurrentStep(currentStep + 1)}
                className="flex items-center gap-1 px-6 py-2 rounded-lg text-sm font-semibold text-white cursor-pointer border-none"
                style={{ background: 'var(--gradient-accent)' }}>
                Next <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleComplete}
                className="flex items-center gap-1 px-6 py-2 rounded-lg text-sm font-semibold text-white cursor-pointer border-none"
                style={{ background: 'var(--gradient-accent)' }}>
                Get Started <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <button onClick={() => navigate('/dashboard')} className="w-full text-center mt-4 text-sm cursor-pointer border-none p-2" style={{ background: 'transparent', color: 'var(--text-tertiary)' }}>
          Skip for now
        </button>
      </motion.div>
    </div>
  );
}
