# 🎅 Santa's Workshop Gift Finder — The North Pole Deliberation Room

> **Built for the AI Sprouts Winter Hackathon 2026**  
> A story-driven AI holiday gift advisor where three bickering elves—**Barnaby**, **Clara**, and **Pip**—debate gift ideas in real time before Santa delivers a budget-enforced final verdict.

---

## ✨ Key Features

- **🎬 Story-Driven Intro & 3D Workshop Doors:** Opens with an animated story sequence that zooms into the North Pole Workshop double doors, swinging open in 3D perspective when you click **Enter Santa's Workshop**.
- **🧝‍♂️ Multi-Agent Elf Deliberation:** Enter a recipient, their hobbies, a strict budget ceiling, and a workshop vibe—or test immediately with one-click demo presets. Three distinct AI personas debate across six animated rounds while **Santa's Mood Meter** tracks his reaction:
  - **Barnaby (Practical Elf):** Prioritizes utility, durability, and cost-per-use while auditing overpriced ideas.
  - **Clara (Sentimental Elf):** Champions emotional meaning, nostalgia, and personal touches.
  - **Pip (Chaotic Elf):** Pitches wildly specific, hilarious ideas that technically fit the brief and budget.
- **☕ Interactive Workshop Bribes:** Nudge the deliberation mid-session with *Pip's Espresso*, *Barnaby's Calculator*, or *Clara's Cocoa* to steer the debate and trigger fresh pitches.
- **🎁 Interactive Gift Unwrapping & Wax-Sealed Gift Tag:** Santa arrives with sleigh bells and a festive greeting to deliver a wrapped present that strictly respects your budget, complete with a downloadable **Official North Pole Gift Tag** and a persistent **Nice List** drawer.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router) & TypeScript
- **Styling & Motion:** Tailwind CSS & Framer Motion (3D door perspective transitions, staggered dialogue reveals, and interactive gift unwrapping)
- **AI Engine:** Google Gemini API (`gemini-3.5-flash-lite`) via `@google/genai` with strict `responseSchema` structured JSON outputs
- **Audio:** Browser Web Audio API (synthesized sleigh bells & chimes) & Web Speech API

---

## 🚀 Getting Started Locally

### 1. Clone the repository
```bash
git clone [https://github.com/Magesh-cyber/Christmas-gift.git](https://github.com/Magesh-cyber/Christmas-gift.git)
cd Christmas-gift