/**
 * BRIDGEGRANT — script.js
 * Handles: Navigation, opportunity data & rendering,
 * filtering/search, stat counters, FAQ accordion, forms, animations
 * Updated for multi-page architecture (separate HTML files).
 * No external dependencies. Fully vanilla JS.
 */

'use strict';

/* ============================================================
   MOCK DATA — Opportunity listings
   [FUTURE]: Replace with API calls to /api/opportunities
   ============================================================ */
const OPPORTUNITIES = [
  {
    id: 1,
    icon: '🔬',
    title: 'Global Health Research Grant',
    org: 'Wellcome Trust',
    category: 'Grant',
    description: 'Funding for early-career researchers investigating infectious diseases in low-income countries. Covers salary, lab costs, and fieldwork expenses for up to 3 years.',
    location: 'Global',
    amount: 'Up to $150,000',
    deadline: '2026-09-15',
    featured: true,
    applyUrl: '#',
  },
  {
    id: 2,
    icon: '🎓',
    title: 'African Women in STEM Scholarship',
    org: 'Mastercard Foundation',
    category: 'Scholarship',
    description: 'Full-ride scholarships for young African women pursuing undergraduate or postgraduate degrees in science, technology, engineering, or mathematics.',
    location: 'Africa',
    amount: 'Full Tuition + Living Allowance',
    deadline: '2026-08-30',
    featured: true,
    applyUrl: '#',
  },
  {
    id: 3,
    icon: '💼',
    title: 'Social Enterprise Sponsorship Program',
    org: 'HSBC Social Impact',
    category: 'Sponsorship',
    description: 'Corporate sponsorship for registered social enterprises with a clear measurable impact model. Includes funding, mentorship, and market access support.',
    location: 'Global',
    amount: '$10,000 – $50,000',
    deadline: '2026-10-01',
    featured: true,
    applyUrl: '#',
  },
  {
    id: 4,
    icon: '🌾',
    title: 'UN Food & Agriculture Aid Program',
    org: 'FAO / United Nations',
    category: 'Foreign Aid',
    description: 'Emergency and development aid for rural farming communities affected by climate change, drought, or conflict. Priority given to Sub-Saharan Africa and Southeast Asia.',
    location: 'Africa',
    amount: 'Variable by project',
    deadline: 'Rolling',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 5,
    icon: '🏗️',
    title: 'Community Infrastructure Grant',
    org: 'World Bank IDA',
    category: 'Grant',
    description: 'Grants for local governments and NGOs to fund water, sanitation, road, and school infrastructure in underserved areas. Full project lifecycle support included.',
    location: 'Global',
    amount: '$50,000 – $500,000',
    deadline: '2026-11-30',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 6,
    icon: '💻',
    title: 'Digital Skills Training Fellowship',
    org: 'Google.org',
    category: 'Training',
    description: 'Paid 6-month fellowships for nonprofit employees to develop advanced digital and data skills, with the goal of scaling their organization\'s impact.',
    location: 'Americas',
    amount: '$6,000 Stipend + Training',
    deadline: '2026-08-01',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 7,
    icon: '🌿',
    title: 'Green Innovation Seed Fund',
    org: 'European Climate Foundation',
    category: 'Grant',
    description: 'Seed funding for climate tech startups and green innovators developing scalable solutions to reduce carbon emissions or restore natural ecosystems.',
    location: 'Europe',
    amount: '€15,000 – €80,000',
    deadline: '2026-09-15',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 8,
    icon: '🤝',
    title: 'USAID Partnership Grant',
    org: 'USAID',
    category: 'Foreign Aid',
    description: 'U.S. government grants for registered NGOs working in democracy, governance, health, and economic development in priority countries.',
    location: 'Asia',
    amount: '$25,000 – $1,000,000',
    deadline: '2026-12-01',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 9,
    icon: '📚',
    title: 'Commonwealth Postgraduate Scholarship',
    org: 'Commonwealth Secretariat',
    category: 'Scholarship',
    description: 'Postgraduate scholarships for citizens of Commonwealth countries to study at UK universities. Covers tuition, airfare, and monthly stipend for 1–3 years.',
    location: 'Europe',
    amount: 'Full Scholarship',
    deadline: '2026-11-15',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 10,
    icon: '🚀',
    title: 'Youth Entrepreneurship Grant — ASEAN',
    org: 'ASEAN Foundation',
    category: 'Grant',
    description: 'Grants for youth entrepreneurs (18–35) in ASEAN member states developing innovative businesses with measurable social or economic impact in their communities.',
    location: 'Asia',
    amount: '$5,000 – $20,000',
    deadline: '2026-08-15',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 11,
    icon: '🏥',
    title: 'Rural Healthcare Innovation Sponsorship',
    org: 'Gates Foundation',
    category: 'Sponsorship',
    description: 'Sponsorship for healthcare innovators delivering scalable primary care solutions to rural and remote communities in the developing world.',
    location: 'Global',
    amount: 'Up to $200,000',
    deadline: '2026-10-01',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 12,
    icon: '🎨',
    title: 'Arts & Culture Community Grant',
    org: 'British Council',
    category: 'Grant',
    description: 'Grants for arts organizations and cultural practitioners using creative work to strengthen community cohesion, preserve heritage, and empower youth.',
    location: 'Americas',
    amount: '£3,000 – £25,000',
    deadline: '2026-09-30',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 13,
    icon: '🌏',
    title: 'Asia Pacific Women\'s Leadership Grant',
    org: 'UN Women',
    category: 'Grant',
    description: 'Funding to strengthen women\'s leadership, economic empowerment, and participation in political and public life across the Asia-Pacific region.',
    location: 'Asia',
    amount: '$8,000 – $40,000',
    deadline: '2026-09-01',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 14,
    icon: '🏫',
    title: 'Rural Education Infrastructure Fund',
    org: 'UNICEF & UNESCO Joint Program',
    category: 'Foreign Aid',
    description: 'Joint program providing funding and technical assistance to build, renovate, and equip schools in rural and conflict-affected areas globally.',
    location: 'Global',
    amount: '$100,000 – $2,000,000',
    deadline: 'Rolling',
    featured: false,
    applyUrl: '#',
  },
  {
    id: 15,
    icon: '💡',
    title: 'Social Innovation Accelerator',
    org: 'Skoll Foundation',
    category: 'Sponsorship',
    description: 'Multi-year sponsorship for social entrepreneurs driving systems-level change in health, education, economic empowerment, and environmental sustainability.',
    location: 'Global',
    amount: '$100,000 – $500,000',
    deadline: '2026-10-15',
    featured: false,
    applyUrl: '#',
  },
];

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */

/** Format a date string into human-readable format with urgency indicators. */
function formatDeadline(deadline) {
  if (deadline === 'Rolling') return '🔄 Rolling';
  const d = new Date(deadline);
  const now = new Date();
  const diffDays = Math.ceil((d - now) / (1000 * 60 * 60 * 24));
  const formatted = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  if (diffDays < 0) return `Closed — ${formatted}`;
  if (diffDays <= 14) return `⚠️ ${formatted} (${diffDays}d left)`;
  if (diffDays <= 30) return `🔴 ${formatted} (${diffDays}d)`;
  return `📅 ${formatted}`;
}

/** Map category string to CSS class. */
function getCategoryClass(category) {
  const map = {
    'Grant':       'cat-grant',
    'Scholarship': 'cat-scholarship',
    'Sponsorship': 'cat-sponsorship',
    'Foreign Aid': 'cat-foreign',
    'Training':    'cat-training',
  };
  return map[category] || 'cat-grant';
}

/** Animate a stat counter from 0 to target. */
function animateCounter(el, target, duration = 2000) {
  let start = null;

  function formatNum(n) {
    if (target >= 1000000) return '$' + (n / 1000000).toFixed(1) + 'M';
    if (target >= 1000) return n.toLocaleString();
    return n.toString();
  }

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(eased * target);
    el.textContent = formatNum(current);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = formatNum(target);
  }

  requestAnimationFrame(step);
}

/** Simple debounce utility. */
function debounce(fn, delay) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
}

/* ============================================================
   CARD RENDERING
   ============================================================ */

