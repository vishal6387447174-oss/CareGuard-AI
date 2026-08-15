# 🛡️ CareGuard AI

**"Understand Your Health. Before It Becomes an Emergency."**

CareGuard AI is an AI-powered Health Intelligence Platform that transforms complex medical reports into understandable, structured, and actionable insights using artificial intelligence — while helping users prepare for conversations with qualified healthcare professionals.

> ⚠️ **Medical Disclaimer**: CareGuard AI provides informational insights only and is **not** a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional for medical decisions and emergencies.

---

## 🎯 Problem

Medical reports are full of technical terminology, abbreviations, reference ranges, and clinical data that ordinary users struggle to understand. Users often don't know:
- What their values mean
- Which values need attention
- What questions to ask their doctor
- How their results have changed over time

## 💡 Solution

CareGuard AI allows users to:
1. **Upload** medical reports (PDF, images, text)
2. **Extract** measurements using AI multimodal analysis
3. **Understand** values with simple, jargon-free explanations
4. **Identify** values outside the report's reference ranges
5. **Prepare** questions for their next doctor visit
6. **Track** health information over time with trends and timeline
7. **Chat** with a context-aware AI health assistant

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 Smart Report Analysis | AI extracts and structures every measurement with reference ranges |
| 📖 Explain Simply | Complex medical terms → everyday language |
| 🩺 Doctor Question Generator | AI creates relevant questions for your appointment |
| 📊 Health Timeline | All reports organized chronologically |
| 📈 Metric Trends | Recharts visualizations of key measurements over time |
| 💬 AI Health Assistant | Context-aware chat about your reports |
| 🚨 Emergency Mode | Quick access to emergency guidance |
| 🔒 Privacy & Security | Row-level security, encrypted storage |
| 🌙 Dark Mode | Polished light and dark themes |
| 📱 Responsive | Works on desktop, tablet, and mobile |

---

## 🏗️ Architecture

```
                    USER (Browser)
                        │
                        ▼
              ┌───────────────────┐
              │  React + Vite     │
              │  Tailwind CSS v4  │
              │  Framer Motion    │
              │  Recharts         │
              └────────┬──────────┘
                       │
                       ▼
              ┌───────────────────┐
              │  Express.js API   │
              │  TypeScript       │
              │  Multer (uploads) │
              └──┬──────┬────────┘
                 │      │
          ┌──────┘      └──────┐
          ▼                    ▼
    ┌──────────┐      ┌─────────────┐
    │ Supabase │      │ Gemini 2.0  │
    │ Auth/DB  │      │ Flash API   │
    │ Storage  │      │ (Server)    │
    │ RLS      │      └─────────────┘
    └──────────┘
```

---

## 🛠️ Technology Stack

### Frontend
- **React 18** + **TypeScript**
- **Vite** (build tool)
- **Tailwind CSS v4** (Vite plugin, CSS-first)
- **Framer Motion** (animations)
- **Recharts** (trend charts)
- **Lucide React** (icons)
- **React Router** v6

### Backend
- **Node.js** + **Express** + **TypeScript**
- **Google Gemini 2.0 Flash** (multimodal AI)
- **Multer** (file uploads)
- **Zod** (validation)

### Database & Auth
- **Supabase PostgreSQL** (database)
- **Supabase Auth** (authentication)
- **Supabase Storage** (file storage)
- **Row Level Security** on every table

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- npm
- Supabase project (free tier works)
- Google AI Studio API key (free tier works)

### 1. Clone & Install

```bash
git clone https://github.com/your-username/careguard-ai.git
cd careguard-ai

# Install frontend
cd frontend
npm install

# Install backend
cd ../backend
npm install
```

### 2. Environment Setup

```bash
# Copy the env template
cp .env.example .env
```

Edit `.env` with your values:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
GEMINI_API_KEY=your-gemini-api-key
```

### 3. Database Setup

Run the SQL migrations in your Supabase SQL editor:
1. `supabase/migrations/001_initial_schema.sql`
2. `supabase/migrations/002_storage_policies.sql`

### 4. Run Development Servers

```bash
# Terminal 1 — Frontend
cd frontend
npm run dev

# Terminal 2 — Backend
cd backend
npm run dev
```

Frontend: http://localhost:5173
Backend: http://localhost:3001

---

## 🎮 Demo Mode

CareGuard AI includes a **Demo Mode** that works without any API keys or Supabase setup. Click "Try Demo" on the landing page to explore the full app with synthetic data.

Demo data includes:
- 3 sample reports (Blood Test, Vitamin Panel, CBC)
- 17+ extracted metrics with realistic values
- AI analysis summaries
- Doctor questions
- Trend charts
- Report comparisons

---

## 🔒 Security

- ✅ Secure Supabase Auth (email/password)
- ✅ Row Level Security on every database table
- ✅ Storage RLS — users access only their own files
- ✅ Server-side API keys (never in browser code)
- ✅ File validation (type + size)
- ✅ Input sanitization
- ✅ Prompt injection protection for uploaded documents
- ✅ Delete account/data capability

---

## 🤖 AI Safety

CareGuard AI follows strict healthcare safety rules:

- **Never** diagnoses diseases
- **Never** prescribes medication
- **Never** fabricates reference ranges
- **Always** uses the report's own reference ranges
- **Always** distinguishes reported values from AI interpretation
- **Always** recommends professional consultation
- **Always** provides safety disclaimers
- Treats uploaded documents as **untrusted data** (prompt injection protection)

---

## 🚀 Future Improvements

- Wearable device integrations
- Additional document format support
- Multilingual explanations
- Voice interaction
- Advanced longitudinal analytics
- Provider integration APIs
- Clinical validation studies

---

## 📄 License

MIT

---

Built with ❤️ for the hackathon by the CareGuard AI team.
