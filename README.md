<div align="center">
  <img src="public/images/materna-logo.png" alt="Materna Logo" width="128" height="128" />

  # Materna

  <p><strong>Serene Fourth-Trimester Maternal Sanctuary & Newborn Development Tracking</strong></p>
  <p><em>"From Newborn to One"</em> — Supporting maternal physical and emotional recovery alongside 52 weeks of infant developmental milestones.</p>

  <p>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript 5" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss" alt="Tailwind CSS v4" /></a>
    <a href="https://supabase.com/"><img src="https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=for-the-badge&logo=supabase" alt="Supabase" /></a>
    <a href="https://ai.google.dev/"><img src="https://img.shields.io/badge/Gemini_AI-3.8_Flash-8E75B2?style=for-the-badge&logo=google" alt="Gemini AI" /></a>
  </p>
</div>

---

## 🌸 Overview

Standard pregnancy applications frequently end at delivery, leaving new mothers facing the **"postpartum cliff"**—a critical period where healthcare attention abruptly shifts away from the mother just as physical healing, hormonal shifts, sleep fragmentation, and round-the-clock infant care peak.

**Materna** bridges this care gap. Engineered with low cognitive friction and soothing, serene aesthetics, Materna is designed for **one-handed mobile use** during late-night nursing sessions. It unifies maternal recovery, emotional well-being, adaptive nap prediction, and infant developmental intelligence across the first 52 weeks of life.

---

## ✨ Key Capabilities

### 👶 1. 52-Week Infant Developmental Engine
- **Dynamic 13-Stage Animated Baby Visuals**: Automatically adapts from **Newborn (`0month`)** through **12 Months (`12month`)** with stage-specific micro-animations (floating `z z Z` for newborns, kicking limbs at Month 2, and gentle head tilts as baby grows).
- **52-Week Milestone Curriculum**: Week-by-week guidance calibrated to WHO & CDC/AAP benchmarks across motor, sensory, language, and social domains.
- **WHO Growth Tracking**: Compare infant weight and length against World Health Organization percentiles with instant **Metric (`kg / cm`)** and **Imperial (`lbs / in`)** switching and history editing.
- **1st Birthday Celebration**: Automatic confetti celebration modal when baby reaches 365 days, plus a replayable **`1 Year Old!`** badge.

### 😴 2. Adaptive Nap Predictor & Live Sleep Tracker
- **Personalized Sweet-Spot Engine**: Scales across all 52 weeks (AASM/AAP & NSF baselines), blends **70% personal rolling wake-window average + 30% age baseline** once 3+ naps are logged, adjusts for morning vs. pre-bedtime windows, and shortens predictions after `< 35m` catnaps.
- **Live Start-to-Wake Nap Tracker**: Tap *"Baby Went to Sleep"* to start live tracking and *"Baby Just Woke Up"* to automatically log exact elapsed minutes and reset the wake window.
- **Forgotten-Timer Safeguard**: Automatically flags timers running `>= 5 hours` with quick-log presets (`30m`–`2h`), custom minute entry, and a one-tap **Discard Timer** option so multi-day timers never skew sleep stats.

### 🍼 3. One-Tap Newborn Care Intelligence
- **Quick-Log Summary**: One-tap logging for breast/bottle feeds, wet/dirty diapers, and sleep intervals with bottom-center toast confirmations.
- **Live Relative Timestamps & Smart Alerts**: Age-aware feeding and nap reminders synchronized between the dashboard and top notification bell.
- **Safe Activity History**: Full-screen portal timeline to edit or remove past entries with confirmation prompts before deletion.

### 🧘‍♀️ 4. Maternal Physical Recovery & Pelvic Health Hub
- **4-Stage 52-Week Recovery Stepper**: Guided progression through Acute Healing (Weeks 1–3), Tissue Remodeling (Weeks 4–7), Core & Pelvic Reintegration (Weeks 8–16), and Functional Stamina (Weeks 17–52+).
- **Pelvic Floor & Core Exercises**: Clinically aligned breathwork and gentle rehab check-offs with historical compliance tracking.
- **Daily Hydration Monitor**: Visual daily glass tracker calibrated for lactating and recovering mothers.

