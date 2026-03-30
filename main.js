'use strict';

const PROJECTS = [
  {
    title: "AidLink 🚨",
    description: "Your offline lifeline in emergencies. AidLink delivers critical, step-by-step survival guidance for disasters, medical crises, and urgent situations — zero internet required. Built for reliability when every second counts.",
    image: "https://raw.githubusercontent.com/mohamedalisalim321/aidlink/refs/heads/main/assets/images/AidLink%20Icon.png",
    tech: ["Flutter", "Dart", "Text-to-Speech", "Provider", "Offline-First"],
    github: "https://github.com/mohamedalisalim321/aidlink",
    demo: "#",
    color: "#3b82f6",
    category: "Mobile · Emergency Tech",
    featured: true
  },
  {
    title: "Quto ✨",
    description: "Discover, save, and search inspirational quotes in a buttery-smooth Flutter experience. Featuring local persistence, smart search, and delightful micro-interactions — because motivation should be instantaneous.",
    image: "https://raw.githubusercontent.com/mohamedalisalim321/quto/refs/heads/main/assets/images/app_icon.png",
    tech: ["Flutter", "Dart", "Isar DB", "Provider", "ScreenUtil", "Local Notifications"],
    github: "https://github.com/mohamedalisalim321/quto",
    demo: "#",
    color: "#8b5cf6",
    category: "Mobile · Productivity"
  },
  {
    title: "Gesture-Controlled LED 🤚💡",
    description: "Control LED brightness with hand gestures in real-time! Powered by MediaPipe hand tracking, Python, and ESP32 PWM. Optimized for low-spec hardware with efficient serial communication — where computer vision meets embedded systems.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMmQSmHGMKsSCFJ--bpK4JLJklJSEqsuTI-w&s",
    tech: ["ESP32", "Arduino", "Python", "C++", "MediaPipe", "OpenCV", "PWM", "Serial Comm"],
    github: "https://github.com/mohamedalisalim321/led-brightness",
    demo: "#",
    color: "#ec4899",
    category: "IoT · Computer Vision",
    featured: true
  },
  {
    title: "The Check ✅",
    description: "Minimalist, lightning-fast task management that feels satisfying. Built with Flutter + Hive for instant offline sync, smooth animations, and dark mode. Check off tasks and ride that productivity dopamine wave. 🎯",
    image: "https://raw.githubusercontent.com/mohamedalisalim321/the-check/refs/heads/main/assets/images/TheCheck.png",
    tech: ["Flutter", "Dart", "Hive", "Provider", "Animated UI"],
    github: "https://github.com/mohamedalisalim321/the-check",
    demo: "#",
    color: "#42A5F5",
    category: "Mobile · Productivity"
  },
  {
    title: "Iqra - Quran Companion 📖",
    description: "A serene, accessible Flutter app for Quranic study. Features smooth navigation, audio playback, bookmarking, and personalized reading preferences — designed to enhance your spiritual journey with elegance and respect.",
    image: "https://www.shutterstock.com/image-photo/holy-al-quran-written-arabic-600nw-2145394919.jpg",
    tech: ["Flutter", "Dart", "Isar", "Just Audio", "HTTP", "Shared Preferences"],
    github: "https://github.com/mohamedalisalim321/iqra-mushaf",
    demo: "",
    color: "#66BB6A",
    category: "Mobile · Education"
  },
  {
    title: "Three-Body Problem 🌌",
    description: "Visualize chaotic celestial dynamics in real-time. This Godot-powered simulation demonstrates gravitational interactions between three bodies — a stunning exploration of physics, unpredictability, and orbital mechanics.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF8cilfGqQOaxzGyN3W4jne_r9n5pw89u6LegeWiaGhfErilGiIgbeK0E&s",
    tech: ["GDScript", "Godot Engine", "Physics Simulation", "Vector Math"],
    github: "https://github.com/mohamedalisalim321/three-body-problem",
    demo: "",
    color: "#FFA726",
    category: "Simulation · Physics"
  },
  {
    title: "Double Pendulum Chaos 🔄",
    description: "Experience sensitive dependence on initial conditions. This interactive Godot simulation renders the mesmerizing, unpredictable motion of a double pendulum — perfect for learning chaos theory through visual experimentation.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFipfoOIyDQRi3Th1Q-9fHSbLoc7lHxvlQ1A&s",
    tech: ["GDScript", "Godot Engine", "Physics Simulation", "Interactive Visualization"],
    github: "https://github.com/mohamedalisalim321/double_pendulum",
    demo: "",
    color: "#FF6B6B",
    category: "Simulation · Physics"
  },
  {
    title: "Egypt Renewable Energy 🌞💨",
    description: "Showcasing Egypt's clean energy future. A responsive, interactive platform featuring solar, wind, and hydrogen projects with live data visualization, geographic mapping, and seamless mobile experience.",
    image: "https://raw.githubusercontent.com/mohamedalisalim321/Egypt-Renewable-Energy/refs/heads/main/Renewable.jpg",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Interactive Maps"],
    github: "https://github.com/mohamedalisalim321/Egypt-Renewable-Energy",
    demo: "https://mohamedalisalim321.github.io/Egypt-Renewable-Energy/",
    color: "#26A69A",
    category: "Web · Sustainability",
    featured: true
  },
  {
    title: "Future Educational Center 🎓",
    description: "Streamline teacher-student connections. A responsive platform with Firebase-backed booking, real-time notifications, and intuitive scheduling — empowering education through seamless digital coordination.",
    image: "https://raw.githubusercontent.com/mohamedalisalim321/future-educational-center/refs/heads/main/assets/future.png",
    tech: ["HTML5", "CSS3", "JavaScript", "Firebase", "Firestore", "Real-time Notifications"],
    github: "https://github.com/mohamedalisalim321/future-educational-center",
    demo: "https://future-center-3s2sv95yh-mohamedalisalim321s-projects.vercel.app/",
    color: "#7E57C2",
    category: "Web · EdTech"
  }
];