/** Build a single opportunity card element. */
function buildCard(opp) {
  const deadlineText = formatDeadline(opp.deadline);
  const catClass = getCategoryClass(opp.category);

  const card = document.createElement('article');
  card.className = 'opp-card fade-in-up';
  card.dataset.category = opp.category;
  card.dataset.location = opp.location;
  card.dataset.deadline = opp.deadline;

  card.innerHTML = `
    <div class="card-header">
      <span class="card-category ${catClass}">${opp.category}</span>
      ${opp.featured ? '<span class="card-featured-badge">⭐ Featured</span>' : ''}
    </div>
    <div class="card-icon">${opp.icon}</div>
    <h3 class="card-title">${opp.title}</h3>
    <p class="card-desc">${opp.description}</p>
    <div class="card-meta">
      <span>🏛️ ${opp.org}</span>
      <span>💰 ${opp.amount}</span>
      <span>📍 ${opp.location}</span>
    </div>
    <div class="card-meta">
      <span>${deadlineText}</span>
    </div>
    <div class="card-actions">
      <a href="${opp.applyUrl}" class="btn-card-primary" target="_blank" rel="noopener">Apply Now</a>
      <button class="btn-card-secondary" onclick="alert('Opportunity saved! (Future feature)')">Save</button>
    </div>
  `;

  return card;
}

/** Render a set of opportunity cards into a container. */
function renderCards(container, opps) {
  container.innerHTML = '';
  if (!opps.length) {
    container.innerHTML = `
      <div class="no-results">
        <span>🔍</span>
        <h3>No opportunities found</h3>
        <p>Try adjusting your search terms or filters.</p>
      </div>`;
    return;
  }

  opps.forEach((opp, i) => {
    const card = buildCard(opp);
    card.style.animationDelay = `${i * 0.05}s`;
    container.appendChild(card);
  });

  observeFadeElements(container);
}

/* ============================================================
   INTERSECTION OBSERVER — fade-in-up animations
   ============================================================ */
function observeFadeElements(root = document) {
  const items = root.querySelectorAll('.fade-in-up:not(.visible)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

  items.forEach(el => observer.observe(el));
}

/* ============================================================
   STAT COUNTERS — Fixed with proper IntersectionObserver
   ============================================================ */
let countersStarted = false;

function initStatCounters() {
  if (countersStarted) return;
  const statEls = document.querySelectorAll('.stat-num[data-target]');
  if (!statEls.length) return;
  countersStarted = true;
  statEls.forEach(el => {
    const target = parseInt(el.dataset.target, 10);
    if (!isNaN(target)) animateCounter(el, target);
  });
}

function initStatObserver() {
  const statsSection = document.getElementById('statsSection');
  if (!statsSection) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      initStatCounters();
      observer.disconnect();
    }
  }, { threshold: 0.2 });

  observer.observe(statsSection);
}

/* ============================================================
   OPPORTUNITIES PAGE — search, filter & tabs
   ============================================================ */
