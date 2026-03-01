# ✂ Snip — URL Shortener Frontend

A clean, modern React frontend for a URL shortener service.  
Built with **React + Vite**, **Axios**, and plain CSS — no heavy UI libraries.

---

## 📁 Project Structure

```
url-shortener/
├── index.html                  # HTML entry point (loads fonts, mounts React)
├── vite.config.js              # Vite config with dev proxy
├── .env                        # Environment variables (backend URL)
├── package.json
└── src/
    ├── main.jsx                # React entry — mounts <App />
    ├── App.jsx                 # Root component, wires everything together
    │
    ├── api/
    │   └── shortener.js        # Axios API calls (POST /api/shorten)
    │
    ├── hooks/
    │   └── useShortener.js     # Custom hook — all state & logic
    │
    ├── components/
    │   ├── Header.jsx          # Logo and tagline
    │   ├── Header.css
    │   ├── UrlForm.jsx         # URL input + submit button
    │   ├── UrlForm.css
    │   ├── Result.jsx          # Short URL display + copy button
    │   ├── Result.css
    │   ├── Footer.jsx          # Simple footer
    │   └── Footer.css
    │
    └── styles/
        ├── global.css          # CSS variables, reset, body styles
        └── App.css             # Page layout + card styles
```

---

## 🚀 Running Locally

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the backend URL

Open `.env` and set your backend URL:

```env
VITE_API_BASE_URL=http://localhost:5000
```

> **Note:** In Vite, environment variables **must** be prefixed with `VITE_` to be accessible in the browser.

### 3. Start the development server

```bash
npm run dev
```

The app will be available at **http://localhost:5173**

API requests to `/api/*` are automatically proxied to `VITE_API_BASE_URL`  
(configured in `vite.config.js`), so no CORS issues during development.

---

## 🏗 Building for Production

```bash
npm run build
```

Output goes to the `dist/` folder. Serve it with any static file host (Vercel, Netlify, Nginx, etc.).

For production, set the real backend URL before building:

```bash
VITE_API_BASE_URL=https://your-backend.com npm run build
```

---

## 🔌 API Contract

| Method | Endpoint       | Body                    | Response                         |
|--------|---------------|-------------------------|----------------------------------|
| POST   | /api/shorten   | `{ longUrl: string }`  | `{ shortUrl: string, clicks: number }` |

---

## ✅ Features

- Input field with URL validation
- Loading spinner during request
- Displays generated short URL
- Shows click count
- Copy-to-clipboard button with visual feedback
- Error handling (invalid URL, network errors, server errors)
- Fully responsive (mobile-friendly)
