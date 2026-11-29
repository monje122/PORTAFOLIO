// Datos curados de los 14 proyectos (los enlaces se usan solo en el botón "Abrir" sin mostrarse en pantalla)
const PROJECTS = [
  {
    id: 'bombo75',
    title: 'Bombo 75',
    category: 'servicios',
    categoryLabel: 'App & Entretenimiento',
    description: 'Bombo digital de bingo 75 para Android en modo manual o automático, con narrador, cartones y detección de ganadores.',
    tags: ['Android App', 'Narrador', 'Tiempo Real'],
    url: 'http://bombo75.online/',
    accent: '#38bdf8',
    accent2: '#818cf8',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="32" cy="32" r="22" opacity="0.35"/>
      <circle cx="32" cy="32" r="14"/>
      <path d="M26 26h12l-6 14" stroke-width="2.8"/>
      <circle cx="48" cy="16" r="5" fill="currentColor" opacity="0.85"/>
    </svg>`
  },
  {
    id: 'tio-santorini',
    title: 'Tío Santorini',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    description: 'Menú digital de autor con navegación visual fluida y sistema de pedidos directos a WhatsApp sin fricción.',
    tags: ['Menú Digital', 'WhatsApp Pedidos', 'UI Editorial'],
    url: 'https://monje122.github.io/Tio-santorini/',
    accent: '#38bdf8',
    accent2: '#2dd4bf',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 48h36"/>
      <path d="M20 48V30a12 12 0 0 1 24 0v18"/>
      <path d="M16 30h32" opacity="0.5"/>
      <circle cx="32" cy="14" r="3" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'ferreteria-el-gocho',
    title: 'Ferretería El Gocho',
    category: 'comercio',
    categoryLabel: 'Comercio & Catálogo',
    description: 'Catálogo ferretero y de construcción con stock real, precios en Dólares y Bolívares y pedidos directos a WhatsApp.',
    tags: ['Catálogo Pro', 'USD / Bs', 'Stock Real'],
    url: 'https://monje122.github.io/ferreteria-el-gocho/',
    accent: '#fb923c',
    accent2: '#facc15',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M40 14a10 10 0 0 0-12 12L14 40a4 4 0 0 0 6 6l14-14a10 10 0 0 0 12-12l-6 6-4-4 6-6z"/>
      <path d="M22 18l8 8" opacity="0.55"/>
    </svg>`
  },
  {
    id: 'trigus',
    title: "Trigu's Bakery",
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    description: 'Panadería y repostería con menú digital interactivo, presentación apetitosa de productos y flujo ágil de delivery.',
    tags: ['Panadería', 'Menú Digital', 'Delivery'],
    url: 'https://monje122.github.io/trigus/',
    accent: '#f59e0b',
    accent2: '#fb7185',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 38c0-10 8-18 18-18s18 8 18 18c0 5-4 8-9 8H23c-5 0-9-3-9-8z"/>
      <path d="M24 22l4 10M32 20v12M40 22l-4 10" opacity="0.7"/>
    </svg>`
  },
  {
    id: 'riques',
    title: 'Riques Burger',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    description: 'Vitrina gourmet para hamburguesas smash y pollo crispy en pan brioche, optimizada para pedidos instantáneos.',
    tags: ['Smash Burgers', 'WhatsApp Directo', 'Diseño Visual'],
    url: 'https://monje122.github.io/riques/',
    accent: '#f43f5e',
    accent2: '#fb923c',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 28c0-9 8-14 18-14s18 5 18 14H14z"/>
      <path d="M12 34h40" stroke-width="3"/>
      <path d="M14 40c4 3 8-3 12 0s8-3 12 0 8-3 12 0"/>
      <path d="M15 46h34a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z"/>
    </svg>`
  },
  {
    id: 'gold-tire',
    title: 'Gold Tire 07',
    category: 'servicios',
    categoryLabel: 'Servicios Automotrices',
    description: 'Multiservicios automotrices especializado en cauchos, alineación, balanceo y montura con contacto inmediato.',
    tags: ['Automotriz', 'Servicios', 'Landing Pro'],
    url: 'https://monje122.github.io/GOLD-TIRE/',
    accent: '#eab308',
    accent2: '#f97316',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="32" cy="32" r="20"/>
      <circle cx="32" cy="32" r="9"/>
      <path d="M32 12v11M32 41v11M12 32h11M41 32h11" opacity="0.65"/>
      <circle cx="32" cy="32" r="3" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'green-spot',
    title: 'Green Spot',
    category: '3d',
    categoryLabel: 'Experiencia 3D',
    description: 'Edición editorial interactiva 3D donde la botella emerge de una explosión cítrica controlada mediante el scroll.',
    tags: ['Editorial 3D', 'Scroll Animado', 'Arte Cítrico'],
    url: 'https://monje122.github.io/green-spot/',
    accent: '#4ade80',
    accent2: '#facc15',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M27 12h10v6l5 8v24a4 4 0 0 1-4 4H26a4 4 0 0 1-4-4V26l5-8v-6z"/>
      <path d="M22 33h20" opacity="0.6"/>
      <circle cx="32" cy="41" r="4" fill="currentColor" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'fritz',
    title: 'FRITZ',
    category: '3d',
    categoryLabel: 'Scrollytelling 3D',
    description: 'Experiencia sensorial scrollytelling que presenta la línea completa de salsas con dinamismo e impacto visual.',
    tags: ['Scrollytelling', 'Sensorial', 'Motion Web'],
    url: 'https://monje122.github.io/fritz/',
    accent: '#facc15',
    accent2: '#ef4444',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M24 16h16l-2 32a6 6 0 0 1-12 0l-2-32z"/>
      <path d="M28 16l4-7 4 7"/>
      <path d="M25 28c4 3 10-3 14 0" opacity="0.75"/>
    </svg>`
  },
  {
    id: 'cool-cola',
    title: 'Cool Cola',
    category: 'comercio',
    categoryLabel: 'Distribución & Marca',
    description: 'Portal de ventas al mayor por bulto con solicitud de lista oficial de precios y mapa de cobertura por zonas.',
    tags: ['Ventas al Mayor', 'Cobertura', 'B2B'],
    url: 'https://monje122.github.io/cool-cola/',
    accent: '#38bdf8',
    accent2: '#ef4444',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="21" y="14" width="22" height="38" rx="6"/>
      <path d="M21 24h22M21 40h22" opacity="0.55"/>
      <circle cx="32" cy="32" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'market-poblado',
    title: 'Supermercado El Poblado',
    category: 'comercio',
    categoryLabel: 'E-Commerce',
    description: 'Tienda online completa enfocada en frescura, variedad y precios competitivos, integrada con panel de control.',
    tags: ['Tienda Online', 'Panel Admin', 'E-Commerce'],
    url: 'https://monje122.github.io/market-poblado/',
    accent: '#10b981',
    accent2: '#38bdf8',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M14 18h6l5 22h22l4-15H22"/>
      <circle cx="27" cy="48" r="3.5" fill="currentColor"/>
      <circle cx="44" cy="48" r="3.5" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'chi-forest',
    title: 'Chi Forest',
    category: '3d',
    categoryLabel: 'Showcase 3D',
    description: 'Exhibición interactiva de producto con lata 3D flotante, iluminación cuidada y estética minimalista contemporánea.',
    tags: ['Lata 3D Flotante', 'Showcase', 'Efectos 3D'],
    url: 'https://monje122.github.io/chi-forest/',
    accent: '#a78bfa',
    accent2: '#5eead4',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <g transform="rotate(-12 32 32)">
        <rect x="22" y="12" width="20" height="40" rx="5"/>
        <path d="M22 20h20M22 44h20" opacity="0.5"/>
        <path d="M28 32c2-4 6-4 8 0s6 4 0 0" opacity="0.8"/>
      </g>
    </svg>`
  },
  {
    id: 'bingo-andino-75',
    title: 'Bingo Andino 75',
    category: 'servicios',
    categoryLabel: 'Sorteos en Vivo',
    description: 'Plataforma web de sorteos en vivo de bingo 75 con dinámica en tiempo real y experiencia ágil para jugadores.',
    tags: ['Bingo 75', 'Sorteos en Vivo', 'Tiempo Real'],
    url: 'https://bingoandino75.com/',
    accent: '#22d3ee',
    accent2: '#3b82f6',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="32" cy="32" r="20"/>
      <circle cx="32" cy="32" r="11" opacity="0.5"/>
      <path d="M25 25h14l-7 15" stroke-width="2.6"/>
      <circle cx="48" cy="18" r="4" fill="currentColor"/>
    </svg>`
  },
  {
    id: 'ferreteria-calimioyo',
    title: 'Ferretería Calimioyo',
    category: 'comercio',
    categoryLabel: 'Comercio & Ferretería',
    description: 'Ferretería en El Prado, Valencia: herramientas, insumos y materiales de construcción en un catálogo web moderno.',
    tags: ['Herramientas', 'Construcción', 'Catálogo Web'],
    url: 'https://ferreteriacalimioyo.com/',
    accent: '#f97316',
    accent2: '#eab308',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M16 44L40 20"/>
      <path d="M35 15l14 14-6 6-14-14z"/>
      <path d="M20 20l24 24" opacity="0.55"/>
    </svg>`
  },
  {
    id: 'casa-bingos',
    title: 'Casa Bingos',
    category: 'servicios',
    categoryLabel: 'Plataforma & Bingo',
    description: 'Portal de entretenimiento y bingo en línea diseñado con acceso directo, interfaz limpia y navegación rápida.',
    tags: ['Entretenimiento', 'Bingo Online', 'Web App'],
    url: 'https://casabingosb.online/',
    accent: '#c084fc',
    accent2: '#38bdf8',
    icon: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <rect x="14" y="16" width="36" height="34" rx="6"/>
      <path d="M14 27h36M26 16v34M38 16v34" opacity="0.55"/>
      <circle cx="32" cy="33" r="4" fill="currentColor"/>
    </svg>`
  }
];

const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const scrollProgress = document.getElementById('scrollProgress');
const themeToggle = document.getElementById('themeToggle');
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');
const heroOrbitCard = document.getElementById('heroOrbitCard');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function renderProjects() {
  const fragment = document.createDocumentFragment();

  PROJECTS.forEach((project, idx) => {
    const numberLabel = String(idx + 1).padStart(2, '0');
    const card = document.createElement('article');
    card.className = 'project-card reveal-up';
    card.dataset.category = project.category;
    card.dataset.tilt = 'true';
    card.dataset.delay = String((idx % 3) * 80);
    card.style.setProperty('--card-accent', project.accent);
    card.style.setProperty('--card-accent-2', project.accent2);

    card.innerHTML = `
      <div class="card-visual">
        <div class="card-visual__grid" aria-hidden="true"></div>
        <div class="card-visual__orb" aria-hidden="true"></div>
        <div class="card-visual__top">
          <span class="card-index">${numberLabel}</span>
          <span class="card-cat">${project.categoryLabel}</span>
        </div>
        <div class="card-visual__svg" aria-hidden="true">${project.icon}</div>
      </div>

      <div class="card-body">
        <h3 class="card-title">${project.title}</h3>
        <p class="card-desc">${project.description}</p>
        <div class="card-tags">
          ${project.tags.map((tag) => `<span class="card-tag">${tag}</span>`).join('')}
        </div>
        <div class="card-footer">
          <span class="card-status">
            <span class="card-status__dot" aria-hidden="true"></span>
            En línea
          </span>
          <a
            href="${project.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="open-btn magnetic"
            data-magnetic="0.22"
            aria-label="Abrir ${project.title}"
          >
            <span>Abrir</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="7 7 17 7 17 17"></polyline>
            </svg>
          </a>
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  projectsGrid.appendChild(fragment);
}

// Filtros por categoría con entrada escalonada
function setupFilters() {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const cards = projectsGrid.querySelectorAll('.project-card');
      let visibleIndex = 0;

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.classList.remove('is-hidden');
          card.classList.remove('is-visible');
          const delay = (visibleIndex % 3) * 70;
          visibleIndex += 1;
          setTimeout(() => card.classList.add('is-visible'), delay);
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

// Observador de intersección para animar elementos al hacer scroll
function setupScrollReveal() {
  const elements = document.querySelectorAll('.reveal-up');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

// Contadores animados en el Hero
function setupCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    if (prefersReducedMotion) {
      counter.textContent = String(target);
      return;
    }

    let current = 0;
    const duration = 900;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.round(eased * target);
      counter.textContent = String(current);
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

// Efecto 3D Tilt + Spotlight radial + Botones Magnéticos
function setupPointerEffects() {
  if (prefersReducedMotion || !supportsHover) return;

  // Tilt y spotlight en tarjetas
  const tiltTargets = document.querySelectorAll('[data-tilt], #heroOrbitCard');
  tiltTargets.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -8;
      const ry = ((x / rect.width) - 0.5) * 8;

      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    });

    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });

  // Botones magnéticos
  const magnetics = document.querySelectorAll('.magnetic');
  magnetics.forEach((btn) => {
    const strength = Number(btn.dataset.magnetic || 0.22);
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });

  // Cursor personalizado suave
  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    document.body.classList.add('cursor-active');
    cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
  });

  document.addEventListener('mouseleave', () => {
    document.body.classList.remove('cursor-active');
  });

  const interactiveSelector = 'a, button, .project-card, .filter-btn';
  document.addEventListener('pointerover', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.add('cursor-hover');
    }
  });
  document.addEventListener('pointerout', (e) => {
    if (e.target.closest(interactiveSelector)) {
      document.body.classList.remove('cursor-hover');
    }
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
    requestAnimationFrame(animateCursor);
  }
  requestAnimationFrame(animateCursor);
}

