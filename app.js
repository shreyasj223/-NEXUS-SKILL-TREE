// ==========================================================================
// 1. Preset Skill Tree Data
// ==========================================================================
const SKILL_PRESETS = {
  "software-engineer": {
    name: "Code Arcanist (Software Developer)",
    themeColor: "var(--color-primary)",
    icon: "💻",
    skills: {
      "fundamentals": {
        id: "fundamentals",
        name: "Programming Arcana",
        description: "Master the base elements of logic: variables, conditionals, loops, and data structures.",
        tier: 1,
        x: 150,
        y: 400,
        prerequisites: [],
        maxLevel: 3,
        xpPerLevel: 150,
        tasks: [
          "Learn variables, operations, and control flow in a language",
          "Solve 10 beginner coding challenges (e.g. on Codewars/LeetCode)",
          "Understand arrays, lists, maps, and memory layouts"
        ],
        resources: [
          { name: "MDN Web Docs - JS Basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/JavaScript_basics" },
          { name: "Exercism.org - Language Tracks", url: "https://exercism.org/" }
        ]
      },
      "frontend": {
        id: "frontend",
        name: "Lightweaver (Frontend Web)",
        description: "Control the user interface. Conjure HTML structures, weave CSS designs, and paint dynamic interactions.",
        tier: 2,
        x: 380,
        y: 220,
        prerequisites: ["fundamentals"],
        maxLevel: 5,
        xpPerLevel: 200,
        tasks: [
          "Build a responsive semantic HTML landing page from scratch",
          "Master CSS Flexbox, Grid, and Custom CSS Variables",
          "Implement interactive DOM manipulation with Vanilla JavaScript"
        ],
        resources: [
          { name: "CSS Tricks - Flexbox/Grid Guide", url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/" },
          { name: "Frontend Mentor - Frontend Challenges", url: "https://www.frontendmentor.io/" }
        ]
      },
      "backend": {
        id: "backend",
        name: "Shadowforge (Backend & API)",
        description: "Harness the power of server logic, data storage, database design, and REST APIs.",
        tier: 2,
        x: 380,
        y: 580,
        prerequisites: ["fundamentals"],
        maxLevel: 5,
        xpPerLevel: 200,
        tasks: [
          "Create a local Node.js or Python backend server",
          "Build a RESTful API with endpoints for CRUD operations",
          "Integrate database storage (SQLite, PostgreSQL, or MongoDB)"
        ],
        resources: [
          { name: "Node.js Guide", url: "https://nodejs.org/" },
          { name: "Postman - API Testing Course", url: "https://academy.postman.com/" }
        ]
      },
      "react-framework": {
        id: "react-framework",
        name: "Chrono-React (React & UI Frameworks)",
        description: "Build robust, scalable reactive user interfaces with state management and virtual DOM wizardry.",
        tier: 3,
        x: 620,
        y: 120,
        prerequisites: ["frontend"],
        maxLevel: 5,
        xpPerLevel: 250,
        tasks: [
          "Learn React hooks: useState, useEffect, and useRef",
          "Create a multi-page React application using routing",
          "Implement global state management (Zustand, Redux, or Context)"
        ],
        resources: [
          { name: "React Official Docs", url: "https://react.dev/" },
          { name: "Zustand Documentation", url: "https://zustand-demo.pmnd.rs/" }
        ]
      },
      "styling-systems": {
        id: "styling-systems",
        name: "Spectral Styling (Advanced CSS & Design)",
        description: "Unleash animations, responsive scaling, preprocessors, and advanced layouts for visual mastery.",
        tier: 3,
        x: 620,
        y: 320,
        prerequisites: ["frontend"],
        maxLevel: 3,
        xpPerLevel: 220,
        tasks: [
          "Create complex keyframe-based animations and hover transitions",
          "Build a fully customized component library style system",
          "Implement dark-mode/light-mode toggles via HSL color manipulation"
        ],
        resources: [
          { name: "Kevin Powell CSS YouTube Channel", url: "https://www.youtube.com/@KevinPowell" }
        ]
      },
      "databases-sql": {
        id: "databases-sql",
        name: "Runic Data (Databases & SQL)",
        description: "Dive deep into relational queries, indexes, schemas, and relational theory.",
        tier: 3,
        x: 620,
        y: 480,
        prerequisites: ["backend"],
        maxLevel: 4,
        xpPerLevel: 220,
        tasks: [
          "Write complex SQL queries (JOINs, GROUP BY, subqueries)",
          "Design a multi-table database schema with foreign keys",
          "Perform index optimization and query execution plan analysis"
        ],
        resources: [
          { name: "SQLBolt - Interactive SQL", url: "https://sqlbolt.com/" }
        ]
      },
      "security-auth": {
        id: "security-auth",
        name: "Aegis Shield (Web Security & Auth)",
        description: "Fortify servers with authentication, JSON Web Tokens (JWT), session cookies, and cryptography.",
        tier: 3,
        x: 620,
        y: 680,
        prerequisites: ["backend"],
        maxLevel: 3,
        xpPerLevel: 250,
        tasks: [
          "Implement salt-hashing passwords using bcrypt",
          "Secure API endpoints using JWT authentication headers",
          "Configure CORS policies and HTTPS redirect protocols"
        ],
        resources: [
          { name: "OWASP Top Ten Security Guide", url: "https://owasp.org/www-project-top-ten/" }
        ]
      },
      "devops-cloud": {
        id: "devops-cloud",
        name: "Skyforge (DevOps & Cloud)",
        description: "Cast code into the digital clouds. Configure serverless functions, Docker containers, and CI/CD pipelines.",
        tier: 4,
        x: 880,
        y: 220,
        prerequisites: ["react-framework", "databases-sql"],
        maxLevel: 5,
        xpPerLevel: 300,
        tasks: [
          "Deploy a full-stack application to Vercel/Netlify/Render",
          "Dockerize an application with a multi-stage Dockerfile",
          "Configure a GitHub Action to automatically run linting and tests"
        ],
        resources: [
          { name: "Docker - Getting Started", url: "https://docs.docker.com/get-started/" },
          { name: "GitHub Actions Guide", url: "https://docs.github.com/en/actions" }
        ]
      },
      "system-design": {
        id: "system-design",
        name: "Architectus (System Design & Scale)",
        description: "Scale applications to millions of users. Master load balancers, caching, microservices, and message queues.",
        tier: 4,
        x: 880,
        y: 580,
        prerequisites: ["databases-sql", "security-auth"],
        maxLevel: 4,
        xpPerLevel: 350,
        tasks: [
          "Implement Redis caching in a backend application API",
          "Design a system architecture diagram for an Uber or Twitter clone",
          "Learn horizontal vs vertical scaling, load balancers, and DNS routing"
        ],
        resources: [
          { name: "ByteByteGo - System Design", url: "https://bytebytego.com/" }
        ]
      },
      "grandmaster": {
        id: "grandmaster",
        name: "Grandmaster Archmage (Full-Stack Legend)",
        description: "Synthesize all aspects of development to architect, deploy, and maintain large-scale web ecosystems.",
        tier: 5,
        x: 1120,
        y: 400,
        prerequisites: ["devops-cloud", "system-design"],
        maxLevel: 1,
        xpPerLevel: 1000,
        tasks: [
          "Build and deploy a complex full-stack project with real-time data sync, secure auth, and cloud hosting",
          "Conduct a thorough performance audit and security penetration test on your app",
          "Contribute a significant pull request or feature to an open-source project"
        ],
        resources: [
          { name: "Open Source Guides", url: "https://opensource.guide/" }
        ]
      }
    }
  },

  "digital-artist": {
    name: "Aura Weaver (Digital Artist)",
    themeColor: "var(--color-secondary)",
    icon: "🎨",
    skills: {
      "art-foundations": {
        id: "art-foundations",
        name: "Form Weaver (Art Fundamentals)",
        description: "Master perspective, light, shadow, value, and basic anatomy rules.",
        tier: 1,
        x: 150,
        y: 400,
        prerequisites: [],
        maxLevel: 3,
        xpPerLevel: 150,
        tasks: [
          "Complete 50 sketches of everyday household objects in perspective",
          "Create a value scale of 9 blocks from absolute white to absolute black",
          "Sketch anatomical skeletal models from at least three angles"
        ],
        resources: [
          { name: "Drawabox - Drawing Lessons", url: "https://drawabox.com/" },
          { name: "Ctrl+Paint - Free Art School", url: "https://www.ctrlpaint.com/" }
        ]
      },
      "digital-tools": {
        id: "digital-tools",
        name: "Canvas Matrix (Digital Tools)",
        description: "Configure your stylus, tablet, layers, custom brushes, blending modes, and digital software.",
        tier: 2,
        x: 380,
        y: 220,
        prerequisites: ["art-foundations"],
        maxLevel: 3,
        xpPerLevel: 180,
        tasks: [
          "Customize brush curves, shortcuts, and canvas properties in Photoshop/Krita/Procreate",
          "Create a digital artwork utilizing clipping masks and lock transparency features",
          "Experiment with at least 5 layer blending modes (e.g. Multiply, Overlay, Color Dodge)"
        ],
        resources: [
          { name: "Krita Free Tutorials", url: "https://docs.krita.org/" }
        ]
      },
      "color-theory": {
        id: "color-theory",
        name: "Chromatic Flare (Color & Light)",
        description: "Command color palettes, color harmonies, lighting schemes, and atmospheric color shifts.",
        tier: 2,
        x: 380,
        y: 580,
        prerequisites: ["art-foundations"],
        maxLevel: 4,
        xpPerLevel: 200,
        tasks: [
          "Create painting studies reflecting warm vs. cool ambient lighting settings",
          "Design three distinct color keys for a single landscape illustration",
          "Complete a color study of a master painter's artwork"
        ],
        resources: [
          { name: "Marco Bucci - YouTube Color Lessons", url: "https://www.youtube.com/@marcobucci" }
        ]
      },
      "character-design": {
        id: "character-design",
        name: "Avatar Conjuring (Character Design)",
        description: "Express gesture, costume, expressions, and model sheets to bring characters to life.",
        tier: 3,
        x: 620,
        y: 150,
        prerequisites: ["digital-tools"],
        maxLevel: 5,
        xpPerLevel: 250,
        tasks: [
          "Complete a turnaround character model sheet (Front, Side, Back profiles)",
          "Draw 20 expressive facial gestures showcasing dynamic emotions",
          "Design a character's clothing and gear based on historical and fantasy themes"
        ],
        resources: [
          { name: "Proko - Gesture Drawing", url: "https://www.proko.com/course/figure-drawing-fundamentals/" }
        ]
      },
      "environments": {
        id: "environments",
        name: "Ethereal Landscapes (Environment Art)",
        description: "Create atmospheric perspective, nature elements, architecture, and epic cinematic vistas.",
        tier: 3,
        x: 620,
        y: 380,
        prerequisites: ["digital-tools", "color-theory"],
        maxLevel: 5,
        xpPerLevel: 250,
        tasks: [
          "Paint an environment study with clear foreground, midground, and background separation",
          "Build a architectural structure utilizing 3-point perspective lines",
          "Paint natural organic elements: foliage, running water, and rock textures"
        ],
        resources: [
          { name: "FlippedNormals Art Guides", url: "https://flippednormals.com/" }
        ]
      },
      "graphic-design": {
        id: "graphic-design",
        name: "Glyph Weaver (Composition & Graphic Design)",
        description: "Incorporate typography, logo design, UI layouts, and poster composition rules.",
        tier: 3,
        x: 620,
        y: 650,
        prerequisites: ["color-theory"],
        maxLevel: 4,
        xpPerLevel: 220,
        tasks: [
          "Design a custom vector logo using pen and curve tools",
          "Create a movie poster layout using balanced visual hierarchies",
          "Layout a functional game user interface showing inventory screens"
        ],
        resources: [
          { name: "Behance - Portfolio Design", url: "https://www.behance.net/" }
        ]
      },
      "illustration-portfolio": {
        id: "illustration-portfolio",
        name: "Master Gallery (Illustration Portfolio)",
        description: "Synthesize characters, lighting, backgrounds, and composition into a premium professional gallery.",
        tier: 4,
        x: 880,
        y: 400,
        prerequisites: ["character-design", "environments", "graphic-design"],
        maxLevel: 1,
        xpPerLevel: 800,
        tasks: [
          "Complete a fully rendered keyframe masterpiece illustration with characters and environments",
          "Curate and export a professional digital art portfolio of your 5 best works",
          "Publish a step-by-step breakdown of your painting workflow process on social platforms"
        ],
        resources: [
          { name: "ArtStation - Portfolio Hosting", url: "https://www.artstation.com/" }
        ]
      }
    }
  }
};

// ==========================================================================
// 2. Synthesized Sound System (Web Audio API)
// ==========================================================================
let audioCtx = null;
let isAudioMuted = false;

function getAudioContext() {
  if (isAudioMuted) return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

const audioSystem = {
  toggleMute() {
    isAudioMuted = !isAudioMuted;
    if (isAudioMuted && audioCtx) {
      audioCtx.close();
      audioCtx = null;
    }
    return isAudioMuted;
  },

  playClick() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  },

  playTaskComplete() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    
    const playBeep = (freq, start, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      
      gain.gain.setValueAtTime(0.05, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration - 0.01);
      
      osc.start(start);
      osc.stop(start + duration);
    };

    playBeep(880, t, 0.08);
    playBeep(1320, t + 0.08, 0.12);
  },

  playUnlock() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Ascending C major chord)
    
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const delay = index * 0.1;
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t + delay);
      
      gain.gain.setValueAtTime(0, t + delay);
      gain.gain.linearRampToValueAtTime(0.06, t + delay + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.3);
      
      osc.start(t + delay);
      osc.stop(t + delay + 0.35);
    });
  },

  playLevelUp() {
    const ctx = getAudioContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sawtooth';
    subOsc.frequency.setValueAtTime(130.81, t); // C3
    subOsc.frequency.exponentialRampToValueAtTime(261.63, t + 0.8); // C4
    subGain.gain.setValueAtTime(0.08, t);
    subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
    
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(t);
    subOsc.stop(t + 0.85);

    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98, 2093.00];
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const delay = index * 0.07;
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t + delay);
      
      gain.gain.setValueAtTime(0, t + delay);
      gain.gain.linearRampToValueAtTime(0.06, t + delay + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + delay + 0.4);
      
      osc.start(t + delay);
      osc.stop(t + delay + 0.45);
    });

    const bellOsc = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bellOsc.type = 'sine';
    bellOsc.frequency.setValueAtTime(2093.00, t + 0.7); // C7
    bellGain.gain.setValueAtTime(0, t + 0.7);
    bellGain.gain.linearRampToValueAtTime(0.12, t + 0.7 + 0.05);
    bellGain.gain.exponentialRampToValueAtTime(0.001, t + 0.7 + 1.2);
    
    bellOsc.connect(bellGain);
    bellGain.connect(ctx.destination);
    bellOsc.start(t + 0.7);
    bellOsc.stop(t + 1.95);
  }
};