// const PROJECTS = [
//   {
//     title: "AidLink",
//     description: "Offline emergency guide app for critical situations. Provides life-saving instructions without internet connectivity.",
//     image: "https://raw.githubusercontent.com/mohamedalisalim321/aidlink/refs/heads/main/assets/images/AidLink%20Icon.png",
//     tech: ["Flutter", "Dart", "Text To Speech", "Provider"],
//     github: "https://github.com/mohamedalisalim321/aidlink",
//     demo: "#",
//     color: "#3b82f6"
//   },

//   {
//     title: "Quto",
//     description: "A modern, performance-focused Flutter application for discovering, saving, and searching inspirational quotes.",
//     image: "https://raw.githubusercontent.com/mohamedalisalim321/quto/refs/heads/main/assets/images/app_icon.png",
//     tech: ["Flutter", "Dart", "Isar Database", "Provider", "Flutter ScreenUtil", "Local Notifications API"],
//     github: "https://github.com/mohamedalisalim321/quto",
//     demo: "#",
//     color: "#3b82f6"
//   },


//   {
//     title: "Gesture-Controlled LED Brightness",
//     description: "🤚✨ Gesture-controlled LED brightness using hand tracking (MediaPipe) + ESP32 PWM. Optimized for low-spec PCs. Python ↔ Serial ↔ Embedded.",
//     image: "https://raw.githubusercontent.com/mohamedalisalim321/quto/refs/heads/main/assets/images/app_icon.png",
//     tech: ["Esp32", "Arduino", "Python", "C++", "MediaPipe", "OpenCv", "PWM"],
//     github: "https://github.com/mohamedalisalim321/led-brightness",
//     demo: "#",
//     color: "#3b82f6"
//   },





//   {
//     "title": "The Check",
//     "description": "A clean, lightweight, and lightning-fast To-Do app built with Flutter + Hive. Add your tasks, check them off, and feel that sweet productivity dopamine hit. Features offline support with Hive database, dark mode, and a smart minimal design with smooth animations.",
//     "image": "https://raw.githubusercontent.com/mohamedalisalim321/the-check/refs/heads/main/assets/images/TheCheck.png",
//     "tech": ["Flutter", "Dart", "Hive", "Provider"],
//     "github": "https://github.com/mohamedalisalim321/the-check",
//     "demo": "#",
//     "color": "#42A5F5"
//   },
//   {
//     "title": "Iqra - Quran App",
//     "description": "A Flutter application for Quran reading. A new mobile project designed to provide an accessible and user-friendly platform for Quranic studies and reading.",
//     "image": "",
//     "tech": ["Flutter", "Dart", "Isar", "Shared Preferences", "Just Audio", "Http", "Islamic"],
//     "github": "https://github.com/mohamedalisalim321/iqra-mushaf",
//     "demo": "",
//     "color": "#66BB6A"
//   },
//   {
//     "title": "Three Body Problem",
//     "description": "A physics simulation project demonstrating the three-body problem dynamics using GDScript. Simulates chaotic motion and complex gravitational interactions between three celestial bodies.",
//     "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF8cilfGqQOaxzGyN3W4jne_r9n5pw89u6LegeWiaGhfErilGiIgbeK0E&s",
//     "tech": ["GDScript", "Physics Simulation", "Godot"],
//     "github": "https://github.com/mohamedalisalim321/three-body-problem",
//     "demo": "",
//     "color": "#FFA726"
//   },
//   {
//     "title": "Double Pendulum",
//     "description": "A physics simulation project demonstrating double pendulum dynamics using GDScript. Simulates chaotic motion and complex pendulum behavior with interactive visualization.",
//     "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFipfoOIyDQRi3Th1Q-9fHSbLoc7lHxvlQ1A&s",
//     "tech": ["GDScript", "Physics Simulation", "Godot"],
//     "github": "https://github.com/mohamedalisalim321/double_pendulum",
//     "demo": "",
//     "color": "#FF6B6B"
//   },
//   {
//     "title": "Egypt Renewable Energy",
//     "description": "A responsive website showcasing Egypt's clean energy projects (solar, wind, hydrogen). Features an interactive map of energy sites, project showcase with real data, contact form for inquiries, and mobile-friendly design.",
//     "image": "https://raw.githubusercontent.com/mohamedalisalim321/Egypt-Renewable-Energy/refs/heads/main/Renewable.jpg",
//     "tech": ["HTML", "CSS", "JavaScript", "Responsive Design"],
//     "github": "https://github.com/mohamedalisalim321/Egypt-Renewable-Energy",
//     "demo": "https://mohamedalisalim321.github.io/Egypt-Renewable-Energy/",
//     "color": "#26A69A"
//   },

