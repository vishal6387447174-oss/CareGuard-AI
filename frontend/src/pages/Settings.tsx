import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import { User, BookOpen, Moon, Sun, Trash2, Shield, LogOut, CheckCircle2 } from 'lucide-react';

export default function Settings() {
  const { profile, updateProfile, signOut } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [displayName, setDisplayName] = useState(profile?.display_name || '');
  const [explanationLevel, setExplanationLevel] = useState(profile?.explanation_level || 'simple');
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    await updateProfile({ display_name: displayName, explanation_level: explanationLevel as 'simple' | 'detailed' | 'technical' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><User className="w-5 h-5" /> Profile</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Display Name</label>
              <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-sm outline-none"
                style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }} />
            </div>
          </div>
        </motion.div>

        {/* Preferences */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5" /> Explanation Level</h3>
          <div className="space-y-2">
            {[
              { value: 'simple', label: 'Simple', desc: 'Easy-to-understand language' },
              { value: 'detailed', label: 'Detailed', desc: 'More technical context' },
              { value: 'technical', label: 'Technical', desc: 'Full clinical detail' },
            ].map(opt => (
              <button key={opt.value} onClick={() => setExplanationLevel(opt.value as 'simple' | 'detailed' | 'technical')}
                className="w-full text-left p-3 rounded-xl text-sm cursor-pointer transition-all"
                style={{
                  background: explanationLevel === opt.value ? 'var(--gradient-card)' : 'var(--bg-secondary)',
                  border: `2px solid ${explanationLevel === opt.value ? 'var(--color-primary-500)' : 'transparent'}`,
                  color: 'var(--text-primary)',
                }}>
                <p className="font-medium">{opt.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{opt.desc}</p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Appearance */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2">{theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />} Appearance</h3>
          <button onClick={toggleTheme}
            className="flex items-center justify-between w-full p-3 rounded-xl text-sm cursor-pointer"
            style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }}>
            <span>{theme === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
            <div className="w-10 h-6 rounded-full relative transition-colors" style={{ background: theme === 'dark' ? 'var(--color-primary-500)' : 'var(--border-primary)' }}>
              <div className="absolute top-1 w-4 h-4 rounded-full bg-white transition-transform" style={{ left: theme === 'dark' ? '22px' : '2px' }} />
            </div>
          </button>
        </motion.div>

        {/* Save */}
        <button onClick={handleSave}
          className="w-full py-3 rounded-xl font-semibold text-white cursor-pointer border-none transition-all flex items-center justify-center gap-2"
          style={{ background: 'var(--gradient-accent)' }}>
          {saved ? <><CheckCircle2 className="w-4 h-4" /> Saved!</> : 'Save Changes'}
        </button>

        {/* Data Management */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-6">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><Shield className="w-5 h-5" /> Data & Privacy</h3>
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            You can delete your account and all associated data at any time. This action is irreversible.
          </p>
          <div className="flex gap-3">
            <button onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer border-none"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}>
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer border-none"
              style={{ background: 'var(--color-urgent-50)', color: 'var(--color-urgent-600)' }}>
              <Trash2 className="w-4 h-4" /> Delete Account
            </button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