// ==========================================================================
// 3. SVG Skill Tree Rendering Engine
// ==========================================================================
class SkillTreeRenderer {
  constructor(svgElementId, onSelectNode) {
    this.svg = document.getElementById(svgElementId);
    this.viewport = this.svg.querySelector('.viewport');
    this.connectionsGroup = this.svg.querySelector('.connections-group');
    this.nodesGroup = this.svg.querySelector('.nodes-group');
    this.onSelectNode = onSelectNode;

    this.panX = 0;
    this.panY = 0;
    this.zoom = 1.0;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;

    this.skillsData = null;
    this.unlockedSkills = new Set();
    this.selectedNodeId = null;

    this.initEvents();
  }

  setData(skillsData, unlockedSkills, selectedNodeId) {
    this.skillsData = skillsData;
    this.unlockedSkills = unlockedSkills;
    this.selectedNodeId = selectedNodeId;
    this.render();
  }

  setSelectedNode(nodeId) {
    this.selectedNodeId = nodeId;
    this.updateActiveStates();
  }

  initEvents() {
    // Zoom with scroll wheel
    this.svg.addEventListener('wheel', (e) => {
      e.preventDefault();
      const zoomFactor = 1.1;
      const rect = this.svg.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const prevX = (mouseX - this.panX) / this.zoom;
      const prevY = (mouseY - this.panY) / this.zoom;

      if (e.deltaY < 0) {
        this.zoom = Math.min(2.0, this.zoom * zoomFactor);
      } else {
        this.zoom = Math.max(0.4, this.zoom / zoomFactor);
      }

      this.panX = mouseX - prevX * this.zoom;
      this.panY = mouseY - prevY * this.zoom;

      this.applyTransform();
    }, { passive: false });

    // Drag to Pan
    this.svg.addEventListener('mousedown', (e) => {
      if (e.target.closest('.node-element')) return;
      this.isDragging = true;
      this.svg.style.cursor = 'grabbing';
      this.startX = e.clientX - this.panX;
      this.startY = e.clientY - this.panY;
    });

    window.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;
      this.panX = e.clientX - this.startX;
      this.panY = e.clientY - this.startY;
      this.applyTransform();
    });

    window.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.svg.style.cursor = 'grab';
      }
    });

    // Touch support for mobile
    let touchStartDist = 0;
    this.svg.addEventListener('touchstart', (e) => {
      if (e.target.closest('.node-element')) return;
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.startX = e.touches[0].clientX - this.panX;
        this.startY = e.touches[0].clientY - this.panY;
      } else if (e.touches.length === 2) {
        this.isDragging = false;
        touchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    });

    this.svg.addEventListener('touchmove', (e) => {
      if (this.isDragging && e.touches.length === 1) {
        this.panX = e.touches[0].clientX - this.startX;
        this.panY = e.touches[0].clientY - this.startY;
        this.applyTransform();
      } else if (e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = dist / touchStartDist;
        touchStartDist = dist;
        this.zoom = Math.max(0.4, Math.min(2.0, this.zoom * factor));
        this.applyTransform();
      }
    });

    this.svg.addEventListener('touchend', () => {
      this.isDragging = false;
    });
  }

  applyTransform() {
    this.viewport.setAttribute('transform', `translate(${this.panX}, ${this.panY}) scale(${this.zoom})`);
  }

  centerOnTree() {
    if (!this.skillsData) return;
    const rect = this.svg.getBoundingClientRect();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    
    Object.values(this.skillsData).forEach(node => {
      if (node.x < minX) minX = node.x;
      if (node.x > maxX) maxX = node.x;
      if (node.y < minY) minY = node.y;
      if (node.y > maxY) maxY = node.y;
    });

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;

    this.zoom = Math.min(
      rect.width / (maxX - minX + 300),
      rect.height / (maxY - minY + 300),
      1.0
    );
    this.panX = rect.width / 2 - midX * this.zoom;
    this.panY = rect.height / 2 - midY * this.zoom;
    this.applyTransform();
  }

  render() {
    if (!this.skillsData) return;

    this.connectionsGroup.innerHTML = '';
    this.nodesGroup.innerHTML = '';

    // Step 1: Draw connections (curves)
    Object.values(this.skillsData).forEach(skill => {
      skill.prerequisites.forEach(prereqId => {
        const parent = this.skillsData[prereqId];
        if (!parent) return;

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const x1 = parent.x;
        const y1 = parent.y;
        const x2 = skill.x;
        const y2 = skill.y;

        const controlOffset = (x2 - x1) / 2;
        const d = `M ${x1} ${y1} C ${x1 + controlOffset} ${y1}, ${x2 - controlOffset} ${y2}, ${x2} ${y2}`;
        
        path.setAttribute('d', d);
        path.setAttribute('class', 'connection-line');
        path.dataset.parent = prereqId;
        path.dataset.child = skill.id;

        this.connectionsGroup.appendChild(path);
      });
    });

    // Step 2: Draw node elements
    Object.values(this.skillsData).forEach(skill => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'node-element');
      g.setAttribute('transform', `translate(${skill.x}, ${skill.y})`);
      g.dataset.id = skill.id;

      const outerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      outerRing.setAttribute('r', '32');
      outerRing.setAttribute('class', 'node-glow-ring');
      g.appendChild(outerRing);

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('r', '28');
      circle.setAttribute('class', 'node-circle');
      g.appendChild(circle);

      const innerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      innerRing.setAttribute('r', '22');
      innerRing.setAttribute('class', 'node-inner-ring');
      g.appendChild(innerRing);

      const badge = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      badge.setAttribute('class', 'node-level-badge');
      badge.setAttribute('transform', 'translate(22, -22)');
      
      const badgeCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      badgeCircle.setAttribute('r', '10');
      
      const badgeText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      badgeText.setAttribute('text-anchor', 'middle');
      badgeText.setAttribute('dy', '3.5');
      badgeText.setAttribute('class', 'badge-text');

      badge.appendChild(badgeCircle);
      badge.appendChild(badgeText);
      g.appendChild(badge);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('text-anchor', 'middle');
      text.setAttribute('dy', '6');
      text.setAttribute('class', 'node-icon');
      
      const name = skill.name;
      const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
      text.textContent = initials;
      g.appendChild(text);

      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('y', '50');
      label.setAttribute('class', 'node-label');
      label.textContent = skill.name;
      g.appendChild(label);

      g.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onSelectNode(skill.id);
      });

      this.nodesGroup.appendChild(g);
    });

    this.updateActiveStates();
  }

  updateActiveStates() {
    if (!this.skillsData) return;

    const nodeElements = this.nodesGroup.querySelectorAll('.node-element');
    nodeElements.forEach(el => {
      const skillId = el.dataset.id;
      const skill = this.skillsData[skillId];
      if (!skill) return;

      const isUnlocked = this.unlockedSkills.has(skillId);
      const isPrereqsMet = skill.prerequisites.every(pId => this.unlockedSkills.has(pId));
      
      const currentLevel = skill.level || 0;
      const badgeText = el.querySelector('.badge-text');
      const badge = el.querySelector('.node-level-badge');
      
      badgeText.textContent = currentLevel;
      if (currentLevel > 0) {
        badge.classList.add('active');
      } else {
        badge.classList.remove('active');
      }

      el.classList.remove('locked', 'unlockable', 'unlocked', 'selected');

      if (isUnlocked) {
        el.classList.add('unlocked');
      } else if (isPrereqsMet) {
        el.classList.add('unlockable');
      } else {
        el.classList.add('locked');
      }

      if (skillId === this.selectedNodeId) {
        el.classList.add('selected');
      }
    });

    const lineElements = this.connectionsGroup.querySelectorAll('.connection-line');
    lineElements.forEach(line => {
      const parentId = line.dataset.parent;
      const childId = line.dataset.child;

      const isParentUnlocked = this.unlockedSkills.has(parentId);
      const isChildUnlocked = this.unlockedSkills.has(childId);

      line.classList.remove('active', 'part-active', 'locked');

      if (isChildUnlocked) {
        line.classList.add('active');
      } else if (isParentUnlocked) {
        line.classList.add('part-active');
      } else {
        line.classList.add('locked');
      }
    });
  }
}

