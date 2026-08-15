import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  Shield, Brain, FileText, Clock, MessageSquare, Lock, Heart,
  ChevronRight, ArrowRight, Menu, X, Sun, Moon,
  Upload, TrendingUp, AlertTriangle, CheckCircle2, Activity,
  Stethoscope, BarChart3, Users, Sparkles, Zap
} from 'lucide-react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { enterDemoMode } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleTryDemo = () => {
    enterDemoMode();
    navigate('/dashboard');
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.6 },
    }),
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      {/* ============================================ */}
      {/* Navigation */}
      {/* ============================================ */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 no-underline" style={{ color: 'var(--text-primary)' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg">CareGuard AI</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm font-medium no-underline hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>How It Works</a>
            <a href="#features" className="text-sm font-medium no-underline hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>Features</a>
            <a href="#security" className="text-sm font-medium no-underline hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>Security</a>
            <button onClick={toggleTheme} className="p-2 rounded-lg transition-colors cursor-pointer border-none" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <Link to="/signin" className="text-sm font-medium no-underline" style={{ color: 'var(--text-primary)' }}>Sign In</Link>
            <Link to="/signup" className="px-4 py-2 rounded-lg text-sm font-semibold text-white no-underline transition-all hover:opacity-90" style={{ background: 'var(--gradient-accent)' }}>
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 cursor-pointer border-none" style={{ background: 'transparent', color: 'var(--text-primary)' }}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t px-4 pb-4"
            style={{ borderColor: 'var(--border-primary)', background: 'var(--bg-card)' }}
          >
            <div className="flex flex-col gap-3 pt-4">
              <a href="#how-it-works" className="text-sm py-2 no-underline" style={{ color: 'var(--text-secondary)' }}>How It Works</a>
              <a href="#features" className="text-sm py-2 no-underline" style={{ color: 'var(--text-secondary)' }}>Features</a>
              <a href="#security" className="text-sm py-2 no-underline" style={{ color: 'var(--text-secondary)' }}>Security</a>
              <Link to="/signin" className="text-sm py-2 no-underline" style={{ color: 'var(--text-primary)' }}>Sign In</Link>
              <Link to="/signup" className="px-4 py-2 rounded-lg text-sm font-semibold text-white text-center no-underline" style={{ background: 'var(--gradient-accent)' }}>Get Started</Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* ============================================ */}
      {/* Hero Section */}
      {/* ============================================ */}
      <section className="relative pt-32 pb-20 overflow-hidden" style={{ background: 'var(--gradient-hero)' }}>
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-10" style={{ background: 'var(--gradient-accent)', filter: 'blur(80px)' }} />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-8" style={{ background: 'linear-gradient(135deg, #14b8a6, #3b82f6)', filter: 'blur(100px)' }} />
        </div>

        <div className="container relative z-10">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#93c5fd' }}>
              <Sparkles className="w-4 h-4" />
              AI-Powered Health Intelligence Platform
            </motion.div>

            <motion.h1 variants={fadeUp} custom={1} className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight mb-6">
              Understand Your Health.{' '}
              <span className="gradient-text" style={{ WebkitTextFillColor: 'transparent', background: 'linear-gradient(135deg, #60a5fa, #2dd4bf)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>
                Before It Becomes an Emergency.
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} custom={2} className="text-lg sm:text-xl max-w-2xl mx-auto mb-10" style={{ color: '#94a3b8' }}>
              CareGuard AI turns complex medical reports into understandable insights and helps you prepare better questions for healthcare professionals.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold text-white no-underline transition-all hover:scale-105 hover:shadow-lg" style={{ background: 'var(--gradient-accent)' }}>
                <Upload className="w-5 h-5" />
                Analyze My Report
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button onClick={handleTryDemo} className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold no-underline transition-all hover:scale-105 cursor-pointer" style={{ background: 'rgba(255,255,255,0.1)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.2)' }}>
                <Zap className="w-5 h-5" />
                Try Demo
              </button>
            </motion.div>

            <motion.p variants={fadeUp} custom={4} className="mt-6 text-xs" style={{ color: '#64748b' }}>
              No credit card required · AI-assisted insights · Not a medical diagnosis tool
            </motion.p>
          </motion.div>

          {/* Hero Dashboard Preview */}
          <motion.div
            variants={fadeUp}
            custom={5}
            initial="hidden"
            animate="visible"
            className="mt-16 max-w-5xl mx-auto"
          >
            <div className="rounded-2xl p-6 sm:p-8 border" style={{ background: 'rgba(30, 41, 59, 0.8)', backdropFilter: 'blur(20px)', borderColor: 'rgba(51, 65, 85, 0.5)' }}>
              {/* Mock Dashboard Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 rounded-full" style={{ background: '#ef4444' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#f59e0b' }} />
                <div className="w-3 h-3 rounded-full" style={{ background: '#22c55e' }} />
                <span className="ml-2 text-xs" style={{ color: '#64748b' }}>CareGuard AI — Health Dashboard</span>
              </div>

              {/* Mock Dashboard Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="rounded-xl p-4" style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                  <Activity className="w-5 h-5 mb-2" style={{ color: '#60a5fa' }} />
                  <p className="text-2xl font-bold text-white">82%</p>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>Completeness</p>
                </div>
                <div className="rounded-xl p-4" style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                  <CheckCircle2 className="w-5 h-5 mb-2" style={{ color: '#22c55e' }} />
                  <p className="text-2xl font-bold text-white">9</p>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>Within Range</p>
                </div>
                <div className="rounded-xl p-4" style={{ background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                  <AlertTriangle className="w-5 h-5 mb-2" style={{ color: '#f59e0b' }} />
                  <p className="text-2xl font-bold text-white">3</p>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>Needs Discussion</p>
                </div>
                <div className="rounded-xl p-4" style={{ background: 'rgba(20, 184, 166, 0.1)', border: '1px solid rgba(20, 184, 166, 0.2)' }}>
                  <TrendingUp className="w-5 h-5 mb-2" style={{ color: '#2dd4bf' }} />
                  <p className="text-2xl font-bold text-white">5</p>
                  <p className="text-xs" style={{ color: '#94a3b8' }}>Trends Tracked</p>
                </div>
              </div>

              {/* Mock Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: 'Hemoglobin', value: '14.2 g/dL', ref: '13.0–17.0', safe: true },
                  { name: 'Vitamin D', value: '18 ng/mL', ref: '30–100', safe: false },
                  { name: 'Glucose', value: '92 mg/dL', ref: '70–100', safe: true },
                  { name: 'LDL Cholesterol', value: '142 mg/dL', ref: '< 130', safe: false },
                ].map((m, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg p-3" style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(51, 65, 85, 0.3)' }}>
                    <div>
                      <p className="text-sm font-medium text-white">{m.name}</p>
                      <p className="text-xs" style={{ color: '#64748b' }}>Ref: {m.ref}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-white">{m.value}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{
                        background: m.safe ? 'rgba(34, 197, 94, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                        color: m.safe ? '#86efac' : '#fcd34d',
                      }}>
                        {m.safe ? '● Within Range' : '● Discuss'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Trust Indicators */}
      {/* ============================================ */}
      <section className="py-16 border-b" style={{ borderColor: 'var(--border-primary)' }}>
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Brain, label: 'AI-Assisted Insights', desc: 'Powered by advanced AI' },
              { icon: Lock, label: 'Secure Cloud Storage', desc: 'Private & encrypted' },
              { icon: Shield, label: 'Privacy-Focused', desc: 'Your data, your control' },
              { icon: Stethoscope, label: 'Professional-First', desc: 'AI informs, doctors decide' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center" style={{ background: 'var(--gradient-card)' }}>
                  <item.icon className="w-6 h-6" style={{ color: 'var(--color-primary-500)' }} />
                </div>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{item.label}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-tertiary)' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* How It Works */}
      {/* ============================================ */}
      <section id="how-it-works" className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold mb-2" style={{ color: 'var(--color-primary-500)' }}>HOW IT WORKS</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">From Report to Understanding in Minutes</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Upload your medical report and let AI help you understand what the numbers mean.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: '01',
                icon: Upload,
                title: 'Upload Your Report',
                desc: 'Securely upload your medical report as a PDF or image. Your data is encrypted and private.',
              },
              {
                step: '02',
                icon: Brain,
                title: 'AI Analysis',
                desc: 'Our AI extracts values, identifies reference ranges, and creates a structured breakdown of your report.',
              },
              {
                step: '03',
                icon: MessageSquare,
                title: 'Understand & Prepare',
                desc: 'Get simple explanations, see what to discuss, and generate questions for your next doctor visit.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative card p-6 text-center"
              >
                <div className="text-5xl font-black mb-4 opacity-10" style={{ color: 'var(--color-primary-500)' }}>{item.step}</div>
                <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                    <ChevronRight className="w-6 h-6" style={{ color: 'var(--text-tertiary)' }} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Features */}
      {/* ============================================ */}
      <section id="features" className="py-20" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-semibold mb-2" style={{ color: 'var(--color-accent-500)' }}>FEATURES</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need to Understand Your Health</h2>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
              Powerful AI tools designed to help you make sense of medical information.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: 'Smart Report Analysis', desc: 'AI extracts and structures every measurement from your medical report with reference ranges.', color: '#3b82f6' },
              { icon: Brain, title: 'Simple Explanations', desc: '"Explain Simply" — understand complex medical terms in everyday language.', color: '#14b8a6' },
              { icon: Stethoscope, title: 'Doctor Question Generator', desc: 'AI generates relevant questions for your next appointment based on your report.', color: '#8b5cf6' },
              { icon: Clock, title: 'Health Timeline', desc: 'Track your health information over time. See all reports organized chronologically.', color: '#f59e0b' },
              { icon: BarChart3, title: 'Metric Trends', desc: 'Visualize how key measurements change across multiple reports.', color: '#ef4444' },
              { icon: MessageSquare, title: 'AI Health Assistant', desc: 'Ask questions about your reports. Get context-aware, safety-focused responses.', color: '#22c55e' },
              { icon: AlertTriangle, title: 'Emergency Mode', desc: 'Quick access to emergency guidance when you need urgent help.', color: '#dc2626' },
              { icon: Shield, title: 'Privacy & Security', desc: 'Row-level security, encrypted storage, and you control your data.', color: '#0d9488' },
              { icon: Users, title: 'For Everyone', desc: 'Simple enough for students, detailed enough for experienced health-trackers.', color: '#6366f1' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="card p-6 group"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:scale-110" style={{ background: `${feature.color}15` }}>
                  <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Security Section */}
      {/* ============================================ */}
      <section id="security" className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="text-sm font-semibold mb-2" style={{ color: 'var(--color-safe-500)' }}>SECURITY & RESPONSIBILITY</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Built with Trust at the Core</h2>
              <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
                We take the responsibility of handling health information seriously.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5" style={{ color: 'var(--color-primary-500)' }} />
                  Data Security
                </h3>
                <ul className="space-y-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Secure authentication & session management</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Private cloud storage with access controls</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Row-level security — access only your data</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Server-side API keys — never in browser</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Delete your data anytime</li>
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Heart className="w-5 h-5" style={{ color: 'var(--color-urgent-500)' }} />
                  Responsible AI
                </h3>
                <ul className="space-y-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />AI provides information, not diagnoses</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Uses report's own reference ranges</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Never invents or fabricates medical data</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Clearly distinguishes facts from interpretation</li>
                  <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />Always recommends professional consultation</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CTA Section */}
      {/* ============================================ */}
      <section className="py-20" style={{ background: 'var(--gradient-hero)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Understand Your Health Better?
            </h2>
            <p className="text-lg max-w-xl mx-auto mb-8" style={{ color: '#94a3b8' }}>
              Upload your first report and see AI-powered insights in minutes.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold text-white no-underline transition-all hover:scale-105" style={{ background: 'var(--gradient-accent)' }}>
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button onClick={handleTryDemo} className="flex items-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold cursor-pointer no-underline transition-all hover:scale-105" style={{ background: 'rgba(255,255,255,0.1)', color: '#e2e8f0', border: '1px solid rgba(255,255,255,0.2)' }}>
                Try Demo Without Account
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================ */}
      {/* Footer */}
      {/* ============================================ */}
      <footer className="py-12 border-t" style={{ borderColor: 'var(--border-primary)' }}>
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold">CareGuard AI</span>
            </div>
            <div className="flex items-center gap-6 text-sm" style={{ color: 'var(--text-tertiary)' }}>
              <a href="#" className="hover:opacity-80 no-underline" style={{ color: 'var(--text-tertiary)' }}>Privacy</a>
              <a href="#" className="hover:opacity-80 no-underline" style={{ color: 'var(--text-tertiary)' }}>Terms</a>
              <a href="#" className="hover:opacity-80 no-underline" style={{ color: 'var(--text-tertiary)' }}>Contact</a>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              CareGuard AI is informational and not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