//   {
//     "title": "Future Educational Center",
//     "description": "A responsive website shows firebase and datebases where students book their teacher and i got notifed.",
//     "image": "https://raw.githubusercontent.com/mohamedalisalim321/future-educational-center/refs/heads/main/assets/future.png",
//     "tech": ["HTML", "CSS", "JavaScript", "Responsive Design", "Firebase", "Database", "Educational"],
//     "github": "https://github.com/mohamedalisalim321/future-educational-center",
//     "demo": "https://future-center-3s2sv95yh-mohamedalisalim321s-projects.vercel.app/",
//     "color": "#26A69A"
//   }

// ];

document.addEventListener('DOMContentLoaded', () => {
  initAliveParticles();
  initProjects();
  initScrollReveal();
  initNav();
  initCursor();
  initForm();
  initMobileMenu();
  initSkillCards();
  initRipple();
  initTypewriter();
  initFloatingOrbs();
  initCounters();
});

/* ═══════════════════════════════════════════════════════
   ALIVE PARTICLE UNIVERSE
═══════════════════════════════════════════════════════ */
function initAliveParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, frame = 0;
  let mouse = { x: -999, y: -999, vx: 0, vy: 0 };

  const DUST = [];
  const ORBITERS = [];
  const STREAMERS = [];
  const SPARKS = [];
  const NODES = [];
  const COMETS = [];
  const RINGS = [];
  const ATTRACTORS = [];

  const PALETTE = [
    '#3b82f6', '#60a5fa', '#93c5fd',
    '#8b5cf6', '#a78bfa', '#c4b5fd',
    '#06b6d4', '#22d3ee', '#67e8f9',
    '#10b981', '#34d399', '#6ee7b7',
    '#ec4899', '#f472b6', '#f9a8d4',
    '#f59e0b', '#fbbf24', '#fde68a',
  ];

  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const lerp = (a, b, t) => a + (b - a) * t;
  const d2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };

  function resize() {
    W = canvas.width = canvas.offsetWidth || window.innerWidth;
    H = canvas.height = canvas.offsetHeight || window.innerHeight;
  }

  /* ─ DUST – tiny tailed flickers ─────────────────── */
  class DustParticle {
    constructor(init = false) { this.spawn(init); }
    spawn(init = false) {
      this.x = rnd(0, W);
      this.y = init ? rnd(0, H) : rnd(H * 0.6, H + 20);
      this.vx = rnd(-0.3, 0.3);
      this.vy = rnd(-0.9, -0.2);
      this.r = rnd(0.5, 2.8);
      this.col = pick(PALETTE);
      this.life = 0; this.maxLife = rnd(160, 400);
      this.wob = rnd(0, Math.PI * 2); this.wobS = rnd(0.02, 0.07);
      this.tail = [];
    }
    update() {
      this.life++;
      this.wob += this.wobS;
      this.vx += Math.sin(this.wob) * 0.018;
      const dx = mouse.x - this.x, dy = mouse.y - this.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 200 && d > 1) { this.vx += (dx / d) * 0.07; this.vy += (dy / d) * 0.07; }
      this.vx *= 0.97; this.vy *= 0.98;
      this.x += this.vx; this.y += this.vy;
      this.tail.push({ x: this.x, y: this.y });
      if (this.tail.length > 10) this.tail.shift();
      if (this.life >= this.maxLife || this.y < -20) this.spawn();
    }
    draw() {
      const p = this.life / this.maxLife;
      const a = Math.sin(p * Math.PI) * 0.9;
      for (let i = 1; i < this.tail.length; i++) {
        ctx.save();
        ctx.globalAlpha = a * (i / this.tail.length) * 0.35;
        ctx.strokeStyle = this.col;
        ctx.lineWidth = this.r * (i / this.tail.length) * 1.2;
        ctx.shadowBlur = 5; ctx.shadowColor = this.col;
        ctx.beginPath();
        ctx.moveTo(this.tail[i - 1].x, this.tail[i - 1].y);
        ctx.lineTo(this.tail[i].x, this.tail[i].y);
        ctx.stroke(); ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = a;
      ctx.shadowBlur = this.r * 7; ctx.shadowColor = this.col;
      ctx.fillStyle = this.col;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill(); ctx.restore();
    }
  }

  /* ─ ORBITER – elliptical orbits ─────────────────── */
  class Orbiter {
    constructor() { this.spawn(); }
    spawn() {
      const att = pick(ATTRACTORS) || { x: W / 2, y: H / 2, r: 100 };
      this.cx = att.x + rnd(-40, 40); this.cy = att.y + rnd(-40, 40);
      this.angle = rnd(0, Math.PI * 2);
      this.speed = rnd(0.005, 0.02) * (Math.random() < 0.5 ? 1 : -1);
      this.orb = att.r + rnd(-30, 30);
      this.r = rnd(0.8, 2.5); this.col = pick(PALETTE);
      this.life = 0; this.maxLife = rnd(280, 650);
      this.tail = []; this.pp = rnd(0, Math.PI * 2);
    }
    update() {
      this.life++; this.angle += this.speed; this.pp += 0.04;
      const pulse = 1 + Math.sin(this.pp) * 0.35;
      this.x = this.cx + Math.cos(this.angle) * this.orb * pulse;
      this.y = this.cy + Math.sin(this.angle) * this.orb * pulse * 0.55;
      this.tail.push({ x: this.x, y: this.y });
      if (this.tail.length > 25) this.tail.shift();
      if (this.life >= this.maxLife) this.spawn();
    }
    draw() {
      const p = this.life / this.maxLife;
      const a = Math.sin(p * Math.PI) * 0.85;
      for (let i = 1; i < this.tail.length; i++) {
        ctx.save();
        ctx.globalAlpha = a * (i / this.tail.length) * 0.65;
        ctx.strokeStyle = this.col;
        ctx.lineWidth = this.r * (i / this.tail.length) * 1.8;
        ctx.shadowBlur = 10; ctx.shadowColor = this.col;
        ctx.beginPath();
        ctx.moveTo(this.tail[i - 1].x, this.tail[i - 1].y);
        ctx.lineTo(this.tail[i].x, this.tail[i].y);
        ctx.stroke(); ctx.restore();
      }
      ctx.save();
      ctx.globalAlpha = a;
      ctx.shadowBlur = this.r * 12; ctx.shadowColor = this.col;
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r * 1.3, 0, Math.PI * 2);
      ctx.fill(); ctx.restore();
    }
  }

  /* ─ STREAMER – fast diagonal meteors ────────────── */
  class Streamer {
    constructor() { this.spawn(); }
    spawn() {
      const edge = Math.floor(Math.random() * 2);
      if (edge === 0) { this.x = rnd(0, W); this.y = -10; }
      else { this.x = -10; this.y = rnd(0, H * 0.5); }
      const ang = rnd(Math.PI * 0.08, Math.PI * 0.4);
      const spd = rnd(5, 11);
      this.vx = Math.cos(ang) * spd; this.vy = Math.sin(ang) * spd;
      this.len = rnd(80, 240); this.r = rnd(0.5, 1.8);
      this.col = pick(PALETTE);
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x > W + 60 || this.y > H + 60) this.spawn();
    }
    draw() {
      const hlen = Math.hypot(this.vx, this.vy);
      const tx = this.x - this.vx * (this.len / hlen);
      const ty = this.y - this.vy * (this.len / hlen);
      const g = ctx.createLinearGradient(tx, ty, this.x, this.y);
      g.addColorStop(0, 'transparent'); g.addColorStop(1, this.col);
      ctx.save();
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = g; ctx.lineWidth = this.r;
      ctx.shadowBlur = 14; ctx.shadowColor = this.col;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(this.x, this.y);
      ctx.stroke(); ctx.restore();
    }
  }

  /* ─ SPARK – explosion on click ──────────────────── */
  class Spark {
    constructor(x, y) {
      this.x = x; this.y = y;
      const a = rnd(0, Math.PI * 2), s = rnd(2, 14);
      this.vx = Math.cos(a) * s; this.vy = Math.sin(a) * s;
      this.r = rnd(1, 3.5); this.col = pick(PALETTE);
      this.life = 0; this.maxLife = rnd(30, 90);
    }
    update() {
      this.life++;
      this.vy += 0.18; this.vx *= 0.95; this.vy *= 0.95;
      this.x += this.vx; this.y += this.vy;
    }
    draw() {
      const p = 1 - this.life / this.maxLife;
      ctx.save();
      ctx.globalAlpha = p * 0.95;
      ctx.shadowBlur = 14; ctx.shadowColor = this.col;
      ctx.fillStyle = this.col;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r * p, 0, Math.PI * 2);
      ctx.fill(); ctx.restore();
    }
    get dead() { return this.life >= this.maxLife; }
  }

  /* ─ COMET – dramatic large trail ────────────────── */
  class Comet {
    constructor() { this.spawn(); }
    spawn() {
      this.x = rnd(-60, W * 0.3); this.y = rnd(-60, H * 0.2);
      this.vx = rnd(4, 9); this.vy = rnd(1, 5);
      this.len = rnd(150, 350); this.r = rnd(1.2, 2.8);
      this.col = pick(['#60a5fa', '#a78bfa', '#22d3ee', '#f472b6', '#34d399']);
      this.life = 0; this.maxLife = rnd(100, 220);
    }
    update() { this.life++; this.x += this.vx; this.y += this.vy; if (this.life >= this.maxLife) this.spawn(); }
    draw() {
      const p = this.life / this.maxLife, a = Math.sin(p * Math.PI) * 0.7;
      const hlen = Math.hypot(this.vx, this.vy);
      const tx = this.x - this.vx * (this.len / hlen), ty = this.y - this.vy * (this.len / hlen);
      const g = ctx.createLinearGradient(tx, ty, this.x, this.y);
      g.addColorStop(0, 'transparent'); g.addColorStop(0.6, this.col + '55'); g.addColorStop(1, this.col);
      ctx.save();
      ctx.globalAlpha = a; ctx.strokeStyle = g; ctx.lineWidth = this.r * 2.5;
      ctx.shadowBlur = 25; ctx.shadowColor = this.col;
      ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(this.x, this.y); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.shadowBlur = 35;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  /* ─ NETWORK NODE – bouncy connected particles ───── */
  class NetworkNode {
    constructor(init = false) { this.spawn(init); }
    spawn(init = false) {
      this.x = rnd(0, W); this.y = init ? rnd(0, H) : rnd(0, H);
      this.vx = rnd(-0.25, 0.25); this.vy = rnd(-0.25, 0.25);
      this.r = rnd(1.5, 4); this.col = pick(PALETTE);
      this.pp = rnd(0, Math.PI * 2);
    }
    update() {
      this.pp += 0.028;
      const dx = mouse.x - this.x, dy = mouse.y - this.y;
      const d = Math.sqrt(dx * dx + dy * dy);
      if (d < 260 && d > 1) { this.vx += (dx / d) * 0.05; this.vy += (dy / d) * 0.05; }
      this.vx *= 0.99; this.vy *= 0.99;
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0) { this.x = 0; this.vx *= -1; } if (this.x > W) { this.x = W; this.vx *= -1; }
      if (this.y < 0) { this.y = 0; this.vy *= -1; } if (this.y > H) { this.y = H; this.vy *= -1; }
    }
    draw() {
      const pulse = 1 + Math.sin(this.pp) * 0.45;
      ctx.save();
      ctx.shadowBlur = this.r * 9 * pulse; ctx.shadowColor = this.col;
      ctx.fillStyle = this.col; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r * pulse, 0, Math.PI * 2);
      ctx.fill(); ctx.restore();
    }
  }

  /* ─ RING – click shockwave ───────────────────────── */
  class Ring {
    constructor(x, y, colr) { this.x = x; this.y = y; this.r = 4; this.maxR = 130; this.life = 0; this.col = colr || pick(PALETTE); }
    update() { this.r = lerp(this.r, this.maxR, 0.065); this.life++; }
    draw() {
      const p = 1 - this.r / this.maxR;
      ctx.save(); ctx.globalAlpha = p * 0.55;
      ctx.strokeStyle = this.col; ctx.lineWidth = 2 * p;
      ctx.shadowBlur = 18; ctx.shadowColor = this.col;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    get dead() { return this.r >= this.maxR * 0.97; }
  }

  /* ─ NETWORK LINES ────────────────────────────────── */
  function drawNetwork() {
    const maxD = 150;
    for (let i = 0; i < NODES.length; i++) {
      for (let j = i + 1; j < NODES.length; j++) {
        const dd = d2(NODES[i].x, NODES[i].y, NODES[j].x, NODES[j].y);
        if (dd < maxD * maxD) {
          const d = Math.sqrt(dd), a = (1 - d / maxD) * 0.4;
          const g = ctx.createLinearGradient(NODES[i].x, NODES[i].y, NODES[j].x, NODES[j].y);
          g.addColorStop(0, NODES[i].col); g.addColorStop(1, NODES[j].col);
          ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = g;
          ctx.lineWidth = (1 - d / maxD) * 1.4; ctx.shadowBlur = 7; ctx.shadowColor = NODES[i].col;
          ctx.beginPath(); ctx.moveTo(NODES[i].x, NODES[i].y); ctx.lineTo(NODES[j].x, NODES[j].y);
          ctx.stroke(); ctx.restore();
        }
      }
      // mouse beam
      const dm = Math.sqrt(d2(NODES[i].x, NODES[i].y, mouse.x, mouse.y));
      if (dm < 200) {
        ctx.save(); ctx.globalAlpha = (1 - dm / 200) * 0.55;
        ctx.strokeStyle = NODES[i].col; ctx.lineWidth = 0.8;
        ctx.shadowBlur = 12; ctx.shadowColor = NODES[i].col;
        ctx.setLineDash([4, 6]);
        ctx.beginPath(); ctx.moveTo(NODES[i].x, NODES[i].y); ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke(); ctx.restore();
      }
    }
    ctx.setLineDash([]);
  }

  /* ─ INIT POOLS ───────────────────────────────────── */
  function spawnAttractors() {
    ATTRACTORS.length = 0;
    const n = Math.max(3, Math.floor(W / 250));
    for (let i = 0; i < n; i++) ATTRACTORS.push({ x: rnd(W * 0.1, W * 0.9), y: rnd(H * 0.1, H * 0.9), r: rnd(70, 180) });
  }

  function populate() {
    const mob = W < 600;
    spawnAttractors();
    [DUST, ORBITERS, STREAMERS, NODES, COMETS].forEach(a => a.length = 0);
    for (let i = 0; i < (mob ? 70 : 200); i++)  DUST.push(new DustParticle(true));
    for (let i = 0; i < (mob ? 25 : 70); i++)   ORBITERS.push(new Orbiter());
    for (let i = 0; i < (mob ? 5 : 14); i++)    STREAMERS.push(new Streamer());
    for (let i = 0; i < (mob ? 20 : 48); i++)   NODES.push(new NetworkNode(true));
    for (let i = 0; i < (mob ? 3 : 7); i++)     COMETS.push(new Comet());
  }

  /* ─ MAIN LOOP ─────────────────────────────────────── */
  function loop() {
    ctx.clearRect(0, 0, W, H);
    frame++;

    // Drift attractors slowly
    ATTRACTORS.forEach((a, i) => {
      a.x += Math.sin(frame * 0.0025 + i * 1.3) * 0.4;
      a.y += Math.cos(frame * 0.003 + i * 0.9) * 0.3;
    });

    // Draw back → front
    NODES.forEach(n => n.update());
    drawNetwork();
    NODES.forEach(n => n.draw());
    COMETS.forEach(c => { c.update(); c.draw(); });
    STREAMERS.forEach(s => { s.update(); s.draw(); });
    DUST.forEach(d => { d.update(); d.draw(); });
    ORBITERS.forEach(o => { o.update(); o.draw(); });

    for (let i = SPARKS.length - 1; i >= 0; i--) {
      SPARKS[i].update(); SPARKS[i].draw();
      if (SPARKS[i].dead) SPARKS.splice(i, 1);
    }
    for (let i = RINGS.length - 1; i >= 0; i--) {
      RINGS[i].update(); RINGS[i].draw();
      if (RINGS[i].dead) RINGS.splice(i, 1);
    }

    // Periodic extra comet burst
    if (frame % 200 === 0) { const c = COMETS[Math.floor(Math.random() * COMETS.length)]; if (c) c.spawn(); }

    requestAnimationFrame(loop);
  }

  /* ─ EVENTS ───────────────────────────────────────── */
  resize();
  populate();
  window.addEventListener('resize', () => { resize(); populate(); });

  const hero = canvas.closest('.hero') || document.body;

  hero.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const nx = e.clientX - rect.left, ny = e.clientY - rect.top;
    mouse.vx = nx - mouse.x; mouse.vy = ny - mouse.y;
    mouse.x = nx; mouse.y = ny;
    // Fast cursor spawns extra dust
    const spd = Math.hypot(mouse.vx, mouse.vy);
    if (spd > 6) {
      for (let i = 0; i < 3; i++) {
        const dp = new DustParticle();
        dp.x = mouse.x + rnd(-8, 8); dp.y = mouse.y + rnd(-8, 8);
        dp.vx = rnd(-0.8, 0.8) + mouse.vx * 0.12; dp.vy = rnd(-0.8, 0.8) + mouse.vy * 0.12;
        dp.r = rnd(1, 3.5); dp.maxLife = rnd(60, 140);
        DUST.push(dp);
        if (DUST.length > 320) DUST.shift();
      }
    }
  });

  hero.addEventListener('mouseleave', () => { mouse.x = -999; mouse.y = -999; });

  hero.addEventListener('click', e => {
    const rect = canvas.getBoundingClientRect();
    const cx = e.clientX - rect.left, cy = e.clientY - rect.top;
    for (let i = 0; i < 55; i++) SPARKS.push(new Spark(cx, cy));
    for (let i = 0; i < 4; i++) setTimeout(() => RINGS.push(new Ring(cx, cy)), i * 70);
    ATTRACTORS.push({ x: cx, y: cy, r: rnd(90, 160) });
    if (ATTRACTORS.length > 10) ATTRACTORS.shift();
  });

  loop();
}