// ==========================================================================
// 4. Main Application Core & State Management
// ==========================================================================
const STORAGE_PREFIX = 'nexus_skill_tree_';
const KEYS = {
  PRESET: STORAGE_PREFIX + 'active_preset',
  CHAR_XP: STORAGE_PREFIX + 'char_xp',
  CHAR_LEVEL: STORAGE_PREFIX + 'char_level',
  CHAR_NAME: STORAGE_PREFIX + 'char_name',
  CHAR_AVATAR: STORAGE_PREFIX + 'char_avatar',
  SKILLS_PROGRESS: STORAGE_PREFIX + 'skills_progress',
  MUTED: STORAGE_PREFIX + 'muted',
  LEDGER: STORAGE_PREFIX + 'ledger_logs'
};

let state = {
  activePresetId: 'software-engineer',
  charXP: 0,
  charLevel: 1,
  charName: 'Acolyte Developer',
  charAvatar: '🧙',
  skillsProgress: {},
  ledgerLogs: [],
  selectedSkillId: null
};

let renderer = null;

function getXpNeededForLevel(level) {
  if (level === 1) return 150;
  return Math.floor(150 * Math.pow(1.6, level - 1) / 10) * 10;
}

function getCharacterTitle(level, presetId) {
  const isDev = presetId === 'software-engineer';
  if (level === 1) return isDev ? 'Script Novice' : 'Sketch Novice';
  if (level === 2) return isDev ? 'Code Apprentice' : 'Color Apprentice';
  if (level === 3) return isDev ? 'Syntax Journeyman' : 'Composition Journeyman';
  if (level === 4) return isDev ? 'Tech Adept' : 'Canvas Adept';
  if (level === 5) return isDev ? 'Code Arcanist' : 'Aura Weaver';
  if (level === 6) return isDev ? 'Systems Archmage' : 'Brush Archmage';
  return isDev ? 'Legendary Grandmaster' : 'Legendary Creator';
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initUI();
  initRenderer();
  updateHeaderUI();
  updateSidebar();
  renderChronicleLedger();
});

