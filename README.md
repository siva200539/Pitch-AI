# 🚀 PitchAI — AI Pitch Deck Generator SaaS

A full-stack, production-ready web app that generates investor-ready 12-slide pitch decks using Claude AI, with PPT/PDF export, user auth, and a beautiful dashboard.

---

## 🗂 Project Structure

```
pitchai/
├── backend/               # Node.js + Express API
│   ├── controllers/       # Route handlers
│   ├── middleware/        # JWT auth middleware
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── services/          # AI service, PPT service
│   ├── server.js          # Entry point
│   ├── .env.example       # Environment variables template
│   └── package.json
│
└── frontend/              # React app
    ├── src/
    │   ├── components/    # Reusable UI components
    │   ├── context/       # Auth context
    │   ├── pages/         # Page components
    │   ├── services/      # Axios API client
    │   └── utils/         # Themes, PDF export
    ├── public/
    └── package.json
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (free tier works)
- Anthropic API key (or OpenAI/Gemini)

---

## 🔧 Backend Setup

### 1. Navigate to backend
```bash
cd pitchai/backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/pitchai?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_min_32_chars
JWT_EXPIRES_IN=7d

# AI Provider: "claude", "openai", or "gemini"
AI_PROVIDER=claude

# Claude (recommended)
ANTHROPIC_API_KEY=sk-ant-api03-...

# Optional: OpenAI
OPENAI_API_KEY=sk-...

# Optional: Gemini
GEMINI_API_KEY=AIza...

FRONTEND_URL=http://localhost:3000
```

### 4. Get MongoDB URI
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas) → Create free cluster
2. Click **Connect** → **Drivers** → copy connection string
3. Replace `<password>` with your DB user password

### 5. Start backend
```bash
# Development
npm run dev

# Production
npm start
```

Backend runs at: `http://localhost:5000`

---

## 🎨 Frontend Setup

### 1. Navigate to frontend
```bash
cd pitchai/frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
Create `frontend/.env`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start frontend
```bash
npm start
```

Frontend runs at: `http://localhost:3000`

---

## 🔑 API Routes Reference

### Authentication
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/auth/signup` | Register new user | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/me` | Get current user | ✅ |

### Pitch Decks
| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/pitch/generate` | Generate new pitch deck | ✅ |
| GET | `/api/pitch/history` | Get all user's pitch decks | ✅ |
| GET | `/api/pitch/stats` | Get dashboard stats | ✅ |
| GET | `/api/pitch/:id` | Get single pitch deck | ✅ |
| PUT | `/api/pitch/:id` | Update pitch slides | ✅ |
| DELETE | `/api/pitch/:id` | Delete pitch deck | ✅ |
| GET | `/api/pitch/:id/export/ppt` | Download as .pptx | ✅ |

---

## 🤖 Switching AI Providers

In your `.env`, change `AI_PROVIDER`:

```env
# Use Claude (Anthropic) - RECOMMENDED
AI_PROVIDER=claude
ANTHROPIC_API_KEY=sk-ant-...

# Use OpenAI GPT-4
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
# npm install openai  (in backend)

# Use Google Gemini
AI_PROVIDER=gemini
GEMINI_API_KEY=AIza...
# npm install @google/generative-ai  (in backend)
```

---

## 📦 MongoDB Schemas

### User
```js
{
  name: String,
  email: String (unique),
  password: String (bcrypt hashed),
  createdAt: Date
}
```

### Pitch
```js
{
  userId: ObjectId (ref: User),
  startupName: String,
  niche: String,        // Healthcare, Finance, Food, etc.
  category: String,
  theme: String,
  colorPalette: String,
  iconStyle: String,
  slides: [{
    title: String,
    bullets: [String],  // max 5
    imagePrompt: String,
    emoji: String,
    graph: { type: String, data: Array }
  }],
  status: 'generating' | 'completed' | 'failed',
  exportCount: Number,
  createdAt: Date
}
```

---

## 🎨 Niche → Theme Mapping

| Niche | Colors | Icons |
|-------|--------|-------|
| Healthcare | Blue & White | Medical, Clean |
| Finance | Navy & Emerald | Business, Charts |
| Food | Red & Orange | Culinary, Food |
| Education | Yellow & Royal Blue | Academic, Books |
| Technology | Purple & Electric Blue | Futuristic |
| Default | Slate & Indigo | Modern, Professional |

---

## 🛠 Tech Stack

**Frontend:** React 18, Tailwind CSS, Framer Motion, Recharts, React Router DOM, Axios, jsPDF, html2canvas

**Backend:** Node.js, Express.js, MongoDB Atlas, Mongoose, JWT, bcryptjs, PptxGenJS

**AI:** Claude API (Anthropic) — switchable to OpenAI or Gemini

---

## 🚀 Production Deployment

### Backend (Railway / Render / Fly.io)
1. Set all environment variables in the platform's dashboard
2. Set `FRONTEND_URL` to your deployed frontend URL
3. Deploy the `backend/` folder

### Frontend (Vercel / Netlify)
1. Set `REACT_APP_API_URL` to your deployed backend URL
2. Build command: `npm run build`
3. Output dir: `build`

---

## 🔐 Security Notes

- JWT tokens expire in 7 days (configurable via `JWT_EXPIRES_IN`)
- Passwords hashed with bcrypt (12 rounds)
- All pitch routes require valid JWT token
- CORS configured to allow only your frontend URL
- API keys never exposed to frontend

---

## 📄 Features Summary

- ✅ JWT Authentication (signup/login/logout)
- ✅ Protected routes (frontend + backend)
- ✅ 5-step startup input form
- ✅ AI generates exactly 12 slides
- ✅ Auto niche detection
- ✅ Dynamic design themes per industry
- ✅ Recharts: Pie, Line, Bar charts
- ✅ Live slide preview (grid + presentation mode)
- ✅ PPT export via PptxGenJS
- ✅ PDF export via jsPDF + html2canvas
- ✅ Dashboard with deck history & stats
- ✅ Delete decks
- ✅ Glassmorphism dark UI with animations
- ✅ Fully responsive (mobile-first)