/* ═══════════════════════════════════════════════════════
   FLOATING SECTION ORBS
═══════════════════════════════════════════════════════ */
function initFloatingOrbs() {
  const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#10b981', '#f59e0b'];
  document.querySelectorAll('.section').forEach(sec => {
    for (let i = 0; i < 6; i++) {
      const orb = document.createElement('div');
      orb.className = 'floating-orb';
      const sz = rndG(100, 320);
      orb.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;background:radial-gradient(circle,${colors[i % colors.length]}1a,transparent 70%);animation-delay:${Math.random() * 6}s;animation-duration:${8 + Math.random() * 8}s;`;
      sec.appendChild(orb);
    }
  });
  function rndG(a, b) { return a + Math.random() * (b - a); }
}

/* ═══════════════════════════════════════════════════════
   TYPEWRITER HERO TAGLINE
═══════════════════════════════════════════════════════ */
function initTypewriter() {
  const el = document.querySelector('.hero-tagline');
  if (!el) return;
  const texts = [
    'Building smart apps that solve real-world problems',
    'Bridging IoT hardware with beautiful mobile UX',
    'Turning AI models into elegant Flutter apps',
    'Engineering the future, one commit at a time'
  ];
  let ti = 0, ci = 0, del = false, wait = false;
  function tick() {
    const full = texts[ti];
    if (wait) { wait = false; setTimeout(tick, 2400); return; }
    if (!del) {
      el.textContent = full.slice(0, ++ci);
      if (ci >= full.length) { del = true; wait = true; setTimeout(tick, 120); return; }
      setTimeout(tick, 42 + Math.random() * 28);
    } else {
      el.textContent = full.slice(0, --ci);
      if (ci <= 0) { del = false; ti = (ti + 1) % texts.length; setTimeout(tick, 400); return; }
      setTimeout(tick, 20);
    }
  }
  setTimeout(tick, 2200);
}

/* ═══════════════════════════════════════════════════════
   BUTTON RIPPLE
═══════════════════════════════════════════════════════ */
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', e => {
      const rect = btn.getBoundingClientRect();
      const rpl = document.createElement('span');
      rpl.className = 'btn-ripple';
      rpl.style.left = (e.clientX - rect.left) + 'px';
      rpl.style.top = (e.clientY - rect.top) + 'px';
      btn.appendChild(rpl);
      setTimeout(() => rpl.remove(), 700);
    });
  });
}

/* ═══════════════════════════════════════════════════════
   PROJECTS
═══════════════════════════════════════════════════════ */
function initProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;
  renderProjects(PROJECTS, grid);
}

function renderProjects(projects, grid) {
  grid.innerHTML = '';
  
  projects.forEach((p, i) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.style.setProperty('--project-color', p.color);
    card.style.transitionDelay = `${i * 0.08}s`;
    
    // ✅ Conditional demo button: only render if demo is a valid URL
    const hasValidDemo = p.demo && p.demo.trim() !== '' && p.demo !== '#';
    const demoButton = hasValidDemo 
      ? `<a href="${p.demo}" class="project-btn project-btn-demo" target="_blank" rel="noopener">
           <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
             <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" 
                   stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
           </svg>
           Live Demo
         </a>`
      : '';
    
    card.innerHTML = `
      <div class="project-img-wrap">
        <img src="${p.image}" alt="${p.title}" loading="lazy"/>
        <div class="project-img-overlay"></div>
        <div class="project-color-bar"></div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tech">${p.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${p.github}" class="project-btn project-btn-gh" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" 
                    stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            GitHub
          </a>
          ${demoButton}
        </div>
      </div>`;
    
    grid.appendChild(card);
  });
  
  requestAnimationFrame(() => observeElements(grid.querySelectorAll('.project-card')));
}

/* ═══════════════════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════════════════ */
function initScrollReveal() {
  observeElements(document.querySelectorAll('.reveal-up,.exp-card,.skill-card'));
}
function observeElements(els) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (!e.target.classList.contains('skill-card') && !e.target.classList.contains('exp-card')) io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
}

/* ═══════════════════════════════════════════════════════
   NAV
═══════════════════════════════════════════════════════ */
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50), { passive: true });
  document.querySelectorAll('section[id]').forEach(s => {
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        const id = s.getAttribute('id');
        document.querySelectorAll('.nav-links a').forEach(l => l.style.color = l.getAttribute('href') === `#${id}` ? 'var(--text)' : '');
      }
    }, { threshold: 0.5 }).observe(s);
  });
}