function loadState() {
  state.activePresetId = localStorage.getItem(KEYS.PRESET) || 'software-engineer';
  state.charXP = parseInt(localStorage.getItem(KEYS.CHAR_XP)) || 0;
  state.charLevel = parseInt(localStorage.getItem(KEYS.CHAR_LEVEL)) || 1;
  state.charAvatar = localStorage.getItem(KEYS.CHAR_AVATAR) || '🧙';

  const defaultName = state.activePresetId === 'software-engineer' ? 'Acolyte Developer' : 'Apprentice Artist';
  state.charName = localStorage.getItem(KEYS.CHAR_NAME) || defaultName;

  const isMuted = localStorage.getItem(KEYS.MUTED) === 'true';
  if (isMuted) {
    audioSystem.toggleMute();
    document.getElementById('mute-btn').querySelector('.icon-icon').textContent = '🔇';
  }

  try {
    const rawProgress = localStorage.getItem(KEYS.SKILLS_PROGRESS);
    state.skillsProgress = rawProgress ? JSON.parse(rawProgress) : {};
  } catch (e) {
    console.error("Failed to parse skills progress", e);
    state.skillsProgress = {};
  }

  try {
    const rawLedger = localStorage.getItem(KEYS.LEDGER);
    state.ledgerLogs = rawLedger ? JSON.parse(rawLedger) : [];
  } catch (e) {
    console.error("Failed to parse ledger logs", e);
    state.ledgerLogs = [];
  }

  Object.keys(SKILL_PRESETS).forEach(presetId => {
    if (!state.skillsProgress[presetId]) {
      state.skillsProgress[presetId] = {};
    }
    const presetSkills = SKILL_PRESETS[presetId].skills;
    Object.keys(presetSkills).forEach(skillId => {
      if (!state.skillsProgress[presetId][skillId]) {
        state.skillsProgress[presetId][skillId] = {
          level: 0,
          tasksChecked: new Array(presetSkills[skillId].tasks.length).fill(false)
        };
      }
    });
  });
}

