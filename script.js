/* ==========================================
   HOW TO UPDATE YOUR PORTFOLIO — GUIDE
   ==========================================
   Everything is in this file. Look for the
   PROJECT DATA section below to edit projects.
   ========================================== */

'use strict';

/* ══════════════════════════════════════════════════════
   ★ PROJECT DATA  ← EDIT YOUR PROJECTS HERE ★
   ══════════════════════════════════════════════════════
   To add a new project:
   1. Copy one of the existing objects below
   2. Give it a new unique `id`
   3. Fill in the fields
   4. In index.html, duplicate a <article class="project-card">
      element and change its data-project attribute to match your id

   Fields you can edit:
   - title        : The project's name
   - category     : Small label (e.g. "Security Operations")
   - tagline      : One-line catchy description shown in detail page
   - problem      : What problem did this project solve?
   - description  : Main paragraph about the project
   - role         : Your specific contributions
   - technologies : Array of tech/tools used
   - metrics      : Array of {num, label} - key results/achievements
   - github       : Link to your GitHub repo (or "" to hide)
   - demo         : Link to live demo (or "" to hide)
   - bgClass      : CSS class for the visual background (sentinel-bg, erp-bg, gateway-bg, library-bg)
   - icon         : Feather Icons name — see feathericons.com for options
   - color        : Accent colour for the detail page icon
   - num          : Project number (01, 02, 03, 04)
══════════════════════════════════════════════════════ */

const PROJECTS = {

  sentinel: {
    id:          'sentinel',
    num:         '01',
    title:       'Azure Sentinel SOC Lab',
    category:    'Security Operations',
    tagline:     'Cloud-native threat detection. Real-world attacker data. Production-grade defence.',
    problem:     'Traditional SOC setups are expensive and hard to replicate for learning and demonstration. The challenge was building a fully functional, cloud-native Security Operations Center that ingests real threat data, detects attacks, and enriches alerts with geolocation — all within a controlled lab environment.',
    description: 'This project deploys a production-grade SOC environment on Microsoft Azure using Sentinel as the SIEM. Ubuntu Pro machines stream Syslog data via the Azure Monitor Agent (AMA). Custom KQL queries with regex parsing detect brute-force authentication attempts in real time. A GeoIP Watchlist enriches each alert with attacker location data, creating an interactive world threat map.',
    role:        'Sole architect and implementer. Designed and deployed the full Azure infrastructure, wrote all KQL detection rules, configured AMA pipeline, built the GeoIP enrichment workflow, and authored the full technical documentation.',
    technologies:['Microsoft Azure','Azure Sentinel SIEM','KQL (Kusto)','Ubuntu Pro','Azure Monitor Agent','Syslog Ingestion','GeoIP Watchlist','Log Analytics Workspace'],
    metrics:     [
      { num: '100%', label: 'Brute-Force Detection Rate' },
      { num: 'Real-Time', label: 'Alert Latency' },
      { num: 'GeoIP', label: 'Attacker Enrichment' },
      { num: 'Cloud', label: 'Native Deployment' }
    ],
    github:      'https://github.com/lastkiss-maverick/Azure-Sentinel-SOC-Lab',
    demo:        '',
    image:       'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    icon:        'shield-off',
    color:       '#00e5c9',
  },

  erp: {
    id:          'erp',
    num:         '02',
    title:       'Enterprise ERP System',
    category:    'Full-Stack Engineering',
    tagline:     'A scalable, secure enterprise platform. 150+ users. Zero downtime.',
    problem:     'A company required a centralized, secure platform to manage multiple departments — HR, Inventory, Finance — within a single unified application. This was an early internship project focused on implementing complex logic and security controls.',
    description: 'Developed during a foundational internship, this full-stack ERP system was built with Angular and Node.js. It features a robust Role-Based Access Control (RBAC) system enforced at both the API and UI levels. The platform successfully served 150+ users, managing critical business data across modular department structures.',
    role:        'Designed the full architecture, implemented the Angular modules, built the Node.js REST API, designed the RBAC database schema in SQLite, deployed to production, and managed the user onboarding for 150+ users.',
    technologies:['Angular','Node.js','SQLite','RBAC','REST API','TypeScript','JWT Auth','Express.js'],
    metrics:     [
      { num: '150+', label: 'Production Users' },
      { num: 'RBAC', label: 'Enforced at All Levels' },
      { num: 'Modular', label: 'Department Architecture' },
      { num: '0', label: 'Downtime Events' }
    ],
    github:      'https://github.com/lastkiss-maverick/ERP-System',
    demo:        '',
    image:       'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    icon:        'layers',
    color:       '#3b82f6',
  },

  gateway: {
    id:          'gateway',
    num:         '03',
    title:       'Gateway Defensive Analysis',
    category:    'Network Security',
    tagline:     'Mapping attack surfaces. Testing defensive controls. Demonstrating OPSEC.',
    problem:     'Assessing the real-world effectiveness of an integrated Intrusion Prevention System (IPS) on a residential gateway without disrupting the live network — and determining whether an attacker could identify the device or evade detection.',
    description: 'A structured, non-invasive security assessment of a residential gateway device. The methodology involved active service enumeration using Nmap to identify exposed ports and server versioning, then deliberately triggering the IPS to map its defensive thresholds. A key finding demonstrated that rotating source MAC addresses (identity randomization) could evade rate-limiting controls — a critical OPSEC lesson for both attackers and defenders.',
    role:        'Sole security researcher. Designed the assessment methodology, executed all scanning phases, wrote the IPS trigger analysis, documented OPSEC findings, and compiled the full technical report.',
    technologies:['Nmap','Network Enumeration','IPS/IDS Analysis','OPSEC','MAC Spoofing','TCP/IP','Kali Linux','Report Writing'],
    metrics:     [
      { num: 'IPS', label: 'Threshold Mapped' },
      { num: 'OPSEC', label: 'Evasion Demonstrated' },
      { num: 'Zero', label: 'Network Disruption' },
      { num: 'Full', label: 'Technical Report' }
    ],
    github:      'https://github.com/lastkiss-maverick/Gateway-Defensive-Analysis',
    demo:        '',
    image:       'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    icon:        'radio',
    color:       '#a855f7',
  },

  library: {
    id:          'library',
    num:         '04',
    title:       'Library Management System',
    category:    'Java Development',
    tagline:     'SOLID principles. Clean architecture. Full borrowing lifecycle.',
    problem:     'Designing a library management application that is maintainable long-term — avoiding the common anti-patterns of monolithic, tightly-coupled class structures — while delivering full CRUD functionality with secure access controls and a search system.',
    description: 'A Java application built strictly following Object-Oriented Programming (OOP) best practices and all five SOLID design principles. The system supports full member management, book cataloguing, borrowing and return workflows, overdue tracking, and multi-criteria search. Access is controlled by user role. The architecture is modular: adding new book types or search criteria requires no changes to core logic.',
    role:        'Sole developer. Designed the class hierarchy, implemented all CRUD operations, built the borrowing lifecycle state machine, applied SOLID refactoring throughout, and wrote test cases.',
    technologies:['Java','OOP','SOLID Principles','Design Patterns','CRUD','Access Control','Unit Testing'],
    metrics:     [
      { num: 'SOLID', label: 'Full Compliance' },
      { num: 'OOP', label: 'Architecture' },
      { num: 'Full', label: 'CRUD Lifecycle' },
      { num: 'Modular', label: 'Extensible Design' }
    ],
    github:      'https://github.com/lastkiss-maverick/LibraryManagementSystem',
    demo:        '',
    image:       'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80',
    icon:        'book-open',
    color:       '#22c55e',
  }

};

