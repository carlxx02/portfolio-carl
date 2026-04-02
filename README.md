# 🚀 Data Analyst Portfolio — Story-Driven Dashboard

> A modern SaaS-style interactive portfolio for Data Analysts and Automation Engineers.
> Built with Next.js 14, Supabase, Recharts, Framer Motion, and Tailwind CSS.

![Preview](public/preview.png)

---

## ✨ Features

| Section | Description |
|---------|-------------|
| 🖥️ **Interactive Hero** | Terminal typing animation, live data viz canvas, floating KPI cards |
| 🤖 **AI Chat Assistant** | Floating chatbot with knowledge-base Q&A about skills, projects, experience |
| 🔄 **Case Pipelines** | Horizontal-scroll cards showing INPUT → PROCESS → OUTPUT for each project |
| 📊 **Skills Dashboard** | Recharts radar + bar charts, animated KPI counters, tool badge grid |
| 📅 **Resume Timeline** | Expandable vertical timeline with smooth Framer Motion animations |
| 📬 **Contact Automation** | Service-selector form submitting to Supabase `messages` table |
| 🌙 **Dark Mode** | Toggleable dark/light theme |
| ⬛ **Raw Data Mode** | Toggle monospace terminal aesthetic across entire UI |

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router) + TypeScript
- **Database:** Supabase (PostgreSQL)
- **Auth:** Supabase Auth (schema ready, optional activation)
- **Charts:** Recharts
- **Animation:** Framer Motion
- **Styling:** Tailwind CSS + custom CSS variables
- **Hosting:** Vercel
- **Fonts:** Syne (display) · DM Sans (body) · JetBrains Mono (terminal)

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── api/
│   │   ├── chat/route.ts          # Chat assistant API
│   │   └── contact/route.ts       # Contact form → Supabase
│   ├── components/
│   │   ├── providers/
│   │   │   └── ThemeProvider.tsx  # Dark mode + raw mode state
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx    # Section 1 — Hero
│   │   │   ├── PipelinesSection.tsx # Section 2 — Case Pipelines
│   │   │   ├── SkillsSection.tsx  # Section 3 — Skills Dashboard
│   │   │   ├── TimelineSection.tsx # Section 4 — Experience
│   │   │   └── ContactSection.tsx # Section 5 — Contact
│   │   ├── ui/
│   │   │   ├── FloatingKPI.tsx    # Hero floating KPI cards
│   │   │   ├── HeroViz.tsx        # Canvas data visualization
│   │   │   ├── PipelineCard.tsx   # Reusable pipeline card
│   │   │   └── RawModeToggle.tsx  # Raw mode toggle button
│   │   ├── ChatWidget.tsx         # Floating AI chat widget
│   │   └── Navigation.tsx         # Sticky top navigation
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts          # Browser Supabase client
│   │   │   └── server.ts          # Server Supabase client
│   │   ├── knowledge-base.json    # Chat assistant knowledge
│   │   └── types.ts               # TypeScript interfaces
│   ├── globals.css                # Tailwind + custom styles
│   ├── layout.tsx                 # Root layout + metadata
│   └── page.tsx                   # Main page composition
├── supabase/
│   └── schema.sql                 # Full DB schema + seed data
├── public/                        # Static assets
├── .env.example                   # Environment variable template
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── vercel.json                    # Vercel deployment config
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (free tier works)

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/data-analyst-portfolio.git
cd data-analyst-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Open the **SQL Editor** in your Supabase dashboard
3. Copy and paste the contents of `supabase/schema.sql`
4. Run the script — this creates all tables, RLS policies, indexes, and seed data

### 4. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Find your keys in: **Supabase Dashboard → Settings → API**

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 🌍 Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
npm install -g vercel
vercel
```

Follow the prompts, then add environment variables:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY
vercel env add SUPABASE_SERVICE_ROLE_KEY
vercel env add NEXT_PUBLIC_SITE_URL
```

Deploy to production:

```bash
vercel --prod
```

### Option B — Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add environment variables in **Settings → Environment Variables**
5. Deploy

### Supabase Allowed Origins (CORS)

In Supabase Dashboard → **Authentication → URL Configuration**:

- Add your Vercel URL: `https://your-project.vercel.app`
- Add `http://localhost:3000` for local dev

---

## ✏️ Customization

### Change personal information

1. **Name/title/email:** Edit `.env.local` variables and `app/lib/knowledge-base.json`
2. **Projects:** Edit `PIPELINES` array in `app/components/sections/PipelinesSection.tsx`
3. **Experience:** Edit `EXPERIENCE` array in `app/components/sections/TimelineSection.tsx`
4. **Skills:** Edit `RADAR_DATA`, `LANG_DATA`, and `KPIS` in `app/components/sections/SkillsSection.tsx`
5. **Chat knowledge:** Edit `app/lib/knowledge-base.json`
6. **Profile photo:** Replace the emoji placeholder in `HeroSection.tsx` with an `<Image>` component pointing to your photo

### Upgrade Chat to Real AI

In `app/api/chat/route.ts`, replace `generateReply()` with an actual LLM call:

```typescript
// Install: npm install @anthropic-ai/sdk
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

const response = await anthropic.messages.create({
  model: 'claude-opus-4-6',
  max_tokens: 500,
  system: SYSTEM_PROMPT,
  messages: [{ role: 'user', content: message }]
})

const reply = response.content[0].type === 'text' ? response.content[0].text : ''
```

### Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  --terminal-green: #00FF87;  /* Change accent color */
  --terminal-cyan: #00D4FF;   /* Change primary color */
  --terminal-amber: #FFB800;  /* Change secondary accent */
}
```

---

## 📊 Database Schema

```
projects     — Portfolio case studies
skills       — Tech proficiency data  
experience   — Work history entries
messages     — Contact form submissions
analytics    — Page view / interaction events
```

All tables have Row Level Security (RLS) enabled. Public visitors can read projects/skills/experience and insert messages/analytics. Only the service role can read messages.

---

## 📦 Key Dependencies

```json
{
  "next": "14.1.0",
  "framer-motion": "^11.0.0",
  "recharts": "^2.10.0",
  "@supabase/supabase-js": "^2.39.0",
  "@supabase/ssr": "^0.1.0",
  "tailwindcss": "^3.3.0",
  "typescript": "^5"
}
```

---

## 🔒 Security Notes

- `SUPABASE_SERVICE_ROLE_KEY` is **server-only** — never expose in client code
- Contact form uses server-side API route for Supabase writes
- RLS policies prevent unauthorized data access
- Security headers configured in `vercel.json`

---

## 📝 License

MIT — free to use for personal portfolio projects.

---

## 🙋 Support

Questions? Open an issue or reach out at carlitom262@gmail.com
