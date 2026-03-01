# ✂ Snip — URL Shortener (Full Stack)

A full-stack URL shortener built with **React + Vite** (frontend) and **Node.js + Express + SQLite** (backend).

---

## 📁 Full Project Structure

```
snip/                                   ← Monorepo root
│
├── package.json                        ← Root scripts to run both servers
├── .gitignore
├── README.md
│
├── frontend/                           ── REACT FRONTEND (Vite) ──────────────
│   ├── index.html                      ← HTML entry point (loads fonts, mounts React)
│   ├── vite.config.js                  ← Vite config + dev proxy to backend
│   ├── package.json                    ← Frontend dependencies (React, Axios, etc.)
│   ├── .env                            ← VITE_API_BASE_URL=http://localhost:5000
│   │
│   └── src/
│       ├── main.jsx                    ← Mounts <App /> into #root
│       ├── App.jsx                     ← Root component — layout + wires everything
│       │
│       ├── api/
│       │   └── shortener.js            ← Axios API calls (POST /api/shorten)
│       │
│       ├── hooks/
│       │   └── useShortener.js         ← Custom hook: all state & form logic
│       │
│       ├── components/
│       │   ├── Header.jsx              ← Logo (✂ snip) + tagline
│       │   ├── Header.css
│       │   ├── UrlForm.jsx             ← URL input field + submit button + errors
│       │   ├── UrlForm.css
│       │   ├── Result.jsx              ← Short URL display + click count + copy button
│       │   ├── Result.css
│       │   ├── Footer.jsx              ← Simple footer
│       │   └── Footer.css
│       │
│       └── styles/
│           ├── global.css              ← CSS variables, reset, body/font styles
│           └── App.css                 ← Page layout, card, entrance animations
│
└── backend/                            ── NODE.JS BACKEND (Express) ──────────
    ├── package.json                    ← Backend dependencies (Express, SQLite, etc.)
    ├── .env                            ← PORT, BASE_URL, SHORT_CODE_LENGTH
    ├── .gitignore
    ├── urls.db                         ← SQLite database (auto-created on first run)
    │
    └── src/
        ├── server.js                   ← Express app entry: middleware + starts listener
        ├── routes.js                   ← Route handlers: POST /api/shorten, GET /:code
        └── db.js                       ← SQLite setup + query helper functions
```

---

## ⚙️ Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, Axios, plain CSS    |
| Backend   | Node.js, Express                    |
| Database  | SQLite (via `better-sqlite3`)       |
| ID gen    | `nanoid` (URL-safe random codes)    |
| Dev tools | Nodemon, Vite HMR                   |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or newer — https://nodejs.org

### 1. Clone / download the project

```bash
git clone <your-repo-url> snip
cd snip
```

### 2. Install all dependencies (both frontend and backend)

```bash
# From the monorepo root:
npm run install:all

# Or manually:
cd backend  && npm install && cd ..
cd frontend && npm install && cd ..
```

### 3. Configure environment variables

**Backend** — `backend/.env`:
```env
PORT=5000
BASE_URL=http://localhost:5000
SHORT_CODE_LENGTH=7
```

**Frontend** — `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

> These files are already included with sensible defaults.

### 4. Run both servers (two terminals)

```bash
# Terminal 1 — Backend
cd backend
npm run dev
# ✂ Snip backend running at http://localhost:5000

# Terminal 2 — Frontend
cd frontend
npm run dev
# App running at http://localhost:5173
```

Open **http://localhost:5173** in your browser. 🎉

---

## 🔌 API Reference

### `POST /api/shorten`

Shorten a long URL.

**Request:**
```json
POST http://localhost:5000/api/shorten
Content-Type: application/json

{ "longUrl": "https://example.com/some/very/long/url" }
```

**Success Response `201`:**
```json
{
  "shortUrl": "http://localhost:5000/abc1234",
  "clicks": 0
}
```

**Error Response `400`:**
```json
{ "message": "Invalid URL. Must start with http:// or https://" }
```

---

### `GET /:code`

Redirect to the original URL.

```
GET http://localhost:5000/abc1234
→ 301 Redirect to https://example.com/some/very/long/url
```

Also increments the click counter.

---

## 🗄 Database Schema

The SQLite database (`backend/urls.db`) is created automatically on first run.

```sql
CREATE TABLE urls (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  code        TEXT UNIQUE NOT NULL,       -- short code, e.g. "abc1234"
  long_url    TEXT NOT NULL,              -- original URL
  clicks      INTEGER DEFAULT 0,          -- redirect count
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

Inspect it with:
```bash
cd backend
sqlite3 urls.db "SELECT code, long_url, clicks FROM urls;"
```

---

## 🗂 Data Flow

```
User types URL → UrlForm
                    ↓
            useShortener (hook)
            validates URL client-side
                    ↓
            api/shortener.js
            POST /api/shorten
                    ↓
            Express → routes.js
            validates URL server-side
            generates nanoid code
                    ↓
            db.js → SQLite urls.db
                    ↓
            returns { shortUrl, clicks }
                    ↓
            Result component displays
            short URL + copy button
```

---

## 🏗 Building for Production

```bash
# Build the frontend static files
cd frontend && npm run build
# Output → frontend/dist/

# Run the backend in production mode
cd backend && npm start
```

For production, update `backend/.env`:
```env
BASE_URL=https://your-domain.com
```

And `frontend/.env`:
```env
VITE_API_BASE_URL=https://your-domain.com
```

---

## ✅ Features

- Shorten any `http://` or `https://` URL
- Duplicate detection — same long URL returns the same short link
- Click counter — tracks how many times each link is visited
- Copy to clipboard with visual feedback
- Loading spinner during API call
- Client-side + server-side URL validation
- Error messages for invalid URLs and network failures
- Responsive design (mobile-friendly)
- SQLite persistence — data survives server restarts
