# ⚡ PitchAI — Step-by-Step Setup Guide

## 1. Clone / Download Project

```bash
cd pitchai
```

---

## 2. MongoDB Atlas Setup (5 min)

1. Go to → https://cloud.mongodb.com  
2. Sign up free → Create a new project → Build a Cluster (free M0)
3. Database Access → Add Database User → set username + password
4. Network Access → Add IP Address → **Allow Access from Anywhere** (0.0.0.0/0)
5. Connect → Drivers → Copy the connection string:
   ```
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your user's password  
7. Add database name: append `/pitchai` before the `?`
   ```
   mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/pitchai?retryWrites=true&w=majority
   ```

---

## 3. Get API Keys

### Claude (Recommended)
1. Go to → https://console.anthropic.com
2. API Keys → Create Key
3. Copy the `sk-ant-api03-...` key

### OpenAI (Optional)
1. Go to → https://platform.openai.com/api-keys
2. Create new key, copy `sk-...`

### Gemini (Optional)
1. Go to → https://aistudio.google.com/app/apikey
2. Create API key, copy `AIza...`

---

## 4. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy env file
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/pitchai?retryWrites=true&w=majority
JWT_SECRET=make_this_a_long_random_string_32chars_minimum
JWT_EXPIRES_IN=7d

AI_PROVIDER=claude
ANTHROPIC_API_KEY=sk-ant-api03-YOUR_KEY_HERE

FRONTEND_URL=http://localhost:3000
```

```bash
# Start backend (development with auto-reload)
npm run dev

# ✅ You should see:
# ✅ MongoDB connected
# 🚀 Server running on port 5000
```

Test it:
```bash
curl http://localhost:5000/api/health
# → {"status":"ok","timestamp":"..."}
```

---

## 5. Frontend Setup

Open a **new terminal**:

```bash
cd frontend

# Install dependencies
npm install

# Create env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

```bash
# Start frontend
npm start

# Browser opens at http://localhost:3000 ✅
```

---

## 6. Using the App

1. Go to `http://localhost:3000`
2. Click **"Get Started Free"** → Sign up
3. Fill in your startup details across the 5-step form
4. Click **"✨ Generate Deck"**
5. Wait ~15–30 seconds for AI to generate
6. Preview your 12 slides in Grid or Presentation mode
7. Download as **PPT** or **PDF**

---

## 7. Production Deployment

### Option A: Railway (Easiest)

**Backend:**
```bash
# Install Railway CLI
npm i -g @railway/cli

cd backend
railway login
railway init
railway up

# Set env vars in Railway dashboard → Variables
```

**Frontend:**
```bash
cd frontend
# Build
npm run build

# Deploy to Vercel
npx vercel --prod
# Set REACT_APP_API_URL to your Railway backend URL
```

### Option B: Docker Compose

```bash
# At project root
cp .env.example .env
# Fill in .env values

docker-compose up -d

# App runs at:
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
```

### Option C: Render.com (Free)

1. Backend: New Web Service → connect GitHub repo → set `backend/` as root dir
   - Build: `npm install`
   - Start: `node server.js`
   - Add all env vars

2. Frontend: New Static Site → connect repo → set `frontend/` as root
   - Build: `npm run build`
   - Publish: `build`
   - Set `REACT_APP_API_URL` to Render backend URL

---

## 8. Switching AI Providers

In `backend/.env`, change `AI_PROVIDER`:

```env
# Claude (default, recommended)
AI_PROVIDER=claude
ANTHROPIC_API_KEY=sk-ant-...

# OpenAI GPT-4
AI_PROVIDER=openai
OPENAI_API_KEY=sk-...
# Also: cd backend && npm install openai

# Google Gemini
AI_PROVIDER=gemini
GEMINI_API_KEY=AIza...
# Also: cd backend && npm install @google/generative-ai
```

Restart backend after changing.

---

## 9. Project File Reference

```
pitchai/
├── README.md                          ← Full documentation
├── SETUP.md                           ← This file
├── docker-compose.yml                 ← Docker deployment
│
├── backend/
│   ├── server.js                      ← Express app entry point
│   ├── .env.example                   ← Environment variables template
│   ├── package.json
│   │
│   ├── models/
│   │   ├── User.js                    ← User schema (name, email, password)
│   │   └── Pitch.js                   ← Pitch deck schema
│   │
│   ├── controllers/
│   │   ├── authController.js          ← signup, login, getMe
│   │   └── pitchController.js         ← generate, history, export, delete
│   │
│   ├── routes/
│   │   ├── auth.js                    ← /api/auth/*
│   │   └── pitch.js                   ← /api/pitch/*
│   │
│   ├── middleware/
│   │   └── auth.js                    ← JWT protect middleware
│   │
│   └── services/
│       ├── aiService.js               ← Claude/OpenAI/Gemini integration
│       └── pptService.js              ← PptxGenJS deck generation
│
└── frontend/
    ├── public/index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    └── src/
        ├── App.jsx                    ← Router & routes
        ├── index.js                   ← React entry
        ├── index.css                  ← Global styles + Tailwind
        │
        ├── context/
        │   └── AuthContext.jsx        ← Auth state + login/logout/signup
        │
        ├── services/
        │   └── api.js                 ← Axios instance
        │
        ├── utils/
        │   ├── themes.js              ← Niche → theme/color mapping
        │   └── pdfExport.js           ← jsPDF + html2canvas export
        │
        ├── components/
        │   ├── Navbar.jsx             ← Top nav with user dropdown
        │   ├── ProtectedRoute.jsx     ← Auth guard for routes
        │   ├── SlideCard.jsx          ← Single slide card + charts
        │   ├── DeckCard.jsx           ← Dashboard deck card
        │   └── LoadingOverlay.jsx     ← AI generation loading screen
        │
        └── pages/
            ├── LandingPage.jsx        ← Public marketing homepage
            ├── LoginPage.jsx          ← Login form
            ├── SignupPage.jsx         ← Signup form
            ├── DashboardPage.jsx      ← User dashboard + stats + history
            ├── GeneratePage.jsx       ← 5-step pitch input form
            └── DeckViewPage.jsx       ← Slide grid + preview + export
```

---

## 10. Troubleshooting

| Problem | Fix |
|---------|-----|
| `MongoDB connection error` | Check MONGO_URI format, whitelist your IP in Atlas |
| `AI provider error` | Verify API key, check provider has credits |
| `CORS error` | Set `FRONTEND_URL` in backend .env to match frontend origin |
| `JWT invalid` | Clear localStorage, login again |
| `PPT download fails` | Check backend console for pptxgenjs errors |
| `npm install fails` | Use Node.js 18+, try `npm install --legacy-peer-deps` |
| `Frontend blank page` | Check browser console, verify `REACT_APP_API_URL` is set |

