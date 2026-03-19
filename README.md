# 🛡️ CyberShield — Personal Security Center

A clean, privacy-first cybersecurity dashboard that helps users check email breaches, scan suspicious URLs, and harden their social media accounts.

Built with React, Vite, and Tailwind CSS.

![CyberShield](https://img.shields.io/badge/CyberShield-2026-cyan?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind-4-38bdf8?style=for-the-badge&logo=tailwindcss)

---

## ✨ Features

### 🔍 Smart Search Bar
Automatically detects whether the user entered an email address or a URL and routes them to the correct security tool instantly.

### 🛡️ Identity Guard
Checks if an email address has been exposed in known data breaches using the XposedOrNot API. Returns breach count and risk level in real time.

### 🔗 Link Shield
Scans any URL for malware, phishing, and social engineering threats using the Google Safe Browsing API — the same engine that powers Google Chrome.

### 📋 Security Hardening Guides
Interactive checklists for locking down:
- ✈️ Telegram
- 📸 Instagram
- 🎵 TikTok
- 𝕏 X (Twitter)

Each checklist item links directly to the official settings page so users can take action immediately.

---

## 🔒 Privacy First

CyberShield **never stores any user data.** No database, no accounts, no tracking. Every scan is processed in real time and discarded immediately.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework |
| Vite 8 | Build Tool |
| Tailwind CSS 4 | Styling |
| Google Safe Browsing API | URL Threat Detection |
| XposedOrNot API | Email Breach Detection |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher

### Installation
```bash
# Clone the repository
git clone https://github.com/YOURUSERNAME/cybersecurity-dashboard.git

# Move into the project
cd cybersecurity-dashboard

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

### Environment Variables

Create a `.env` file in the root directory:
```
VITE_GOOGLE_API_KEY=your_google_safe_browsing_key
```

### Run Locally
```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📁 Project Structure
```
cybersecurity-dashboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── api.js              # API integrations
│   ├── App.jsx             # Main app component
│   ├── Checklists.jsx      # Security hardening guides
│   ├── ParticleBackground.jsx  # Animated background
│   ├── TypeWriter.jsx      # Typing animation
│   └── main.jsx
├── .env                    # API keys (not committed)
├── index.html
└── vite.config.js
```

---

## 🌍 Live Demo

> Coming soon — deploying to Vercel

---

## 👤 Author

Built & designed by **FMOLN**

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
```

---

Save it and then we do one final thing before GitHub — create a `.env.example` file so other developers know what keys they need.

Create a new file called `.env.example` in your root folder:
```
VITE_GOOGLE_API_KEY=your_google_safe_browsing_key_here