### 🤍 5. State of Mind & Emotional Analytics
- **5-Point Serene Check-In**: Low-friction emotional check-ins (*Depleted, Fragile, Balanced, Grounded, Joyful*) using minimalist iconography and instant toast confirmation.
- **Root-Cause Trigger Tagging**: Correlate mood shifts with sleep deprivation, feeding, physical healing, partner support, and quiet time.
- **Weekly EMA Momentum & Box Breathing**: Recency-weighted weekly momentum heart, 7-day mood trajectory chart, and a guided 1-minute vagus nerve breathing reset.

### 🎧 6. Serenity Audio Sanctuary
- **Curated Ambient Soundscapes**: Womb white noise, gentle streams, newborn sleep tones, acoustic piano, and peaceful rain synthesized via Web Audio API.
- **Refined Gradient Player**: Play/pause, skip, volume/mute controls, and favorite track bookmarking.

### 🤖 7. Ask Materna AI Sanctuary Companion
- **24/7 Empathetic Support**: Powered by Google Gemini 3.8 Flash with deterministic pre- and post-LLM clinical safety guardrails (crisis hotlines, urgent medical red flags, medication dosing limits, and AAP safe sleep).
- **Server-Verified Context**: Loads mother/baby profile context server-side for the authenticated session to provide relevant, compassionate guidance.

---

## 🧩 Web System Features