function saveState() {
  localStorage.setItem(KEYS.PRESET, state.activePresetId);
  localStorage.setItem(KEYS.CHAR_XP, state.charXP.toString());
  localStorage.setItem(KEYS.CHAR_LEVEL, state.charLevel.toString());
  localStorage.setItem(KEYS.CHAR_NAME, state.charName);
  localStorage.setItem(KEYS.CHAR_AVATAR, state.charAvatar);
  localStorage.setItem(KEYS.SKILLS_PROGRESS, JSON.stringify(state.skillsProgress));
  localStorage.setItem(KEYS.LEDGER, JSON.stringify(state.ledgerLogs));
}

function initRenderer() {
  renderer = new SkillTreeRenderer('skill-tree-svg', (skillId) => {
    audioSystem.playClick();
    state.selectedSkillId = skillId;
    renderer.setSelectedNode(skillId);
    updateSidebar();
  });

  const preset = SKILL_PRESETS[state.activePresetId];
  document.documentElement.style.setProperty('--theme-color', preset.themeColor);
  
  const processedSkills = getProcessedSkillsData();
  const unlockedSet = new Set(
    Object.keys(processedSkills).filter(id => processedSkills[id].level > 0)
  );

  renderer.setData(processedSkills, unlockedSet, state.selectedSkillId);
  setTimeout(() => renderer.centerOnTree(), 100);
}

