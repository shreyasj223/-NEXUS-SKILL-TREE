# 🌌 Nexus Skill Tree — RPG Skill Tracker

**Nexus Skill Tree** is a premium, interactive RPG-style skill development tracker that transforms traditional learning pathways into a visual progression tree (similar to RPG gaming talent trees). It gamifies self-directed learning and forces a reflection-based **Proof of Work** verification system to prevent mindless task-checking.

🚀 **[Live Demo App](https://nexus-skill-tree-88btmat61-shreyas-j-s-projects1.vercel.app/)** | 📊 **[Interactive Slide Deck Presentation](https://nexus-skill-tree-88btmat61-shreyas-j-s-projects1.vercel.app/slides.html)**

---

## 🎮 Key Features

### 1. Interactive SVG Skill Tree
* **Dynamic Node Visuals**: Nodes change color and state depending on status (Locked, Unlockable, Unlocked, Active Selection).
* **Zoom & Pan controls**: Built-in mouse drag and scroll wheel zoom scaling that operates directly on the SVG transformation matrix (works on touch screens too).
* **Flowing Connections**: Neon gradient SVG cubic-Bezier paths with dash-offset keyframe animations showing flowing energy from unlocked parent nodes to child nodes.

### 2. Proof of Work Verification Gate
* **Evidence Submission**: Clicking Upgrade blocks progression until a Proof Link (e.g. GitHub repos, design portfolios, or practice documents) is provided.
* **Reflective Log**: Captures text descriptions of what was learned and what obstacles were encountered during this training phase.
* **Focus Rating**: Prompts users to rate the quality of their training session concentration (1-5 stars).

### 3. Chronicle Ledger Timeline
* **Historical Journal**: A scrolling diary showing all verified upgrades.
* **Milestone Logs**: Individual ledger cards display dates, levels, reflection notes, focus ratings, and clickable proof links.

### 4. Procedural Synth Audio Engine
* **Zero Bandwidth**: Sounds are procedurally synthesized on the fly using the browser's built-in Web Audio API.
* **Synth Chimes**: Play short clicks on select, double-beep arpeggios on task checks, C-major sweeps on unlocks, and sub-bass resonant fanfares on level ups.

---

## ⚡ Technology Stack & Architecture

* **Core Structure**: Pure semantic HTML5 markup.
* **Visual Styling**: Translucent Glassmorphism cards (`backdrop-filter`) and tailorable HSL variables written in custom CSS3.
* **Application Core**: Standalone, modular ES6 vanilla JavaScript (`app.js`).
* **Offline Caching**: Automatically saves progress data, level states, and chronicle timelines inside `localStorage`.
* **Zero CORS Overhead**: Structured to completely bypass local security constraints of the `file://` protocol, meaning it operates 100% offline without needing a local node server.

---

## 🚀 How to Run the Project

No dependencies, package installation, compilation, or local development server configurations are required.

1. **Start Tracking**: Double-click or open [`index.html`](index.html) in any modern web browser to open the main skill tree.
2. **Present the Project**: Open [`slides.html`](slides.html) in your browser and press `F11` for a full-screen, interactive 10-slide presentation deck of the project's design and code architecture.

---

## 📁 Repository Structure

```
├── index.html       # Main application dashboard layout & modal structures
├── styles.css       # Deep-space glassmorphism visual rules & animations
├── app.js           # Combined core logic, presets, AudioContext synth, and SVG renderer
├── slides.html      # Interactive 10-slide HTML presentation deck
└── README.md        # Project overview and installation guidelines
```
