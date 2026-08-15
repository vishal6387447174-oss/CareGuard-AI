import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { uploadReport } from '../services/api';
import {
  Upload as UploadIcon, FileText, X, CheckCircle2, AlertCircle,
  Loader2, Shield, Image, File
} from 'lucide-react';

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'text/plain'];
const MAX_SIZE_MB = 10;

const processingSteps = [
  { label: 'Reading document', delay: 800 },
  { label: 'Extracting measurements', delay: 1500 },
  { label: 'Checking reported ranges', delay: 2200 },
  { label: 'Generating simple explanations', delay: 3200 },
  { label: 'Preparing doctor questions', delay: 4000 },
];

export default function Upload() {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validateFile = (f: File): string | null => {
    if (!ALLOWED_TYPES.includes(f.type)) return 'Unsupported file type. Please upload a PDF, JPG, PNG, or TXT file.';
    if (f.size > MAX_SIZE_MB * 1024 * 1024) return `File too large. Maximum size is ${MAX_SIZE_MB}MB.`;
    return null;
  };

  const handleFile = (f: File) => {
    const err = validateFile(f);
    if (err) { setError(err); return; }
    setError('');
    setFile(f);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]);
  }, []);

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragActive(true); };
  const handleDragLeave = () => setDragActive(false);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setCurrentStep(0);

    // Simulate processing steps
    for (let i = 0; i < processingSteps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, processingSteps[i].delay - (i > 0 ? processingSteps[i - 1].delay : 0)));
      setCurrentStep(i + 1);
    }

    const result = await uploadReport(file);
    if (result.success && result.data) {
      navigate(`/reports/${result.data.id}`);
    } else {
      setError(result.error || 'Upload failed. Please try again.');
      setUploading(false);
      setCurrentStep(-1);
    }
  };

  const getFileIcon = () => {
    if (!file) return FileText;
    if (file.type === 'application/pdf') return FileText;
    if (file.type.startsWith('image/')) return Image;
    return File;
  };

  const FileIcon = getFileIcon();

  return (
    <DashboardLayout title="Upload Report">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Privacy Notice */}
          <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ background: 'var(--gradient-card)', border: '1px solid var(--border-primary)' }}>
            <Shield className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--color-primary-500)' }} />
            <div>
              <p className="text-sm font-medium">Privacy Notice</p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                Your document may contain sensitive health information. Upload only documents you are comfortable storing in this application. Files are stored securely and only accessible by you.
              </p>
            </div>
          </div>

          {/* Upload Zone */}
          <AnimatePresence mode="wait">
            {!uploading ? (
              <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className="relative rounded-2xl p-12 text-center transition-all cursor-pointer"
                  style={{
                    border: `2px dashed ${dragActive ? 'var(--color-primary-500)' : 'var(--border-primary)'}`,
                    background: dragActive ? 'var(--gradient-card)' : 'var(--bg-card)',
                  }}
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.txt"
                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                    className="hidden"
                  />

                  <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'var(--gradient-card)' }}>
                    <UploadIcon className="w-8 h-8" style={{ color: 'var(--color-primary-500)' }} />
                  </div>

                  <p className="text-lg font-semibold mb-1">Drop your medical report here</p>
                  <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                    PDF, JPG, PNG up to {MAX_SIZE_MB}MB
                  </p>
                  <button className="px-6 py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer border-none" style={{ background: 'var(--gradient-accent)' }}>
                    Choose File
                  </button>
                </div>

                {/* Selected File */}
                {file && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 card p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--gradient-card)' }}>
                        <FileIcon className="w-5 h-5" style={{ color: 'var(--color-primary-500)' }} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{file.name}</p>
                        <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button onClick={(e) => { e.stopPropagation(); setFile(null); }} className="p-1.5 rounded-lg cursor-pointer border-none" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>
                      <X className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}

                {error && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-3 rounded-lg flex items-center gap-2 text-sm" style={{ background: 'var(--color-urgent-50)', color: 'var(--color-urgent-700)' }}>
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {error}
                  </motion.div>
                )}

                {/* Analyze Button */}
                {file && !error && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    onClick={handleUpload}
                    className="w-full mt-6 py-3.5 rounded-xl text-white font-semibold transition-all hover:opacity-90 cursor-pointer border-none flex items-center justify-center gap-2"
                    style={{ background: 'var(--gradient-accent)' }}
                  >
                    <UploadIcon className="w-5 h-5" />
                    Analyze Report with AI
                  </motion.button>
                )}
              </motion.div>
            ) : (
              /* Processing Animation */
              <motion.div key="processing" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="card p-8 text-center">
                <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
                  <Loader2 className="w-8 h-8 text-white" style={{ animation: 'spin 1s linear infinite' }} />
                </div>
                <h3 className="text-xl font-bold mb-2">Analyzing your report...</h3>
                <p className="text-sm mb-8" style={{ color: 'var(--text-secondary)' }}>
                  Our AI is reading your document and extracting health information.
                </p>

                <div className="space-y-4 text-left max-w-sm mx-auto">
                  {processingSteps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.3 }}
                      className="flex items-center gap-3"
                    >
                      {i < currentStep ? (
                        <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-safe-500)' }} />
                      ) : i === currentStep ? (
                        <Loader2 className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--color-primary-500)', animation: 'spin 1s linear infinite' }} />
                      ) : (
                        <div className="w-5 h-5 rounded-full flex-shrink-0" style={{ border: '2px solid var(--border-primary)' }} />
                      )}
                      <span className="text-sm" style={{ color: i <= currentStep ? 'var(--text-primary)' : 'var(--text-tertiary)' }}>
                        {step.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Supported formats */}
          <div className="mt-6 text-center">
            <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
              Supported formats: PDF documents, JPEG/PNG images of reports, and plain text files
            </p>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