function getProcessedSkillsData() {
  const preset = SKILL_PRESETS[state.activePresetId];
  const skillsData = JSON.parse(JSON.stringify(preset.skills));
  const progress = state.skillsProgress[state.activePresetId];

  Object.keys(skillsData).forEach(skillId => {
    skillsData[skillId].level = progress[skillId]?.level || 0;
    skillsData[skillId].tasksChecked = progress[skillId]?.tasksChecked || [];
  });

  return skillsData;
}

function initUI() {
  const select = document.getElementById('preset-select');
  select.innerHTML = '';
  Object.keys(SKILL_PRESETS).forEach(id => {
    const option = document.createElement('option');
    option.value = id;
    option.textContent = SKILL_PRESETS[id].name;
    if (id === state.activePresetId) option.selected = true;
    select.appendChild(option);
  });

  select.addEventListener('change', (e) => {
    audioSystem.playClick();
    state.activePresetId = e.target.value;
    state.selectedSkillId = null;
    
    const defaultDevNames = ['Acolyte Developer', 'Apprentice Artist'];
    if (defaultDevNames.includes(state.charName)) {
      state.charName = state.activePresetId === 'software-engineer' ? 'Acolyte Developer' : 'Apprentice Artist';
    }

    saveState();
    updateHeaderUI();
    initRenderer();
    updateSidebar();
    renderChronicleLedger();
  });

  const muteBtn = document.getElementById('mute-btn');
  muteBtn.addEventListener('click', () => {
    const isMuted = audioSystem.toggleMute();
    muteBtn.querySelector('.icon-icon').textContent = isMuted ? '🔇' : '🔊';
    localStorage.setItem(KEYS.MUTED, isMuted.toString());
  });

  document.getElementById('recenter-btn').addEventListener('click', () => {
    audioSystem.playClick();
    if (renderer) renderer.centerOnTree();
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm("Are you sure you want to reset all progress? This action is permanent!")) {
      audioSystem.playClick();
      localStorage.clear();
      state.charXP = 0;
      state.charLevel = 1;
      state.selectedSkillId = null;
      loadState();
      updateHeaderUI();
      initRenderer();
      updateSidebar();
      renderChronicleLedger();
    }
  });

  const editProfileBtn = document.getElementById('edit-profile-btn');
  const profileModal = document.getElementById('profile-modal');
  const profileNameInput = document.getElementById('profile-name-input');
  const avatarButtons = document.querySelectorAll('.avatar-select-btn');

  editProfileBtn.addEventListener('click', () => {
    audioSystem.playClick();
    profileNameInput.value = state.charName;
    
    avatarButtons.forEach(btn => {
      if (btn.textContent === state.charAvatar) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    profileModal.classList.remove('hidden');
  });

  avatarButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      audioSystem.playClick();
      avatarButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });

  document.getElementById('profile-cancel-btn').addEventListener('click', () => {
    audioSystem.playClick();
    profileModal.classList.add('hidden');
  });

  document.getElementById('profile-save-btn').addEventListener('click', () => {
    audioSystem.playClick();
    const newName = profileNameInput.value.trim();
    if (newName) state.charName = newName;

    const selectedAvatarBtn = document.querySelector('.avatar-select-btn.selected');
    if (selectedAvatarBtn) state.charAvatar = selectedAvatarBtn.textContent;

    saveState();
    updateHeaderUI();
    profileModal.classList.add('hidden');
  });

  document.getElementById('modal-close-btn').addEventListener('click', () => {
    audioSystem.playClick();
    document.getElementById('level-up-modal').classList.add('hidden');
  });

  document.getElementById('upgrade-btn').addEventListener('click', () => {
    openProofVerificationModal();
  });

  // Proof Modal setup
  const proofRating = document.getElementById('proof-rating-input');
  const ratingDesc = document.getElementById('slider-rating-desc');
  const ratingsMap = {
    1: '⭐ (1 - Distracted / Fatigued)',
    2: '⭐⭐ (2 - Interrupted Focus)',
    3: '⭐⭐⭐ (3 - Active Focus)',
    4: '⭐⭐⭐⭐ (4 - Deep Focus Flow)',
    5: '⭐⭐⭐⭐⭐ (5 - Unstoppable Peak Flow State!)'
  };
  
  proofRating.addEventListener('input', (e) => {
    ratingDesc.textContent = ratingsMap[e.target.value] || '⭐⭐⭐⭐';
  });

  document.getElementById('proof-cancel-btn').addEventListener('click', () => {
    audioSystem.playClick();
    document.getElementById('proof-modal').classList.add('hidden');
  });

  document.getElementById('proof-submit-btn').addEventListener('click', () => {
    const linkInput = document.getElementById('proof-link-input');
    const notesInput = document.getElementById('proof-notes-input');
    
    if (!linkInput.value.trim()) {
      alert("Please provide a link or description of your Proof of Work!");
      linkInput.focus();
      return;
    }
    if (!notesInput.value.trim()) {
      alert("Please write a reflection or notes about what you accomplished!");
      notesInput.focus();
      return;
    }

    submitSkillVerification(
      linkInput.value.trim(),
      notesInput.value.trim(),
      parseInt(proofRating.value)
    );
  });

  document.getElementById('skill-tree-svg').addEventListener('click', (e) => {
    if (e.target.id === 'skill-tree-svg') {
      state.selectedSkillId = null;
      if (renderer) renderer.setSelectedNode(null);
      updateSidebar();
    }
  });
}

function updateHeaderUI() {
  const currentPreset = SKILL_PRESETS[state.activePresetId];
  
  document.getElementById('current-tree-name').textContent = currentPreset.name;
  document.getElementById('current-tree-icon').textContent = currentPreset.icon;

  document.getElementById('user-avatar').textContent = state.charAvatar;
  document.getElementById('char-name-val').textContent = state.charName;
  document.getElementById('char-level-val').textContent = state.charLevel;

  const xpNeeded = getXpNeededForLevel(state.charLevel);
  document.getElementById('xp-current').textContent = state.charXP;
  document.getElementById('xp-target').textContent = xpNeeded;

  const xpPercent = Math.min(100, (state.charXP / xpNeeded) * 100);
  document.getElementById('xp-fill-bar').style.width = `${xpPercent}%`;
}

