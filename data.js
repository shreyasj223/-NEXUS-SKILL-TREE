export const SKILL_PRESETS = {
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
