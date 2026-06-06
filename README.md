# 🚀 AI Career Roadmap Generator

A React app that generates personalized week-by-week learning roadmaps using the Claude API.

---

## ⚡ Quick Setup (3 steps)

### Step 1 — Install dependencies
Open this folder in your terminal and run:
```bash
npm install
```

### Step 2 — Add your API key
Open `src/App.js` and find line 84:
```js
const API_KEY = "YOUR_ANTHROPIC_API_KEY";
```
Replace `YOUR_ANTHROPIC_API_KEY` with your actual key from:
👉 https://console.anthropic.com/

### Step 3 — Start the app
```bash
npm start
```
The app opens at **http://localhost:3000** 🎉

---

## 📁 Project Structure
```
career-roadmap/
├── public/
│   └── index.html        ← HTML template
├── src/
│   ├── App.js            ← Main app (all logic + UI)
│   ├── index.js          ← React entry point
│   └── index.css         ← Global styles
├── package.json
└── README.md
```

---

## 🌐 Deploy to Vercel (for your resume)
1. Push this folder to GitHub
2. Go to https://vercel.com → Import your repo
3. Click Deploy — done! You get a live link like `your-app.vercel.app`

---

## 🛠 Tech Stack
- React 18
- Claude API (claude-sonnet-4)
- Google Fonts (Syne + DM Sans)
- Pure CSS-in-JS (no extra libraries needed)

---

## ✨ Features
- Enter current skills + dream job
- Choose 4 / 8 / 12 week duration
- AI generates a personalized roadmap
- Color-coded week cards with resources
- Quick-fill chips for fast input