function updateSidebar() {
  const emptyState = document.getElementById('sidebar-empty');
  const contentState = document.getElementById('sidebar-content');

  if (!state.selectedSkillId) {
    emptyState.classList.remove('hidden');
    contentState.classList.add('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  contentState.classList.remove('hidden');

  const preset = SKILL_PRESETS[state.activePresetId];
  const skill = preset.skills[state.selectedSkillId];
  const progress = state.skillsProgress[state.activePresetId][state.selectedSkillId];

  if (!skill || !progress) return;

  document.getElementById('skill-name').textContent = skill.name;
  document.getElementById('skill-description').textContent = skill.description;
  document.getElementById('skill-tier-badge').textContent = `Tier ${skill.tier}`;
  document.getElementById('skill-xp-val').textContent = `+${skill.xpPerLevel} XP / Upgr`;

  const isUnlocked = progress.level > 0;
  const isPrereqsMet = skill.prerequisites.every(pId => {
    const parentProgress = state.skillsProgress[state.activePresetId][pId];
    return parentProgress && parentProgress.level > 0;
  });

  const tag = document.getElementById('skill-status-tag');
  tag.className = 'status-indicator';
  
  const prereqWarning = document.getElementById('prereq-warning');
  prereqWarning.classList.add('hidden');

  if (isUnlocked) {
    tag.textContent = 'UNLOCKED';
    tag.classList.add('unlocked');
  } else if (isPrereqsMet) {
    tag.textContent = 'UNLOCKABLE';
    tag.classList.add('unlockable');
  } else {
    tag.textContent = 'LOCKED';
    tag.classList.add('locked');

    prereqWarning.classList.remove('hidden');
    const missingNames = skill.prerequisites
      .filter(pId => {
        const parentProgress = state.skillsProgress[state.activePresetId][pId];
        return !parentProgress || parentProgress.level === 0;
      })
      .map(pId => preset.skills[pId].name);

    document.getElementById('prereq-list').textContent = missingNames.join(', ');
  }

  document.getElementById('skill-level-badge').textContent = `Lvl ${progress.level} / ${skill.maxLevel}`;
  const levelFillPercent = (progress.level / skill.maxLevel) * 100;
  document.getElementById('skill-level-fill').style.width = `${levelFillPercent}%`;

  const listContainer = document.getElementById('task-list');
  listContainer.innerHTML = '';

  skill.tasks.forEach((task, index) => {
    const isChecked = progress.tasksChecked[index] || false;
    const li = document.createElement('li');
    li.className = `task-item ${isChecked ? 'checked' : ''}`;

    if (!isUnlocked && !isPrereqsMet) {
      li.style.cursor = 'not-allowed';
      li.style.opacity = '0.6';
    } else {
      li.addEventListener('click', () => {
        toggleTaskState(index);
      });
    }

    li.innerHTML = `
      <div class="task-checkbox-container">
        <div class="task-checkbox-checked"></div>
      </div>
      <span class="task-label">${task}</span>
    `;

    listContainer.appendChild(li);
  });

  const btn = document.getElementById('upgrade-btn');
  const subtext = document.getElementById('upgrade-btn-subtext');

  const allTasksChecked = progress.tasksChecked.every(checked => checked);
  const isMaxLevel = progress.level >= skill.maxLevel;

  btn.removeAttribute('disabled');

  if (isMaxLevel) {
    btn.setAttribute('disabled', 'true');
    btn.querySelector('.btn-text').textContent = 'MAX LEVEL REACHED';
    subtext.textContent = 'You have mastered this skill path!';
  } else if (!isUnlocked && !isPrereqsMet) {
    btn.setAttribute('disabled', 'true');
    btn.querySelector('.btn-text').textContent = 'PATHWAY LOCKED';
    subtext.textContent = 'Complete prerequisite skills first';
  } else if (!allTasksChecked) {
    btn.setAttribute('disabled', 'true');
    btn.querySelector('.btn-text').textContent = isUnlocked ? 'UPGRADE PATHWAY' : 'UNLOCK PATHWAY';
    subtext.textContent = 'Complete all milestone tasks first';
  } else {
    btn.querySelector('.btn-text').textContent = isUnlocked ? 'UPGRADE PATHWAY' : 'UNLOCK PATHWAY';
    subtext.textContent = `Gain ${skill.xpPerLevel} XP on upgrade`;
  }

  const resourcesGrid = document.getElementById('resources-grid');
  resourcesGrid.innerHTML = '';

  if (skill.resources && skill.resources.length > 0) {
    skill.resources.forEach(res => {
      const card = document.createElement('a');
      card.href = res.url;
      card.target = '_blank';
      card.className = 'resource-card';
      card.innerHTML = `
        <span class="resource-name">${res.name}</span>
        <span class="resource-arrow">📖</span>
      `;
      resourcesGrid.appendChild(card);
    });
  } else {
    resourcesGrid.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-muted)">No resources catalogued.</p>`;
  }
}

function toggleTaskState(taskIndex) {
  const progress = state.skillsProgress[state.activePresetId][state.selectedSkillId];
  if (!progress) return;

  const prevState = progress.tasksChecked[taskIndex];
  progress.tasksChecked[taskIndex] = !prevState;

  const xpReward = 20;
  if (!prevState) {
    audioSystem.playTaskComplete();
    addCharacterXP(xpReward);
  } else {
    audioSystem.playClick();
    addCharacterXP(-xpReward);
  }

  saveState();
  updateHeaderUI();
  updateSidebar();
}

function openProofVerificationModal() {
  audioSystem.playClick();
  const preset = SKILL_PRESETS[state.activePresetId];
  const skill = preset.skills[state.selectedSkillId];
  const progress = state.skillsProgress[state.activePresetId][state.selectedSkillId];
  
  if (!skill || !progress) return;

  const allTasksChecked = progress.tasksChecked.every(checked => checked);
  const isMaxLevel = progress.level >= skill.maxLevel;
  const isPrereqsMet = skill.prerequisites.every(pId => {
    const parentProgress = state.skillsProgress[state.activePresetId][pId];
    return parentProgress && parentProgress.level > 0;
  });

  if (isMaxLevel || !allTasksChecked || (!isPrereqsMet && progress.level === 0)) return;

  document.getElementById('proof-modal-title').textContent = `Verify: ${skill.name}`;
  
  document.getElementById('proof-link-input').value = '';
  document.getElementById('proof-notes-input').value = '';
  document.getElementById('proof-rating-input').value = 4;
  document.getElementById('slider-rating-desc').textContent = '⭐⭐⭐⭐ (4 - Deep Focus Flow)';

  document.getElementById('proof-modal').classList.remove('hidden');
}

function submitSkillVerification(link, notes, rating) {
  const preset = SKILL_PRESETS[state.activePresetId];
  const skill = preset.skills[state.selectedSkillId];
  const progress = state.skillsProgress[state.activePresetId][state.selectedSkillId];

  if (!skill || !progress) return;

  audioSystem.playUnlock();
  progress.level += 1;

  if (progress.level < skill.maxLevel) {
    progress.tasksChecked = new Array(skill.tasks.length).fill(false);
  }

  const logEntry = {
    id: 'log_' + Date.now(),
    timestamp: Date.now(),
    presetId: state.activePresetId,
    skillId: state.selectedSkillId,
    skillName: skill.name,
    level: progress.level,
    proof: link,
    notes: notes,
    rating: rating
  };
  
  state.ledgerLogs.unshift(logEntry);

  addCharacterXP(skill.xpPerLevel);

  document.getElementById('proof-modal').classList.add('hidden');
  saveState();
  
  updateHeaderUI();
  
  const processedSkills = getProcessedSkillsData();
  const unlockedSet = new Set(
    Object.keys(processedSkills).filter(id => processedSkills[id].level > 0)
  );
  
  renderer.setData(processedSkills, unlockedSet, state.selectedSkillId);
  updateSidebar();
  renderChronicleLedger();
}

function renderChronicleLedger() {
  const listContainer = document.getElementById('ledger-timeline-list');
  if (!listContainer) return;
  
  listContainer.innerHTML = '';

  const activeLogs = state.ledgerLogs.filter(log => log.presetId === state.activePresetId);

  if (activeLogs.length === 0) {
    listContainer.innerHTML = `
      <div style="font-size: 0.8rem; color: var(--text-muted); text-align: center; margin-top: 1.5rem; line-height: 1.4;">
        No chronicles recorded yet. Complete milestones and unlock paths to write your chronicle!
      </div>
    `;
    return;
  }

  activeLogs.forEach(log => {
    const item = document.createElement('div');
    item.className = 'ledger-item';

    const dateStr = new Date(log.timestamp).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const stars = '⭐'.repeat(log.rating);
    const isUrl = log.proof.startsWith('http://') || log.proof.startsWith('https://');
    const proofHtml = isUrl 
      ? `<a href="${log.proof}" target="_blank" class="ledger-link">${log.proof}</a>` 
      : `<span style="font-size: 0.75rem; color: var(--text-muted); word-break: break-all;">Proof: ${log.proof}</span>`;

    item.innerHTML = `
      <div class="ledger-title-row">
        <span class="ledger-skill-name">${log.skillName} (Lvl ${log.level})</span>
        <span class="ledger-rating">${stars}</span>
      </div>
      <div class="ledger-meta">
        <span>${dateStr}</span>
      </div>
      <p class="ledger-notes">${log.notes}</p>
      ${proofHtml}
    `;

    listContainer.appendChild(item);
  });
}

function addCharacterXP(amount) {
  state.charXP += amount;
  if (state.charXP < 0) state.charXP = 0;

  let xpNeeded = getXpNeededForLevel(state.charLevel);

  let levelUpOccurred = false;
  while (state.charXP >= xpNeeded) {
    state.charXP -= xpNeeded;
    state.charLevel += 1;
    levelUpOccurred = true;
    xpNeeded = getXpNeededForLevel(state.charLevel);
  }

  if (levelUpOccurred) {
    triggerLevelUpModal();
  }
}

function triggerLevelUpModal() {
  audioSystem.playLevelUp();

  document.getElementById('modal-level-num').textContent = state.charLevel;
  document.getElementById('modal-title-name').textContent = getCharacterTitle(state.charLevel, state.activePresetId);

  const particlesContainer = document.getElementById('modal-particles');
  particlesContainer.innerHTML = '';

  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 200 + 50;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;
    const size = Math.random() * 8 + 4;
    const hue = Math.random() * 100 + 180;
    const duration = Math.random() * 1.5 + 1;
    const delay = Math.random() * 0.2;

    particle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background-color: hsl(${hue}, 90%, 60%);
      border-radius: 50%;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      opacity: 0.9;
      --tx: ${tx}px;
      --ty: ${ty}px;
      animation: explode-confetti ${duration}s cubic-bezier(0.1, 0.8, 0.3, 1) ${delay}s forwards;
    `;
    particlesContainer.appendChild(particle);
  }

  document.getElementById('level-up-modal').classList.remove('hidden');
}

// Inject confetti keyframe dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes explode-confetti {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(calc(-50% + var(--tx, 100px)), calc(-50% + var(--ty, 100px))) scale(0);
    opacity: 0;
  }
}
`;
document.head.appendChild(styleSheet);
