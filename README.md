# 🎯 TrendHunter AI

> AI-powered product trend intelligence platform built on the MERN stack.

![Tech Stack](https://img.shields.io/badge/Stack-MERN-00f5d4?style=flat-square)
![Node](https://img.shields.io/badge/Node-20-green?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square)
![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=flat-square)

## ✨ Features

- **Trend Score (0–100)** — weighted scoring across category, market, and price signals
- **Viral Probability** — Low / Medium / High prediction
- **Competition Score** — market saturation analysis
- **Risk Level** — volatility index for the product niche
- **Suggested Price Range** — optimal pricing based on category margin data
- **Top 5 Cities** — demand mapping with growth percentage
- **AI Insight** — GPT-4o-mini narrative analysis (with rule-based fallback)
- **Analysis History** — filterable, sortable prediction log with delete

---

## 🏗 Architecture

```
trendhunter-ai/
├── client/               React 18 + Vite + Framer Motion + Recharts
│   ├── src/
│   │   ├── pages/        AnalyzePage, ResultPage, HistoryPage
│   │   ├── components/   Charts (Gauge, Radar, CityBar), MetricCard
│   │   └── api/          Axios client with interceptors
│
├── server/               Node.js + Express
│   ├── engine/
│   │   └── aiEngine.js   Rule-based scoring + OpenAI GPT-4o-mini
│   ├── models/           Mongoose schemas
│   ├── routes/           /api/analyze, /api/predictions
│   └── middleware/       Error handler, Rate limiter
│
└── docker-compose.yml    MongoDB + API + Client (one-command launch)
```

---

## 🚀 Quick Start

### Option 1 — Docker (Recommended)

```bash
# Clone the repo
git clone https://github.com/yourusername/trendhunter-ai.git
cd trendhunter-ai

# Set your OpenAI key (optional — falls back to rule-based)
echo "OPENAI_API_KEY=sk-..." > .env

# Start everything
docker compose up --build
```

Visit: http://localhost:3000

### Option 2 — Local Development

**Prerequisites:** Node 18+, MongoDB running locally

```bash
# 1. Backend
cd server
cp .env.example .env        # Edit with your MongoDB URI + OpenAI key
npm install
npm run dev                 # Runs on http://localhost:5000

# 2. Frontend (new terminal)
cd client
cp .env.example .env
npm install
npm run dev                 # Runs on http://localhost:5173
```

---

## 🔑 Environment Variables

### Server (`server/.env`)
| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | API server port |
| `MONGODB_URI` | `mongodb://localhost:27017/trendhunter` | MongoDB connection string |
| `OPENAI_API_KEY` | *(optional)* | GPT-4o-mini key; falls back to rule-based engine |
| `NODE_ENV` | `development` | Environment |

### Client (`client/.env`)
| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `/api` | Backend API base URL |

---

## 📡 API Reference

### `POST /api/analyze`
Runs trend prediction for a product.

**Request:**
```json
{
  "productName": "Smart Posture Corrector Pro",
  "category": "Health & Beauty",
  "targetMarket": "Millennials (25-40)",
  "price": 49.99,
  "description": "AI-powered posture correction wearable"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "trendScore": 83,
    "viralProbability": "High",
    "competitionScore": 68,
    "riskLevel": "Medium",
    "suggestedPriceMin": 42,
    "suggestedPriceMax": 75,
    "topCities": [...],
    "aiInsight": "...",
    "engineUsed": "openai",
    "processingTime": 1240,
    "createdAt": "2024-01-15T..."
  }
}
```

### `GET /api/predictions`
Returns paginated analysis history.

**Query params:** `page`, `limit`, `category`, `sort` (date | trend)

### `GET /api/predictions/:id`
Returns a single prediction by ID.

### `DELETE /api/predictions/:id`
Deletes a prediction.

### `GET /api/predictions/stats/summary`
Returns aggregate stats.

---

## 🧠 AI Engine

The engine runs in two modes:

**1. OpenAI Mode** (when `OPENAI_API_KEY` is set)
- Uses `gpt-4o-mini` with structured JSON output
- Falls back to rule-based if API call fails

**2. Rule-Based Mode** (always-available fallback)
- 12 category intelligence profiles with base scores
- Market multipliers per demographic segment
- Price sweet-spot scoring
- Keyword boosting from product name/description
- Deterministic city demand mapping

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, React Router v6 |
| Styling | CSS Modules, Framer Motion |
| Charts | Recharts (Gauge, Radar, Bar) |
| Backend | Node.js 20, Express 4 |
| Database | MongoDB 7, Mongoose 8 |
| AI | OpenAI GPT-4o-mini + custom rule engine |
| DevOps | Docker, Docker Compose, Nginx |

---

## 📁 Key Files

```
server/engine/aiEngine.js     ← Core AI scoring logic
server/models/Prediction.js   ← MongoDB schema
client/src/pages/ResultPage   ← Main results dashboard
client/src/components/charts/ ← All visualizations
```

---

## 🌐 Deployment

### Render / Railway
1. Deploy `server/` as a Node.js web service
2. Deploy `client/` as a static site (after `npm run build`)
3. Add env vars in your platform dashboard

### Environment tip
If deploying frontend separately, set `VITE_API_URL=https://your-api.render.com/api`

---

Made with ⚡ — TrendHunter AI
