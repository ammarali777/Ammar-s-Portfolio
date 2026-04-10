# 🌌 Ammar Ali — Digital Universe Portfolio

> A cinematic, immersive, interactive 3D portfolio experience built with Next.js + React Three Fiber.

---

## ✨ Features

- **Real-time 3D WebGL world** — Three.js scene with starfield, neural particles, crystal, orbit rings
- **5 interactive 3D zones** — click to explore About, Projects, Skills, Contact, Status
- **Animated camera** — smooth cinematic drift on landing, gentle sway in the nav world
- **AI Assistant** — floating chat UI with knowledge base about Ammar
- **Project Vault** — 4 projects with detailed modals, tech stacks, links
- **Skill Matrix** — 14 skills with animated fill bars + category filter
- **Contact Terminal** — futuristic console UI with real email via Nodemailer
- **Live System panel** — real-time session uptime, GitHub activity, build progress
- **Dark/Light mode** — Space (dark) vs Lab (light) environments
- **Mobile-friendly** — responsive UI with touch events on 3D canvas
- **Framer Motion** — staggered animations on all section transitions
- **Zero scroll** — pure exploration-based navigation

---

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
# or
yarn install
```

### 2. Environment Variables (Optional — for contact form email)

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=ammar@yourdomain.com
```

> To get a Gmail App Password: Google Account → Security → 2-Step Verification → App passwords

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
ammar-portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens, animations, utilities
│   │   ├── layout.tsx           # Root layout + metadata
│   │   ├── page.tsx             # Entry point (dynamic import)
│   │   └── api/
│   │       └── contact/
│   │           └── route.ts     # POST /api/contact — email handler
│   ├── components/
│   │   ├── Universe.tsx         # Root orchestrator — global state
│   │   ├── 3d/
│   │   │   ├── WorldCanvas.tsx  # R3F canvas scene root
│   │   │   ├── SceneCamera.tsx  # Animated camera rig
│   │   │   ├── AtmosphericLights.tsx
│   │   │   ├── StarField.tsx    # 3,000 star points
│   │   │   ├── NeuralParticles.tsx
│   │   │   ├── CentralCrystal.tsx
│   │   │   └── ZoneObjects.tsx  # 5 clickable octahedron zones
│   │   ├── ui/
│   │   │   ├── LandingOverlay.tsx   # Title + Enter button
│   │   │   ├── NavHints.tsx         # Zone hints overlay
│   │   │   ├── AIAssistant.tsx      # Floating AI chat
│   │   │   ├── Notification.tsx     # Toast system
│   │   │   ├── DarkModeToggle.tsx
│   │   │   └── SectionHeader.tsx    # Reusable section title
│   │   ├── sections/
│   │   │   ├── SectionPortal.tsx    # Section router + backdrop
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ProjectsSection.tsx  # Cards + detail modal
│   │   │   ├── SkillsSection.tsx    # Filterable skill grid
│   │   │   ├── ContactSection.tsx   # Terminal-style form
│   │   │   └── StatusSection.tsx    # Live metrics
│   │   └── layout/
│   │       └── types.ts
│   └── lib/
│       └── data.ts              # All portfolio content (single source of truth)
├── public/                      # Static assets
├── .env.local.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## 🎨 Customization

### Update Your Content

All portfolio data lives in one file: **`src/lib/data.ts`**

- Edit `personal` → name, bio, email, social links
- Edit `projects` → add/remove projects
- Edit `skills` → add/remove skills and levels
- Edit `aiResponses` → customize AI chatbot replies

### Changing Colors

Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --purple-glow: #a855f7;  /* primary accent */
  --purple-deep: #7c3aed;  /* secondary */
  ...
}
```

---

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel --prod
```

Add environment variables in Vercel dashboard → Project Settings → Environment Variables.

### Other Platforms

Any Node.js host that supports Next.js 14 (Railway, Render, Fly.io, etc.)

---

## 📱 Mobile Support

- Touch events on the 3D canvas for zone navigation
- Responsive grid layouts in all sections
- Font sizes scale with `clamp()`
- AI assistant collapses to save space

---

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| 3D Engine | React Three Fiber + Three.js |
| 3D Helpers | Drei |
| Animation | Framer Motion |
| Styling | Tailwind CSS + custom CSS |
| Fonts | Orbitron + Rajdhani + JetBrains Mono |
| Email | Nodemailer |
| Language | TypeScript |

---

## 📄 License

MIT — free to use, modify, and deploy.

---

Built with ❤️ by Ammar Ali — Full Stack Developer & AI Engineer
