<div align="center">

# 🎅 Santa's Workshop Gift Finder
### *The North Pole Deliberation Room*

**Built for the AI Sprouts Winter Hackathon 2026**

[![Live Demo](https://img.shields.io/badge/Live_Demo-christmasgift--kappa.vercel.app-B91C1C?style=for-the-badge&logo=vercel&logoColor=white)](https://christmasgift-kappa.vercel.app/)
[![Demo Video](https://img.shields.io/badge/YouTube-2:30_Video_Demo-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/d8PYfNHe3mU)
[![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Gemini API](https://img.shields.io/badge/Google_Gemini-gemini--3.5--flash--lite-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev/)

*A story-driven, multi-agent AI holiday gift advisor where three bickering elves—**Barnaby**, **Clara**, and **Pip**—debate gift ideas in real time before Santa delivers a budget-enforced final verdict.*

</div>

---

## 📖 Table of Contents
- [Overview](#-overview)
- [Key Features](#-key-features)
- [How It Works](#-how-it-works)
- [System Architecture & Tech Stack](#-system-architecture--tech-stack)
- [Getting Started Locally](#-getting-started-locally)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [Engineering Highlights & Lessons Learned](#-engineering-highlights--lessons-learned)
- [Roadmap](#-roadmap)
- [Links & Submission](#-links--submission)

---

## 🎄 Overview

Shopping for a thoughtful gift on a strict budget is stressful, and conventional AI gift assistants usually return generic, repetitive bullet lists that ignore real-world price limits. **Santa's Workshop Gift Finder: North Pole Deliberation** turns gift hunting into a tactile, story-driven North Pole experience.

The application opens with an animated story sequence that zooms through a 3D smartphone search directly into ornate, closed mahogany workshop doors. Clicking **`✨ Enter Santa's Workshop`** swings the 3D doors open with synthesized sleigh bells, welcoming users into the **North Pole Deliberation Room**—where three opinionated AI elves clash over gift ideas across six live rounds while Santa's Mood Meter tracks his approval before delivering an unwrappable, budget-safe present.

---

## ✨ Key Features

### 🎬 1. Cinematic Story Intro & 3D Workshop Doors
* **Narrative Opening Video (`/intro.mp4`):** Follows a young boy brainstorming a gift for his friend on a tight budget, searching on his phone, and zooming directly into the closed North Pole Workshop gates.
* **3D Perspective Interactive Door Swing:** Built with Framer Motion 3D transforms (`perspective`, `rotateY`), clicking **`✨ Enter Santa's Workshop`** swings the heavy mahogany double doors inward, spilling warm hearth light across the screen while unlocking browser Web Audio permissions for sound effects and Santa's voice.

### 📋 2. Smart Recipient Profiler & Workshop Vibes
* **One-Click Demo Presets:** Hanging wooden tags let users jump straight into curated test cases (*Broke CS Student ($25)*, *Coffee-Obsessed Aunt ($60)*, *Gym Bro Secret Santa ($35)*).
* **Custom Recipient Controls:** Tag-based hobbies and interests input, a budget ceiling slider (`$5` – `$250`) with quick-select buttons, and four distinct **Workshop Vibes**:
  * ⚖️ **Balanced:** Thoughtful mix of utility and delight
  * ⏱️ **Last-Minute Delivery:** Fast shipping, digital gifts, or local pickup
  * 🧹 **No Clutter:** Consumables, compact gear, or experiences
  * 🔥 **Maximum Chaos:** Unhinged, hilarious, yet surprisingly spot-on

### 🧝‍♂️ 3. Multi-Agent Elf Deliberation & Santa's Mood Meter
* **Three Adversarial AI Personas:**
  * **Barnaby (Practical Elf):** Audits durability, real-world utility, and cost-per-use while calling out overpriced fluff.
  * **Clara (Sentimental Elf):** Champions emotional meaning, nostalgia, and personal warmth.
  * **Pip (Chaotic Elf):** Pitches wildly creative, entertaining, and unconventional surprises that still obey the brief and budget.
* **Six-Turn Staggered Debate:** The elves directly respond to and roast each other's pitches across six animated turns.
* **Santa's Live Mood Meter:** An animated progress bar (*Checking List* 📋 → *Chuckling* 🔔 → *Ho-Ho-Approved!* 🎅) that climbs dynamically as the debate progresses.

### ☕ 4. Interactive Workshop Bribes
* Mid-session controls (**Pip's Espresso**, **Barnaby's Calculator**, and **Clara's Cocoa**) let users nudge the deliberation room on the fly—shifting elf temperament and triggering fresh gift pitches.

### 🎁 5. Santa's Grand Verdict, Wax-Sealed Gift Tag & Nice List
* **Interactive Gift Unwrapping:** Santa arrives with synthesized sleigh bells and a spoken holiday greeting (`"Ha ha ha! Merry Christmas!"`), delivering a ribbon-wrapped present box that bursts with confetti when tapped.
* **Downloadable Official Gift Tag:** Displays Santa's final rationale and exact under-budget price on a parchment gift tag stamped with a crimson wax seal—ready to download as an image.
* **Direct Shopping & Nice List Drawer:** Includes a one-click online shopping search button and a persistent **Nice List** drawer backed by `localStorage`.

---

## 🔄 How It Works

```text
[Story Video Intro] ──▶ [Closed 3D Mahogany Doors] ──▶ Click "Enter Santa's Workshop" (Unlocks Audio)
                                                                      │
                                                                      ▼
[Recipient Profile + Budget + Vibe] ──▶ POST /api/deliberate ──▶ [Gemini 3.5 Flash-Lite + responseSchema]
                                                                      │
                                                                      ▼
[6-Turn Elf Debate + Mood Meter] ◀── (Optional: Workshop Bribes) ────┘
         │
         ▼
[Wrapped Present Reveal] ──▶ Click to Unwrap ──▶ [Confetti + Santa Voice + Wax-Sealed Gift Tag + Nice List]
```

---

## 🏗️ System Architecture & Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** & **TypeScript** | Full-stack React architecture, API route handlers, and type-safe data contracts |
| **Styling & Motion** | **Tailwind CSS** & **Framer Motion** | Custom North Pole visual theme, 3D door perspective transitions, staggered chat reveals, and unboxing animations |
| **AI Model & SDK** | **Google Gemini (`gemini-3.5-flash-lite`)** via `@google/genai` | Multi-agent dialogue generation and structured JSON `responseSchema` enforcement |
| **Audio Engine** | **Web Audio API** & **Web Speech API** | Synthesized metallic sleigh bells, chimes, and Santa's spoken greeting with zero external audio bloat |
| **Deployment** | **Vercel** | Production hosting with automatic GitHub CI/CD |

---

## 🚀 Getting Started Locally

### Prerequisites
* **Node.js** `18.17` or higher
* **npm**, **yarn**, or **pnpm**
* A **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Magesh-cyber/Christmas-gift.git](https://github.com/Magesh-cyber/Christmas-gift.git)
   cd Christmas-gift
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file in the project root:
   ```env
   GEMINI_API_KEY="your_google_gemini_api_key_here"
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Visit [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔐 Environment Variables

| Variable | Required | Description |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | **Yes** | Server-side Google Gemini API key used by `/api/deliberate`. Keep this private—do **not** prefix with `NEXT_PUBLIC_`. |

---

## 📁 Project Structure

```text
Christmas-gift/
├── public/
│   └── intro.mp4                    # Animated story intro video
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── deliberate/
│   │   │       └── route.ts         # Server route orchestrating Gemini structured JSON responses
│   │   ├── globals.css              # North Pole color variables, parchment textures & utility styles
│   │   ├── layout.tsx               # Root layout, fonts & page metadata
│   │   └── page.tsx                 # Main Workshop Deliberation Room, presets, bribes & reveal flow
│   ├── components/
│   │   ├── WorkshopIntroOverlay.tsx # Full-screen story video + 3D mahogany double doors
│   │   └── ...                      # Elf avatars, Mood Meter, Gift Box, Wax-Sealed Tag & Nice List drawer
│   └── lib/
│       └── sound.ts                 # Web Audio API sleigh bells & Web Speech API Santa voice
├── .gitignore
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🧠 Engineering Highlights & Lessons Learned

* **Enforcing Multi-Agent Guardrails with `responseSchema`:** When orchestrating multiple AI personas in one turn, unconstrained prompts tend to make agents agree too quickly or suggest items above the user's budget. Pairing adversarial system instructions for Barnaby, Clara, and Pip with strict JSON `responseSchema` validation keeps each voice distinct while ensuring every recommended gift stays strictly within the user's budget ceiling.
* **60fps Cross-Device Performance:** Animating only GPU-composited properties (`transform`, `opacity`), capping background snow particles on mobile viewports, and adding automatic smooth-scroll anchors (`scrollIntoView`) when summoning the elves or unwrapping Santa's gift ensures responsive, stutter-free performance on both desktop and mobile screens.
* **Reliable Browser Audio Unlocking:** Using the interactive **"Enter Santa's Workshop"** door click as the primary user gesture cleanly initializes the browser's `AudioContext` so sleigh bells and Santa's greeting work reliably across Chrome, Safari, and mobile browsers.

---

## 🗺️ Roadmap

* **Live Retailer & Price Grounding:** Connect real-time product search and live inventory pricing for one-click checkout.
* **Multiplayer Secret Santa Rooms:** Allow friend groups to join a shared deliberation room, submit wishlists, and watch the elves debate gifts together.
* **Multi-Language & Custom Voice Packs:** Support localized holiday traditions and selectable narrator voices.

---

## 🔗 Links & Submission

* **Live Production App:** [https://christmasgift-kappa.vercel.app/](https://christmasgift-kappa.vercel.app/)
* **2:30 Video Walkthrough:** [https://youtu.be/d8PYfNHe3mU](https://youtu.be/d8PYfNHe3mU)
* **GitHub Repository:** [https://github.com/Magesh-cyber/Christmas-gift](https://github.com/Magesh-cyber/Christmas-gift)

---

<div align="center">
  Made with 🎄, ☕, and <strong>Google Gemini</strong> for the <strong>AI Sprouts Winter Hackathon 2026</strong>
</div>