function initOpportunities() {
  const grid          = document.getElementById('opportunitiesGrid');
  const featuredGrid  = document.getElementById('featuredGrid');
  const searchInput   = document.getElementById('searchInput');
  const filterCat     = document.getElementById('filterCategory');
  const filterLoc     = document.getElementById('filterLocation');
  const filterDeadline = document.getElementById('filterDeadline');
  const resetBtn      = document.getElementById('resetFilters');
  const resultsCount  = document.getElementById('resultsCount');
  const tabs          = document.querySelectorAll('.opp-tab');

  // Populate featured grid (home page) with featured items
  const featured = OPPORTUNITIES.filter(o => o.featured).slice(0, 3);
  if (featuredGrid) renderCards(featuredGrid, featured);

  // Populate full opportunities grid
  if (grid) {
    renderCards(grid, OPPORTUNITIES);
    if (resultsCount) resultsCount.textContent = `Showing all ${OPPORTUNITIES.length} opportunities`;
  }

  /** Apply filters and search. */
  function applyFilters(categoryOverride) {
    if (!grid) return;

    const query    = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const category = categoryOverride !== undefined ? categoryOverride : (filterCat ? filterCat.value : '');
    const location = filterLoc ? filterLoc.value : '';
    const days     = filterDeadline ? parseInt(filterDeadline.value, 10) : 0;
    const now      = new Date();

    const filtered = OPPORTUNITIES.filter(opp => {
      const matchQuery = !query || [opp.title, opp.org, opp.description, opp.category]
        .some(f => f.toLowerCase().includes(query));
      const matchCat = !category || opp.category === category;
      const matchLoc = !location || opp.location === location || opp.location === 'Global';

      let matchDeadline = true;
      if (days && opp.deadline !== 'Rolling') {
        const deadlineDate = new Date(opp.deadline);
        const diffDays = (deadlineDate - now) / (1000 * 60 * 60 * 24);
        matchDeadline = diffDays >= 0 && diffDays <= days;
      }

      return matchQuery && matchCat && matchLoc && matchDeadline;
    });

    renderCards(grid, filtered);
    if (resultsCount) {
      resultsCount.textContent = filtered.length === OPPORTUNITIES.length
        ? `Showing all ${filtered.length} opportunities`
        : `Showing ${filtered.length} of ${OPPORTUNITIES.length} opportunities`;
    }
  }

  // Attach filter event listeners
  if (searchInput) searchInput.addEventListener('input', debounce(() => applyFilters(), 260));
  if (filterCat)   filterCat.addEventListener('change', () => applyFilters());
  if (filterLoc)   filterLoc.addEventListener('change', () => applyFilters());
  if (filterDeadline) filterDeadline.addEventListener('change', () => applyFilters());

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (filterCat)   filterCat.value = '';
      if (filterLoc)   filterLoc.value = '';
      if (filterDeadline) filterDeadline.value = '';
      // Reset tabs
      tabs.forEach(t => t.classList.remove('active'));
      const allTab = document.querySelector('.opp-tab[data-cat=""]');
      if (allTab) allTab.classList.add('active');
      applyFilters('');
    });
  }

  // Category tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.cat;
      if (filterCat) filterCat.value = cat;
      applyFilters(cat);
    });
  });

  // Pre-filter from URL query param
  const urlParams = new URLSearchParams(window.location.search);
  const urlCat = urlParams.get('cat');
  if (urlCat && grid) {
    if (filterCat) filterCat.value = urlCat;
    tabs.forEach(t => {
      t.classList.toggle('active', t.dataset.cat === urlCat);
    });
    applyFilters(urlCat);
  }
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQs() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      faqItems.forEach(other => {
        if (other !== item) other.classList.remove('open');
      });

      // Toggle current
      item.classList.toggle('open', !isOpen);
    });
  });

  // Open first FAQ by default
  if (faqItems[0]) faqItems[0].classList.add('open');

  // FAQ search filter
  const faqSearch = document.getElementById('faqSearch');
  if (faqSearch) {
    faqSearch.addEventListener('input', debounce(() => {
      const query = faqSearch.value.toLowerCase().trim();
      faqItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = (!query || text.includes(query)) ? '' : 'none';
      });

      // Show/hide category headers
      document.querySelectorAll('.faq-category').forEach(cat => {
        const visibleItems = cat.querySelectorAll('.faq-item:not([style*="none"])');
        cat.style.display = visibleItems.length ? '' : 'none';
      });
    }, 200));
  }
}

/* ============================================================
   CONTACT FORM — frontend validation & mock submit
   ============================================================ */
function initContactForm() {
  const btn        = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');

  if (!btn) return;

  btn.addEventListener('click', () => {
    const fname   = document.getElementById('fname');
    const lname   = document.getElementById('lname');
    const email   = document.getElementById('email');
    const message = document.getElementById('message');
    const subject = document.getElementById('subject');

    if (!fname || !fname.value.trim()) { shake(fname); return; }
    if (!lname || !lname.value.trim()) { shake(lname); return; }
    if (!email || !email.value.trim() || !isValidEmail(email.value)) { shake(email); return; }
    if (subject && !subject.value) { shake(subject); return; }
    if (!message || !message.value.trim() || message.value.trim().length < 10) { shake(message); return; }

    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      btn.classList.add('hidden');
      if (successMsg) successMsg.classList.remove('hidden');
      [fname, lname, email, message].forEach(el => { if (el) el.value = ''; });
      if (subject) subject.value = '';
      const org = document.getElementById('org');
      if (org) org.value = '';
    }, 1200);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Shake animation for invalid field. */
function shake(el) {
  if (!el) return;
  el.style.borderColor = '#e05050';
  el.focus();
  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)' },
    { transform: 'translateX(0)' },
  ], { duration: 400, easing: 'ease-in-out' });
  setTimeout(() => { el.style.borderColor = ''; }, 1500);
}

/* ============================================================
   NEWSLETTER SIGNUP — footer & hero
   ============================================================ */
