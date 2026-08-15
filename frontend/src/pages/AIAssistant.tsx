import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../components/layout/DashboardLayout';
import { sendAssistantMessage } from '../services/api';
import type { Message } from '../types';
import { Send, Shield, User, MessageSquare, Info } from 'lucide-react';

const suggestedPrompts = [
  'Explain my latest report',
  'What should I ask my doctor?',
  'Show important changes',
  'Explain what Vitamin D means',
  'Compare my previous reports',
];

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      conversation_id: conversationId || '',
      role: 'user',
      content: msg,
      created_at: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const res = await sendAssistantMessage(conversationId, msg);
    if (res.success && res.data) {
      setConversationId(res.data.conversation_id);
      setMessages(prev => [...prev, res.data!.response]);
    } else {
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        conversation_id: '',
        role: 'assistant',
        content: 'I\'m sorry, I encountered an error. Please try again. If you\'re experiencing a medical emergency, please contact emergency services immediately.',
        created_at: new Date().toISOString(),
      }]);
    }
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <DashboardLayout title="AI Health Assistant">
      <div className="max-w-3xl mx-auto flex flex-col" style={{ height: 'calc(100vh - 12rem)' }}>
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4">
          {messages.length === 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center pt-12">
              <div className="w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'var(--gradient-accent)' }}>
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">CareGuard AI Assistant</h3>
              <p className="text-sm max-w-md mx-auto mb-8" style={{ color: 'var(--text-secondary)' }}>
                Ask questions about your uploaded reports. I can help explain values, suggest questions for your doctor, and identify changes between reports.
              </p>

              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {suggestedPrompts.map((prompt) => (
                  <button key={prompt} onClick={() => handleSend(prompt)}
                    className="px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-all hover:scale-105"
                    style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }}>
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="text-xs p-3 rounded-lg inline-flex items-center gap-2 mx-auto" style={{ background: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}>
                <Info className="w-3.5 h-3.5" />
                AI responses are informational only. Always consult a healthcare professional.
              </div>
            </motion.div>
          )}

          {messages.map((msg) => (
            <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-accent)' }}>
                  <Shield className="w-4 h-4 text-white" />
                </div>
              )}
              <div className="max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap" style={{
                background: msg.role === 'user' ? 'var(--color-primary-500)' : 'var(--bg-card)',
                color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                border: msg.role === 'assistant' ? '1px solid var(--border-primary)' : 'none',
                borderBottomRightRadius: msg.role === 'user' ? '4px' : undefined,
                borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : undefined,
              }}>
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--bg-tertiary)' }}>
                  <User className="w-4 h-4" style={{ color: 'var(--text-secondary)' }} />
                </div>
              )}
            </motion.div>
          ))}

          {loading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-accent)' }}>
                <Shield className="w-4 h-4 text-white" />
              </div>
              <div className="px-4 py-3 rounded-2xl" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)' }}>
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full animate-pulse-gentle" style={{ background: 'var(--text-tertiary)', animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full animate-pulse-gentle" style={{ background: 'var(--text-tertiary)', animationDelay: '200ms' }} />
                  <div className="w-2 h-2 rounded-full animate-pulse-gentle" style={{ background: 'var(--text-tertiary)', animationDelay: '400ms' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEnd} />
        </div>

        {/* Input */}
        <div className="pt-4" style={{ borderTop: '1px solid var(--border-primary)' }}>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about your health reports..."
              className="flex-1 px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border-primary)', color: 'var(--text-primary)' }}
            />
            <button onClick={() => handleSend()} disabled={!input.trim() || loading}
              className="px-4 py-3 rounded-xl cursor-pointer border-none transition-all disabled:opacity-50"
              style={{ background: 'var(--gradient-accent)' }}>
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
          <p className="text-xs text-center mt-2" style={{ color: 'var(--text-tertiary)' }}>
            CareGuard AI provides informational insights only. For medical emergencies, contact emergency services.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}