/* ══════════════════════════════════════════════════════
   TYPEWRITER ROLES
   Edit the array below to change the rotating role text
   ══════════════════════════════════════════════════════ */
const TYPEWRITER_ROLES = [
  'Cyber Security Engineer',
  'SOC Analyst',
  'Threat Detection Specialist',
  'Cloud Security Architect',
  'Security-First Developer',
];


/* ══════════════════════════════════════════════════════════════════════
   |||||||||||||||  APP CODE  |||||||||||||||
   (You don't need to edit anything below this line)
══════════════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Init Feather Icons ─── */
  feather.replace();

  /* ─── Navigation Scroll Effect ─── */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── Nav Active State on Scroll ─── */
  const sections = document.querySelectorAll('[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const observerOpts = { rootMargin: '-40% 0px -55% 0px' };
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, observerOpts);
  ['home','projects','about','contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  /* ─── Hamburger Menu ─── */
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinksEl.classList.toggle('mobile-open');
  });
  navLinksEl.addEventListener('click', e => {
    if (e.target.classList.contains('nav-link')) {
      hamburger.classList.remove('open');
      navLinksEl.classList.remove('mobile-open');
    }
  });

  /* ─── Typewriter Effect ─── */
  const typeEl = document.getElementById('typewriter-text');
  let rIdx = 0, cIdx = 0, deleting = false;
  const TYPE_SPEED  = 65;
  const DEL_SPEED   = 35;
  const PAUSE_MS    = 2200;

  function type() {
    const current = TYPEWRITER_ROLES[rIdx];
    if (!deleting) {
      typeEl.textContent = current.slice(0, ++cIdx);
      if (cIdx === current.length) { deleting = true; setTimeout(type, PAUSE_MS); return; }
    } else {
      typeEl.textContent = current.slice(0, --cIdx);
      if (cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % TYPEWRITER_ROLES.length; }
    }
    setTimeout(type, deleting ? DEL_SPEED : TYPE_SPEED);
  }
  type();

  /* ─── Particles Canvas ─── */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.r  = Math.random() * 1.5 + 0.5;
      this.a  = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,229,201,${this.a})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 60; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,229,201,${0.08 * (1 - dist/120)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  /* ─── Scroll Reveal ─── */
  const revealEls = document.querySelectorAll('.project-card, .credential-item, .skill-group, .contact-channel, .about-body');
  revealEls.forEach(el => el.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));
  // Stagger cards
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });

  /* ─── Project Cards → Overlay ─── */
  const overlay    = document.getElementById('project-overlay');
  const overlayContent = document.getElementById('overlay-content');
  const overlayNum = document.getElementById('overlay-project-num');
  const backBtn    = document.getElementById('overlay-back-btn');

  function openProject(projectId) {
    const p = PROJECTS[projectId];
    if (!p) return;

    overlayNum.textContent = p.num;

    /* Build icon color per-project */
    const iconColorMap = {
      sentinel: '#00e5c9',
      erp:      '#3b82f6',
      gateway:  '#a855f7',
      library:  '#22c55e',
    };
    const iconColor = iconColorMap[projectId] || '#00e5c9';

    /* Build technology pills */
    const techPills = p.technologies.map(t =>
      `<span class="tech-pill"><span class="dot"></span>${t}</span>`
    ).join('');

    /* Build metrics */
    const metrics = p.metrics.map(m =>
      `<div class="metric-card">
         <span class="metric-num">${m.num}</span>
         <span class="metric-desc">${m.label}</span>
       </div>`
    ).join('');

    /* Build CTA buttons */
    let ctaBtns = '';
    if (p.github) ctaBtns += `<a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary" id="detail-github-btn">
      <i data-feather="github"></i><span>View on GitHub</span></a>`;
    if (p.demo)   ctaBtns += `<a href="${p.demo}"   target="_blank" rel="noopener" class="btn btn-ghost"   id="detail-demo-btn">
      <i data-feather="external-link"></i><span>Live Demo</span></a>`;

    overlayContent.innerHTML = `
      <!-- Banner -->
      <div class="detail-banner">
        <div class="detail-banner-visual">
          <img src="${p.image}" alt="${p.title}" style="width:100%; height:100%; object-fit:cover;" />
          <div style="position:absolute; inset:0; background:linear-gradient(to top, var(--bg-1) 0%, transparent 50%); pointer-events:none;"></div>
        </div>
        <div class="detail-meta">
          <div class="detail-meta-item">
            <span class="detail-meta-label">Category</span>
            <span class="detail-meta-value">${p.category}</span>
          </div>
          <div class="detail-meta-item">
            <span class="detail-meta-label">Project</span>
            <span class="detail-meta-value">${p.num} / 04</span>
          </div>
          <div class="detail-meta-item">
            <span class="detail-meta-label">Status</span>
            <span class="detail-meta-value" style="color:#00e5c9;">${p.id === 'sentinel' ? 'Active / Continuously Monitored' : 'Completed'}</span>
          </div>
        </div>
      </div>

      <!-- Intro -->
      <div class="detail-section">
        <p class="detail-section-title">Project Overview</p>
        <h1 class="detail-title">${p.title}</h1>
        <p class="detail-tagline">${p.tagline}</p>
      </div>

      <!-- Problem -->
      <div class="detail-section">
        <p class="detail-section-title">The Problem</p>
        <p class="detail-body">${p.problem}</p>
      </div>

      <!-- Description -->
      <div class="detail-section">
        <p class="detail-section-title">The Solution</p>
        <p class="detail-body">${p.description}</p>
      </div>

      <!-- My Role -->
      <div class="detail-section">
        <p class="detail-section-title">My Role & Contributions</p>
        <p class="detail-body">${p.role}</p>
      </div>

      <!-- Key Metrics -->
      <div class="detail-section">
        <p class="detail-section-title">Key Results</p>
        <div class="metrics-row">${metrics}</div>
      </div>

      <!-- Technologies -->
      <div class="detail-section">
        <p class="detail-section-title">Technologies & Tools</p>
        <div class="tech-stack">${techPills}</div>
      </div>

      <!-- CTAs -->
      ${ctaBtns ? `<div class="detail-section"><p class="detail-section-title">Explore</p><div class="detail-cta-row">${ctaBtns}</div></div>` : ''}
    `;

    /* Re-init icons in overlay */
    feather.replace();

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    overlay.scrollTop = 0;
  }

  function closeOverlay() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', () => openProject(card.dataset.project));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openProject(card.dataset.project);
    });
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
  });

  backBtn.addEventListener('click', closeOverlay);

  /* Close on Escape */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) closeOverlay();
  });

  /* ─── Contact Form ─── */
  const form       = document.getElementById('contact-form');
  const submitBtn  = document.getElementById('contact-submit-btn');
  const btnLabel   = document.getElementById('btn-label');
  const successMsg = document.getElementById('form-success-msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    btnLabel.textContent = 'Sending…';
    submitBtn.disabled = true;

    /* Simulate async send (replace with real API endpoint if needed) */
    await new Promise(r => setTimeout(r, 1400));

    form.reset();
    successMsg.classList.add('show');
    btnLabel.textContent = 'Send Message';
    submitBtn.disabled = false;

    setTimeout(() => successMsg.classList.remove('show'), 5000);
  });

  /* ─── Smooth anchor nav ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