// Barra de progreso de scroll
function setupScrollProgress() {
  const update = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(Math.max(ratio, 0), 1)})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// Alternar tema claro/oscuro con persistencia y color de barra móvil
function setupTheme() {
  const themeColorMeta = document.getElementById('themeColorMeta');
  const applyMetaColor = (theme) => {
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'light' ? '#f4f6fb' : '#06070b');
    }
  };

  const saved = localStorage.getItem('portfolio_theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    applyMetaColor('light');
  }

  themeToggle.addEventListener('click', () => {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('portfolio_theme', 'dark');
      applyMetaColor('dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('portfolio_theme', 'light');
      applyMetaColor('light');
    }
  });
}

// Fondo interactivo de partículas conectadas en Canvas (optimizado para móvil)
function setupBackgroundCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let lastWidth = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let rafId = 0;
  const pointer = { x: -9999, y: -9999 };

  function buildParticles() {
    const isMobile = width < 768;
    const maxCount = isMobile ? 22 : 58;
    const count = Math.min(Math.floor((width * height) / 26000), maxCount);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8
    }));
  }

  function resize() {
    const newWidth = window.innerWidth;
    const newHeight = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = newWidth;
    height = newHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // En Android/iPhone la barra de direcciones cambia solo el alto al hacer scroll;
    // evitamos reiniciar las partículas si el ancho no cambió.
    if (Math.abs(newWidth - lastWidth) > 20 || particles.length === 0) {
      lastWidth = newWidth;
      buildParticles();
    } else {
      particles.forEach((p) => {
        if (p.x > width) p.x = width * Math.random();
        if (p.y > height) p.y = height * Math.random();
      });
    }
  }

  window.addEventListener('resize', resize);
  if (supportsHover) {
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });
  }

  resize();

  function frame() {
    if (document.hidden) {
      rafId = 0;
      return;
    }

    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(148, 163, 184, 0.28)';
    const lineBase = isLight ? '37, 99, 235' : '94, 234, 212';
    const maxDist = width < 768 ? 105 : 130;

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      // Conexiones suaves entre partículas cercanas
      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.14;
          ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Atracción sutil cerca del cursor (solo dispositivos con puntero fino)
      if (supportsHover) {
        const mdx = p.x - pointer.x;
        const mdy = p.y - pointer.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          const alpha = (1 - mdist / 160) * 0.24;
          ctx.strokeStyle = `rgba(${lineBase}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !rafId) {
      rafId = requestAnimationFrame(frame);
    }
  });

  rafId = requestAnimationFrame(frame);
}

// Inicialización
document.documentElement.classList.remove('no-js');
renderProjects();
setupFilters();
setupScrollReveal();
setupCounters();
setupPointerEffects();
setupScrollProgress();
setupTheme();
setupBackgroundCanvas();