/* ═══════════════════════════════════════════════════════
   MOBILE MENU
═══════════════════════════════════════════════════════ */
function initMobileMenu() {
  const burger = document.getElementById('navBurger'), menu = document.getElementById('mobileMenu');
  if (!burger || !menu) return;
  let open = false;
  burger.addEventListener('click', () => {
    open = !open; menu.classList.toggle('open', open);
    const sp = burger.querySelectorAll('span');
    if (open) { sp[0].style.transform = 'rotate(45deg) translate(5px,5px)'; sp[1].style.opacity = '0'; sp[2].style.transform = 'rotate(-45deg) translate(5px,-5px)'; }
    else sp.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
  menu.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => {
    open = false; menu.classList.remove('open'); burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }));
}

/* ═══════════════════════════════════════════════════════
   CURSOR
═══════════════════════════════════════════════════════ */
function initCursor() {
  const cursor = document.getElementById('cursor'), trail = document.getElementById('cursorTrail');
  if (!cursor || !trail) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; cursor.style.left = tx + 'px'; cursor.style.top = ty + 'px'; });
  (function at() { cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12; trail.style.left = cx + 'px'; trail.style.top = cy + 'px'; requestAnimationFrame(at); })();
  const hov = 'a,button,.skill-card,.project-card,.exp-card,.contact-link,input,textarea';
  document.addEventListener('mouseover', e => { if (e.target.closest(hov)) { cursor.classList.add('hovered'); trail.classList.add('hovered'); } });
  document.addEventListener('mouseout', e => { if (e.target.closest(hov)) { cursor.classList.remove('hovered'); trail.classList.remove('hovered'); } });
}