| Feature | What It Does | Code Paths |
| :--- | :--- | :--- |
| **Dashboard & Daily Rhythm** | Renders the main postpartum dashboard, shared layout navigation (`components/shared/Navbar.tsx`, `components/shared/BottomNav.tsx`), greeting header (`components/shared/HeroGreeting.tsx`), and central application state. | `app/(dashboard)/page.tsx`, `app/(dashboard)/layout.tsx`, `lib/context/MaternaContext.tsx` |
| **Baby Quick-Log & Predictive Nap Scheduling** | Captures quick infant logs (feeding, diapers, sleep state) and calculates age-appropriate wake windows and next-nap estimates using recent sleep patterns and sleepy-cue guidance. | `components/postpartum/BabyQuickLogSummary.tsx`, `components/postpartum/NextNapPredictor.tsx`, `lib/napPredictor.ts` |
| **Maternal Mood, Recovery & Serenity Audio** | Supports daily emotional check-ins, affirmations, 52-week maternal recovery and nourishment guidance (e.g., iron, hydration, folate, pelvic floor/lumbar stability), and calming audio playback. | `app/(dashboard)/mood/page.tsx`, `app/(dashboard)/recovery/page.tsx`, `components/postpartum/MaternalMoodReflection.tsx`, `components/postpartum/SerenityAudioPlayer.tsx`, `lib/data/maternalRecovery52.ts`, `lib/serenityAudio.ts` |
| **52-Week Milestones & WHO Growth Tracking** | Maps weekly developmental leaps, stage imagery (`0month.png`–`12month.png`), unit conversions, and infant growth tracking against World Health Organization (WHO) standards. | `components/postpartum/NewbornGrowthMilestones.tsx`, `lib/data/babyMilestones52.ts`, `lib/units.ts`, `public/images/baby-stages/` |
| **Context-Aware AI Assistant** | Exposes a Next.js API route (`/api/ai`) with request rate limiting and response/prompt guardrails, paired with a floating trigger and modal chat interface. | `app/api/ai/route.ts`, `components/shared/AiAssistantModal.tsx`, `components/shared/FloatingAiButton.tsx`, `lib/ai/guardrails.ts`, `lib/ai/rateLimit.ts` |
| **Authentication, Onboarding & User Data APIs** | Manages sign-in, onboarding, password resets, auth callbacks, profile preferences, postpartum stage updates, user data export, and account deletion with confirmation (`components/shared/ConfirmDeleteModal.tsx`). | `app/(auth)/login/page.tsx`, `app/(auth)/onboarding/page.tsx`, `app/(auth)/reset-password/page.tsx`, `app/auth/callback/route.ts`, `app/(dashboard)/profile/page.tsx`, `app/api/user/stage/route.ts`, `app/api/user/export/route.ts`, `app/api/user/delete/route.ts`, `lib/supabase/client.ts`, `lib/supabase/server.ts`, `proxy.ts` |
| **PostgreSQL Schema, Migrations & Seed Data** | Defines database tables, growth onboarding synchronization, active sleep timestamps, Row-Level Security (RLS) and trigger hardening, seed records, and TypeScript database types. | `supabase/migrations/01_postpartum_schema.sql`, `supabase/migrations/02_sync_growth_onboarding.sql`, `supabase/migrations/03_add_baby_sleeping_since.sql`, `supabase/migrations/04_security_rls_and_trigger_hardening.sql`, `supabase/seed.sql`, `types/database.ts`

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16](https://nextjs.org/) | App Router, Server & Client Components, Cache Components |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) | Strict type safety across schemas, APIs, and UI |
| **UI & Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Custom Serenity palette (`Playfair Display` + `Plus Jakarta Sans`), scroll reveals |
| **Icons & Effects** | [Lucide React](https://lucide.dev/) & [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) | Minimal outline iconography and milestone celebrations |
| **Database & Auth** | [Supabase](https://supabase.com/) | PostgreSQL, Row Level Security (`USING` + `WITH CHECK`), SSR cookie auth |
| **AI Intelligence** | [Google Gemini API](https://ai.google.dev/) | Server-authenticated `gemini-3.8-flash` with deterministic clinical guardrails |
| **State & Cache** | Local-First React Context | `sessionStorage` profile cache synchronized with Supabase cloud DB |

---

## 📁 Repository Layout

```text
Materna/
├── app/
│   ├── (auth)/
│   │   ├── login/               # Email/Password & Google OAuth authentication
│   │   └── onboarding/          # 2-step setup + Blooming Sanctuary welcome sequence
│   ├── (dashboard)/
│   │   ├── layout.tsx           # Responsive shell, Navbar, BottomNav & Floating AI CTA
│   │   ├── page.tsx             # Main Sanctuary Journey dashboard
│   │   ├── mood/                # State of Mind analytics & 1-minute box breathing
│   │   ├── recovery/            # 4-stage maternal recovery, hydration & nutrition hub
│   │   └── profile/             # Profile management, data export, and account reset
│   ├── api/
│   │   ├── ai/                  # Authenticated Gemini AI companion endpoint
│   │   └── user/
│   │       ├── stage/           # Validated profile & stage updates
│   │       ├── export/          # Formula-safe CSV & JSON data export
│   │       └── delete/          # Verified user data & PII reset endpoint
│   ├── auth/callback/           # Hardened OAuth callback with same-origin redirect check
│   ├── globals.css              # Serenity design tokens, scroll reveals & baby animations
│   └── layout.tsx               # Root layout & Playfair Display / Plus Jakarta Sans fonts
├── components/
│   ├── postpartum/
│   │   ├── BabyQuickLogSummary.tsx     # One-tap feed, diaper, and sleep logger
│   │   ├── MaternalMoodReflection.tsx  # State of Mind heart, donut chart & check-in
│   │   ├── NewbornGrowthMilestones.tsx # 52-week milestone cards & WHO growth tracker
│   │   ├── NextNapPredictor.tsx        # Adaptive Sweet-Spot predictor & live sleep timer
│   │   └── SerenityAudioPlayer.tsx     # Web Audio ambient soundscapes player
│   └── shared/
│       ├── AiAssistantModal.tsx        # Clinical-guardrailed AI chat modal
│       ├── BottomNav.tsx               # Mobile pill navigation bar
│       ├── ConfirmDeleteModal.tsx      # Reusable delete confirmation dialog
│       ├── HeroGreeting.tsx            # 13-stage animated baby card & 1st birthday modal
│       ├── LotusIcon.tsx               # Brand logo component
│       ├── ModalPortal.tsx             # Document-body portal for full-screen modals/toasts
│       ├── Navbar.tsx                  # Minimal top bar & live notification popover
│       ├── SanctuaryLoader.tsx         # Blooming Sanctuary onboarding transition
│       └── ScrollReveal.tsx            # IntersectionObserver scroll-reveal wrapper
├── docs/
│   ├── adaptive-nap-predictor.md       # Adaptive nap prediction algorithm specification
│   ├── color-palette.md                # Full Materna color & design token reference
│   └── reference.md                    # Clinical bibliography (WHO, CDC/AAP, AASM, NSF)
├── lib/
│   ├── ai/guardrails.ts                # Deterministic crisis, medical & scope guardrails
│   ├── context/MaternaContext.tsx      # State engine with sessionStorage & Supabase sync
│   ├── data/                           # 52-week baby milestone & maternal recovery datasets
│   ├── supabase/                       # Supabase browser & server SSR clients
│   ├── napPredictor.ts                 # Adaptive nap prediction engine
│   ├── serenityAudio.ts                # Web Audio API soundscape synthesizer
│   └── utils.ts                        # Postpartum age engine, EMA momentum & formatters
├── public/images/
│   ├── materna-logo.png                # Official Materna brand emblem
│   └── baby-stages/                    # 0month.png – 12month.png developmental illustrations
├── supabase/
│   ├── migrations/                     # Numbered PostgreSQL schema & RLS migrations
│   └── seed.sql                        # Default development seed data
└── types/database.ts                   # TypeScript database types

```

---

## 🚀 Getting Started

### 1. Prerequisites

* [Node.js](https://nodejs.org/) (v20.x or higher)
* [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)
* A [Supabase](https://supabase.com/) project
* A [Google AI Studio](https://aistudio.google.com/) API Key (for the Ask Materna AI companion)

### 2. Installation

```bash
# Clone the repository
git clone [https://github.com/ari5en/Materna.git](https://github.com/ari5en/Materna.git)
cd Materna

# Install dependencies
npm install

```

### 3. Environment Configuration

Copy `.env.example` to `.env.local` and configure your keys:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=[https://your-project.supabase.co](https://your-project.supabase.co)
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Server-only Google Gemini AI Companion (never prefix with NEXT_PUBLIC_)
GEMINI_API_KEY=your-gemini-api-key
GEMINI_MODEL=gemini-3.8-flash

```

### 4. Database Setup (Supabase)

Execute the migrations in order in your Supabase SQL Editor:

1. `supabase/migrations/01_postpartum_schema.sql`
2. `supabase/migrations/02_sync_growth_onboarding.sql`
3. `supabase/migrations/03_add_baby_sleeping_since.sql`
4. `supabase/migrations/04_security_rls_and_trigger_hardening.sql`

> **Tip for Local Google OAuth:** In **Supabase Dashboard → Authentication → URL Configuration → Redirect URLs**, add `http://localhost:3000/**` so Google Sign-In redirects back to localhost during development.

### 5. Running Development Server

```bash
npm run dev

```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Production Build

```bash
# Build the optimized production bundle
npm run build

# Start the production server
npm run start

```

---

## 🔒 Security & Privacy

Postpartum health and infant logs are deeply sensitive. Materna enforces defense-in-depth protections across database, API, and browser layers:

* **Strict PostgreSQL Row Level Security (RLS)**: All user tables enforce `auth.uid()` isolation on both `USING` and `WITH CHECK` clauses, preventing unauthorized reads, writes, or ownership reassignment.
* **Server-Side API Authentication**: All API routes (`/api/ai`, `/api/user/*`) verify the Supabase session via `supabase.auth.getUser()` server-side, derive `user.id` strictly from the verified session, and enforce per-user rate limiting on AI requests.
* **Hardened OAuth & Exports**: `/auth/callback` validates same-origin relative redirect paths; `/api/user/export` neutralizes CSV formula injection (`=`, `+`, `-`, `@`) and sets `Cache-Control: no-store, private`.
* **HTTP Security Headers**: Configured in `next.config.ts` with `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
* **Scoped Browser Cache**: Profile state is cached in `sessionStorage` (cleared on sign-out and tab close) rather than persistent `localStorage`.

---

## 📚 Documentation

* [Clinical References & Bibliography](https://www.google.com/search?q=docs/reference.md) — WHO, CDC/AAP, AASM, and National Sleep Foundation sources
* [Adaptive Nap Predictor Spec](https://www.google.com/search?q=docs/adaptive-nap-predictor.md) — 5-step prediction formula & calibration rules
* [Color Palette & Design Tokens](https://www.google.com/search?q=docs/color-palette.md) — Complete hex, gradient, typography, and elevation tokens

---

## 📄 License

This project is licensed under the [MIT License](https://www.google.com/search?q=LICENSE).

---

<p align="center"> <b> Bay · Casanova · Larga </b> </p>