function initNewsletter() {
  // Footer newsletter
  const subscribeBtn = document.getElementById('footerSubscribe');
  const emailInput   = document.getElementById('footerEmail');
  const successMsg   = document.getElementById('newsletterSuccess');

  if (subscribeBtn && emailInput) {
    subscribeBtn.addEventListener('click', () => {
      if (!emailInput.value.trim() || !isValidEmail(emailInput.value)) {
        emailInput.style.borderColor = '#e05050';
        emailInput.focus();
        setTimeout(() => { emailInput.style.borderColor = ''; }, 1500);
        return;
      }
      subscribeBtn.textContent = '✓';
      subscribeBtn.disabled = true;
      emailInput.disabled = true;
      if (successMsg) successMsg.classList.remove('hidden');
      emailInput.value = '';
    });
  }

  // Hero newsletter (index page)
  const heroBtn   = document.getElementById('heroSubscribeBtn');
  const heroInput = document.getElementById('heroEmail');
  const heroSuccess = document.getElementById('heroNewsletterSuccess');

  if (heroBtn && heroInput) {
    heroBtn.addEventListener('click', () => {
      if (!heroInput.value.trim() || !isValidEmail(heroInput.value)) {
        heroInput.style.outline = '2px solid #e05050';
        heroInput.focus();
        setTimeout(() => { heroInput.style.outline = ''; }, 1500);
        return;
      }
      heroBtn.textContent = '✓ Subscribed!';
      heroBtn.disabled = true;
      heroInput.disabled = true;
      if (heroSuccess) heroSuccess.classList.remove('hidden');
      heroInput.value = '';
    });
  }
}

/* ============================================================
   NAVBAR — sticky shadow, mobile toggle, active link
   ============================================================ */
function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  if (!navbar) return;

  // Sticky shadow on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  // Mobile toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });
  }
}

/* ============================================================
   SCROLL ANIMATIONS — global fade-in-up triggers
   ============================================================ */
function initScrollAnimations() {
  // Observe all static fade elements already in the DOM
  observeFadeElements(document);
}

/* ============================================================
   ADD ANIMATION CLASSES to key static elements
   ============================================================ */
function addAnimationClasses() {
  const selectors = [
    '.testimonial-card',
    '.goal-card',
    '.audience-card',
    '.member-card',
    '.initiative-card',
    '.event-item',
    '.timeline-item',
    '.mig-item',
    '.contact-info-card',
    '.faq-item',
    '.section-header',
    '.intro-strip',
    '.vision-block',
    '.cta-banner-inner',
    '.step-card',
    '.value-card',
    '.team-card',
    '.benefit-card',
    '.tip-card',
    '.regional-card',
    '.category-card',
    '.partner-logo',
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      if (!el.classList.contains('fade-in-up')) {
        el.classList.add('fade-in-up');
      }
    });
  });
}

/* ============================================================
   INIT — entry point
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar behaviour (sticky shadow + mobile toggle)
  initNavbar();

  // 2. Render opportunity cards wherever grids exist on current page
  initOpportunities();

  // 3. FAQ accordion + search
  initFAQs();

  // 4. Contact form
  initContactForm();

  // 5. Newsletter forms
  initNewsletter();

  // 6. Add animation classes to static elements
  addAnimationClasses();

  // 7. Start scroll-triggered fade animations
  initScrollAnimations();

  // 8. Observe stats section for counter animation (index page)
  initStatObserver();

  console.info(
    '%cBridgeGrant v2.0 — Connecting Communities to Opportunity',
    'color:#0e6b6b;font-weight:700;font-size:14px;'
  );
});

/* ============================================================
   FUTURE SCALABILITY STUBS
   ============================================================ */

// [FUTURE] User authentication
// async function loginUser(email, password) { ... }
// async function registerUser(data) { ... }

// [FUTURE] Dynamic opportunity fetching
// async function fetchOpportunities(filters = {}) {
//   const params = new URLSearchParams(filters);
//   const res = await fetch(`/api/opportunities?${params}`);
//   return res.json();
// }

// [FUTURE] Admin dashboard data
// async function fetchAdminStats() {
//   const res = await fetch('/api/admin/stats', { headers: { Authorization: `Bearer ${token}` } });
//   return res.json();
// }

// [FUTURE] Submit opportunity (admin or partner)
// async function submitOpportunity(data) {
//   const res = await fetch('/api/opportunities', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(data),
//   });
//   return res.json();
// }