/* ═══════════════════════════════════════════════════════
   SKILL BARS
═══════════════════════════════════════════════════════ */
function initSkillCards() {
  document.querySelectorAll('.skill-card,.exp-card').forEach(c => {
    new IntersectionObserver(entries => { if (entries[0].isIntersecting) c.classList.add('visible'); }, { threshold: 0.2 }).observe(c);
  });
}

/* ═══════════════════════════════════════════════════════
   FORM
═══════════════════════════════════════════════════════ */
function initForm() {
  const form = document.getElementById('contactForm'), suc = document.getElementById('formSuccess');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]'), sp = btn.querySelector('span'), orig = sp.textContent;
    sp.textContent = 'Sending…'; btn.disabled = true;
    setTimeout(() => { sp.textContent = orig; btn.disabled = false; suc.classList.add('show'); form.reset(); setTimeout(() => suc.classList.remove('show'), 5000); }, 1400);
  });
  form.querySelectorAll('input,textarea').forEach(el => {
    el.addEventListener('focus', () => el.style.background = 'rgba(59,130,246,0.06)');
    el.addEventListener('blur', () => el.style.background = '');
  });
}

/* ═══════════════════════════════════════════════════════
   COUNTERS
═══════════════════════════════════════════════════════ */
function initCounters() {
  const stats = document.querySelector('.hero-stats');
  if (!stats) return;
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) stats.querySelectorAll('.stat-num').forEach(el => {
      const v = parseInt(el.textContent);
      if (!isNaN(v)) {
        let start = null;
        (function step(ts) {
          if (!start) start = ts;
          const p = Math.min((ts - start) / 1400, 1), ea = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(ea * v) + '+';
          if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      }
    });
  }, { threshold: 0.5 }).observe(stats);
}

/* ═══════════════════════════════════════════════════════
   PARALLAX BLOBS
═══════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('.blob-1').forEach(b => b.style.transform = `translateY(${y * 0.12}px)`);
  document.querySelectorAll('.blob-2').forEach(b => b.style.transform = `translateY(${-y * 0.08}px)`);
}, { passive: true });
