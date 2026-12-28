/* ==========================================================================
   INGRAA STUDIO — Interactive Art Account & Architecture Interface
   ========================================================================== */

(() => {
  'use strict';

  const ARTWORKS = [
    {
      id: 'ig-001',
      code: 'IG-001',
      title: 'Quiet Fracture',
      category: 'relief',
      categoryLabel: 'Relief & Plaster',
      year: '2026',
      medium: 'Carved lime plaster & raw charcoal pigment',
      dimensions: '140 × 112 × 6 cm',
      edition: 'Unique Original',
      image: 'assets/art-hero.jpg',
      alt: 'Quiet Fracture — Carved white plaster and matte charcoal bas-relief sculpture by INGRAA STUDIO',
      span: 'tall',
      aspect: '4-5',
      note: 'Two opposing geometries—one chalk-white and arched, one velvety black and recessed—negotiate a silent boundary where directional light becomes part of the composition.'
    },
    {
      id: 'ig-002',
      code: 'IG-002',
      title: 'Horizon Index IV',
      category: 'ink',
      categoryLabel: 'Ink & Charcoal',
      year: '2026',
      medium: 'Compressed charcoal & graphite wash on raw linen',
      dimensions: '120 × 160 cm',
      edition: 'Unique Original',
      image: 'assets/art-charcoal-horizon.jpg',
      alt: 'Horizon Index IV — Minimalist charcoal drawing on raw pale linen with vertical monolith shadow',
      span: 'wide',
      aspect: '4-3',
      note: 'An atmospheric study reducing landscape to a single breath of horizon and one upright shadow. Crafted in layered dry charcoal rubbed directly into unprimed linen.'
    },
    {
      id: 'ig-003',
      code: 'IG-003',
      title: 'Folded Silence',
      category: 'relief',
      categoryLabel: 'Relief & Plaster',
      year: '2025',
      medium: 'Hand-cast matte gypsum plaster relief',
      dimensions: '90 × 90 × 7 cm',
      edition: 'Edition of 3 + 1 AP',
      image: 'assets/art-plaster-fold.jpg',
      alt: 'Folded Silence — Minimalist folded white plaster geometric wall sculpture',
      span: 'square',
      aspect: '1-1',
      note: 'Sharp architectural pleats cast velvety tonal gradients that shift across the day as ambient room light moves from cool morning haze to warm dusk.'
    },
    {
      id: 'ig-004',
      code: 'IG-004',
      title: 'Obsidian Vessel',
      category: 'monolith',
      categoryLabel: 'Monoliths',
      year: '2026',
      medium: 'Honed black basalt on cast mineral plinth',
      dimensions: '68 × 32 × 32 cm',
      edition: 'Unique Sculpture',
      image: 'assets/art-obsidian-form.jpg',
      alt: 'Obsidian Vessel — Carved matte black basalt abstract monolith resting on pale concrete plinth',
      span: 'offset',
      aspect: '3-4',
      note: 'Hand-honed basalt absorbs surrounding room light, leaving only one razor-thin silver edge to register the sculpture’s mass in space.'
    },
    {
      id: 'ig-005',
      code: 'IG-005',
      title: 'Ascent in Shadow',
      category: 'photo',
      categoryLabel: 'Photography',
      year: '2025',
      medium: 'Archival silver gelatin print on baryta fiber',
      dimensions: '100 × 75 cm',
      edition: 'Edition of 10',
      image: 'assets/art-photo-stair.jpg',
      alt: 'Ascent in Shadow — Silver gelatin black and white photograph of a spiral concrete staircase and sunbeam',
      span: 'portrait',
      aspect: '3-4',
      note: 'A single geometric slice of midday sunlight bisects a concrete helix. Shot on medium-format monochrome film and darkroom printed.'
    },
    {
      id: 'ig-006',
      code: 'IG-006',
      title: 'Monolith Gesture',
      category: 'ink',
      categoryLabel: 'Ink & Charcoal',
      year: '2026',
      medium: 'Sumi ink & dry carbon on 640gsm cotton rag',
      dimensions: '110 × 82 cm',
      edition: 'Unique Original',
      image: 'assets/art-ink-void.jpg',
      alt: 'Monolith Gesture — Expressive minimalist black sumi ink brushstroke forming an open monolith on cotton paper',
      span: 'feature',
      aspect: '4-5',
      note: 'Executed in a single breath using a broad architectural hake brush. The negative white space functions as load-bearing structure.'
    }
  ];

  const ARCH_PROJECTS = [
    {
      id: 'ar-01',
      index: '01',
      code: 'AR-01',
      title: 'House of Silence',
      shortTitle: 'House of Silence',
      typology: 'Private Residence',
      status: 'Concept',
      area: '640 m²',
      year: '2026',
      location: 'Alibaug, IN',
      structure: 'Post-tensioned Concrete',
      coords: '18.6414° N · 72.8722° E',
      image: 'assets/arch-house-silence.jpg',
      crop: 'full',
      alt: 'House of Silence — Minimalist cantilevered poured concrete residence over reflecting pool',
      brief: 'Board-formed concrete planes cantilever over a mirror-dark reflecting basin, framing the morning horizon while dissolving interior boundaries through a single uninterrupted shadow line.',
      materials: [
        { name: 'Board Concrete', tone: '#555558' },
        { name: 'Basalt Water Basin', tone: '#141416' },
        { name: 'Brushed Steel', tone: '#b9b9bf' },
        { name: 'Lime Plaster', tone: '#ececef' }
      ],
      cadSvg: `
        <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="currentColor" stroke-opacity="0.88" stroke-width="1.2">
            <line x1="60" y1="355" x2="740" y2="355" stroke-dasharray="6 4" />
            <rect x="130" y="185" width="540" height="32" />
            <rect x="180" y="217" width="380" height="138" />
            <rect x="240" y="140" width="230" height="45" />
            <line x1="560" y1="217" x2="560" y2="355" stroke-opacity="0.5" />
            <line x1="340" y1="217" x2="340" y2="355" stroke-opacity="0.45" />
            <rect x="110" y="355" width="580" height="22" stroke-opacity="0.6" />
          </g>
          <g stroke="currentColor" stroke-opacity="0.45" stroke-width="0.8">
            <line x1="130" y1="110" x2="130" y2="395" />
            <line x1="670" y1="110" x2="670" y2="395" />
            <line x1="130" y1="118" x2="670" y2="118" />
            <circle cx="130" cy="118" r="2.5" fill="currentColor" />
            <circle cx="670" cy="118" r="2.5" fill="currentColor" />
          </g>
          <g fill="currentColor" fill-opacity="0.8" font-family="monospace" font-size="11" letter-spacing="2">
            <text x="348" y="106">24.80 M SPAN</text>
            <text x="688" y="206">+6.40 M</text>
            <text x="688" y="359">±0.00 DATUM</text>
            <text x="184" y="242" fill-opacity="0.55">LIVING VOID · DOUBLE HEIGHT</text>
            <text x="248" y="166" fill-opacity="0.55">UPPER GALLERY</text>
          </g>
        </svg>`
    },
    {
      id: 'ar-02',
      index: '02',
      code: 'AR-02',
      title: 'Monolith Pavilion',
      shortTitle: 'Monolith Pavilion',
      typology: 'Cultural Exhibition Space',
      status: 'In Design',
      area: '420 m²',
      year: '2026',
      location: 'Bengaluru, IN',
      structure: 'Monolithic Poured Wall',
      coords: '12.9716° N · 77.5946° E',
      image: 'assets/arch-monolith-pavilion.jpg',
      crop: 'full',
      alt: 'Monolith Pavilion — Concrete gallery pavilion illuminated by a razor-thin vertical skylight slit',
      brief: 'A meditative chamber carved from poured mineral concrete. A single vertical light aperture tracks solar progression across a mirror-honed stone floor—turning time into architecture.',
      materials: [
        { name: 'Cast Concrete', tone: '#68686d' },
        { name: 'Honed Black Slate', tone: '#19191c' },
        { name: 'Anodized Aluminum', tone: '#a2a2a8' },
        { name: 'Acoustic Felt', tone: '#d7d7dc' }
      ],
      cadSvg: `
        <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="currentColor" stroke-opacity="0.88" stroke-width="1.25">
            <rect x="160" y="96" width="480" height="270" />
            <line x1="392" y1="96" x2="392" y2="366" />
            <line x1="408" y1="96" x2="408" y2="366" />
            <polygon points="392,96 408,96 456,366 344,366" fill="currentColor" fill-opacity="0.08" stroke-dasharray="4 4" />
            <line x1="90" y1="366" x2="710" y2="366" />
          </g>
          <g stroke="currentColor" stroke-opacity="0.4" stroke-width="0.8">
            <line x1="160" y1="74" x2="640" y2="74" />
            <line x1="160" y1="68" x2="160" y2="90" />
            <line x1="640" y1="68" x2="640" y2="90" />
            <line x1="392" y1="390" x2="408" y2="390" />
          </g>
          <g fill="currentColor" fill-opacity="0.82" font-family="monospace" font-size="11" letter-spacing="2">
            <text x="342" y="62">18.00 M CHAMBER</text>
            <text x="418" y="218" fill-opacity="0.65">0.42 M LIGHT SLIT</text>
            <text x="334" y="410">REFLECTIVE DATUM</text>
          </g>
        </svg>`
    },
    {
      id: 'ar-03',
      index: '03',
      code: 'AR-03',
      title: 'Cantilever Court',
      shortTitle: 'Cantilever Court',
      typology: 'Private Atelier & Archive',
      status: 'Study',
      area: '310 m²',
      year: '2025',
      location: 'Goa, IN',
      structure: 'Steel-Core Cantilever',
      coords: '15.2993° N · 74.1240° E',
      image: 'assets/arch-house-silence.jpg',
      crop: 'detail',
      alt: 'Cantilever Court — Close architectural study of concrete overhang and crisp diagonal shadow lines',
      brief: 'Focusing strictly on structural edge and overhang, this working studio elevates an archive room above a quiet stone court to shield delicate cotton-rag works from harsh glare.',
      materials: [
        { name: 'Architectural Concrete', tone: '#78787e' },
        { name: 'Blackened Steel', tone: '#212124' },
        { name: 'Matte Terrazzo', tone: '#c9c9cf' }
      ],
      cadSvg: `
        <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="currentColor" stroke-opacity="0.88" stroke-width="1.2">
            <rect x="140" y="160" width="520" height="44" />
            <rect x="140" y="204" width="220" height="156" />
            <line x1="360" y1="204" x2="660" y2="204" stroke-width="2" />
            <line x1="360" y1="360" x2="720" y2="360" stroke-dasharray="5 5" />
            <line x1="590" y1="204" x2="490" y2="360" stroke-opacity="0.4" stroke-dasharray="4 4" />
          </g>
          <g fill="currentColor" fill-opacity="0.8" font-family="monospace" font-size="11" letter-spacing="2">
            <text x="415" y="148">9.20 M FREE CANTILEVER</text>
            <text x="158" y="286" fill-opacity="0.6">CORE / VAULT</text>
            <text x="485" y="344" fill-opacity="0.6">SHADED COURT</text>
          </g>
        </svg>`
    },
    {
      id: 'ar-04',
      index: '04',
      code: 'AR-04',
      title: 'Void Sanctuary',
      shortTitle: 'Void Sanctuary',
      typology: 'Acoustic Meditation Hall',
      status: 'Conceptual',
      area: '280 m²',
      year: '2026',
      location: 'Jaipur, IN',
      structure: 'Load-bearing Monolith',
      coords: '26.9124° N · 75.7873° E',
      image: 'assets/arch-monolith-pavilion.jpg',
      crop: 'void',
      alt: 'Void Sanctuary — Interior perspective study of dark stone floor and towering concrete silence',
      brief: 'Conceived without ornament or window frames, the Sanctuary reduces spatial perception to pure echo, cool stone underfoot, and diffused indirect light reflected off deep matte plaster.',
      materials: [
        { name: 'Micro-cement', tone: '#444448' },
        { name: 'Carbon Basalt', tone: '#0d0d0f' },
        { name: 'Raw Plaster', tone: '#e2e2e6' }
      ],
      cadSvg: `
        <svg viewBox="0 0 800 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="currentColor" stroke-opacity="0.86" stroke-width="1.2">
            <rect x="210" y="92" width="380" height="284" />
            <rect x="274" y="138" width="252" height="192" stroke-opacity="0.55" />
            <line x1="210" y1="92" x2="274" y2="138" stroke-opacity="0.45" />
            <line x1="590" y1="92" x2="526" y2="138" stroke-opacity="0.45" />
            <line x1="210" y1="376" x2="274" y2="330" stroke-opacity="0.45" />
            <line x1="590" y1="376" x2="526" y2="330" stroke-opacity="0.45" />
            <circle cx="400" cy="234" r="36" stroke-dasharray="4 4" />
          </g>
          <g fill="currentColor" fill-opacity="0.8" font-family="monospace" font-size="11" letter-spacing="2">
            <text x="330" y="76">PLAN · AXIAL SYMMETRY</text>
            <text x="352" y="238" fill-opacity="0.7">OCULUS</text>
            <text x="332" y="404">14.00 × 14.00 M</text>
          </g>
        </svg>`
    }
  ];

  // State
  const STORAGE_SAVED = 'ingraa_saved_ids';
  const STORAGE_THEME = 'ingraa_theme';

  let savedIds = loadSavedIds();
  let activeFilter = 'all';
  let activeView = 'plates';
  let activeLightboxIndex = 0;
  let activeArchIndex = 0;
  let activeArchMode = 'visual';
  let toastTimer = null;

  // DOM References
  const htmlEl = document.documentElement;
  const siteHeader = document.getElementById('siteHeader');
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const liveClock = document.getElementById('liveClock');

  const galleryStage = document.getElementById('galleryStage');
  const emptySavedState = document.getElementById('emptySavedState');
  const savedCountEl = document.getElementById('savedCount');
  const resetFilterBtn = document.getElementById('resetFilterBtn');

  const archTabs = document.getElementById('archTabs');
  const archIndexCards = document.getElementById('archIndexCards');
  const archViewport = document.getElementById('archViewport');
  const archImage = document.getElementById('archImage');
  const cadOverlay = document.getElementById('cadOverlay');
  const archHudCode = document.getElementById('archHudCode');
  const archCoords = document.getElementById('archCoords');
  const archNumber = document.getElementById('archNumber');
  const archStatus = document.getElementById('archStatus');
  const archTitle = document.getElementById('archTitle');
  const archTypology = document.getElementById('archTypology');
  const archBrief = document.getElementById('archBrief');
  const specArea = document.getElementById('specArea');
  const specYear = document.getElementById('specYear');
  const specLocation = document.getElementById('specLocation');
  const specStructure = document.getElementById('specStructure');
  const archSwatches = document.getElementById('archSwatches');
  const solarSlider = document.getElementById('solarSlider');
  const solarTimeLabel = document.getElementById('solarTimeLabel');
  const solarStats = document.getElementById('solarStats');
  const solarBeam = document.getElementById('solarBeam');
  const solarVignette = document.getElementById('solarVignette');

  const lightboxModal = document.getElementById('lightboxModal');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lbCode = document.getElementById('lbCode');
  const lbTitle = document.getElementById('lightboxTitle');
  const lbCategory = document.getElementById('lbCategory');
  const lbNote = document.getElementById('lbNote');
  const lbMedium = document.getElementById('lbMedium');
  const lbDimensions = document.getElementById('lbDimensions');
  const lbEdition = document.getElementById('lbEdition');
  const lbYear = document.getElementById('lbYear');
  const lbSaveBtn = document.getElementById('lbSaveBtn');
  const lbSaveText = document.getElementById('lbSaveText');
  const lbPrevBtn = document.getElementById('lbPrevBtn');
  const lbNextBtn = document.getElementById('lbNextBtn');
  const lbInquireBtn = document.getElementById('lbInquireBtn');

  const inquiryDrawer = document.getElementById('inquiryDrawer');
  const inquiryForm = document.getElementById('inquiryForm');
  const inquirySuccess = document.getElementById('inquirySuccess');
  const inqDiscipline = document.getElementById('inqDiscipline');
  const inqReference = document.getElementById('inqReference');
  const formError = document.getElementById('formError');
  const glassToast = document.getElementById('glassToast');

  // Helpers
  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedIds));
    } catch {
      // Ignore storage restrictions
    }
  }

  function showToast(message) {
    glassToast.textContent = message;
    glassToast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      glassToast.hidden = true;
    }, 2600);
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  // Theme Init & Toggle
  const storedTheme = (() => {
    try {
      return localStorage.getItem(STORAGE_THEME);
    } catch {
      return null;
    }
  })();

  if (storedTheme === 'alabaster' || storedTheme === 'obsidian') {
    htmlEl.dataset.theme = storedTheme;
  }

  themeToggle.addEventListener('click', () => {
    const next = htmlEl.dataset.theme === 'obsidian' ? 'alabaster' : 'obsidian';
    htmlEl.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_THEME, next);
    } catch {
      // Ignore
    }
    showToast(next === 'alabaster' ? 'Alabaster Light Theme' : 'Obsidian Dark Theme');
  });

  // Live Studio Clock
  function updateClock() {
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kolkata'
      }).format(new Date());
      liveClock.textContent = `${formatted} IST`;
    } catch {
      const d = new Date();
      liveClock.textContent = `${pad2(d.getHours())}:${pad2(d.getMinutes())} IST`;
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Floating Nav Scroll State & Active Section Spy
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = ['collection', 'studio', 'architecture']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === entry.target.id);
          });
        }
      });
    }, { rootMargin: '-38% 0px -48% 0px' });

    observedSections.forEach((sec) => spy.observe(sec));
  }

  // Mobile Menu
  mobileMenuBtn.addEventListener('click', () => {
    const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
    mobileDrawer.hidden = expanded;
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Art Collection Rendering
  function updateSavedCounter() {
    savedCountEl.textContent = pad2(savedIds.length);
  }

  function toggleSave(artId) {
    const exists = savedIds.includes(artId);
    if (exists) {
      savedIds = savedIds.filter((id) => id !== artId);
      showToast('Removed from saved collection');
    } else {
      savedIds = [...savedIds, artId];
      showToast('Saved to your viewing list');
    }
    persistSavedIds();
    updateSavedCounter();
    renderGallery();
    if (!lightboxModal.hidden) {
      syncLightboxSaveState();
    }
  }

  function getFilteredArtworks() {
    if (activeFilter === 'all') return ARTWORKS;
    if (activeFilter === 'saved') {
      return ARTWORKS.filter((item) => savedIds.includes(item.id));
    }
    return ARTWORKS.filter((item) => item.category === activeFilter);
  }

  function renderGallery() {
    const items = getFilteredArtworks();
    galleryStage.classList.toggle('view-plates', activeView === 'plates');
    galleryStage.classList.toggle('view-grid', activeView === 'grid');

    if (items.length === 0) {
      galleryStage.innerHTML = '';
      emptySavedState.hidden = false;
      return;
    }

    emptySavedState.hidden = true;
    galleryStage.innerHTML = items.map((art) => {
      const idx = ARTWORKS.findIndex((a) => a.id === art.id);
      const isSaved = savedIds.includes(art.id);
      return `
        <article class="art-card" data-open-art="${idx}" data-span="${art.span}" data-aspect="${art.aspect}" tabindex="0" role="button" aria-label="Open ${art.title} (${art.code})">
          <div class="art-img-box">
            <img src="${art.image}" alt="${art.alt}" loading="lazy" />
            <button type="button" class="card-save-btn ${isSaved ? 'is-saved' : ''}" data-save-id="${art.id}" aria-label="${isSaved ? 'Remove bookmark for' : 'Bookmark'} ${art.title}" aria-pressed="${isSaved}">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6">
                <path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1Z" />
              </svg>
            </button>
          </div>
          <div class="art-card-meta">
            <div>
              <span class="mono-micro">${art.code} · ${art.year}</span>
              <h3>${art.title}</h3>
            </div>
            <span class="art-card-sub">${art.categoryLabel}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  // Event delegation for Gallery & Hero Inspect
  document.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-id]');
    if (saveBtn) {
      e.stopPropagation();
      toggleSave(saveBtn.dataset.saveId);
      return;
    }

    const artTrigger = e.target.closest('[data-open-art]');
    if (artTrigger) {
      const idx = Number(artTrigger.dataset.openArt);
      openLightbox(idx);
    }
  });

  galleryStage.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('art-card')) {
      e.preventDefault();
      openLightbox(Number(e.target.dataset.openArt));
    }
  });

  // View Switcher (Editorial Plates vs. Account Grid)
  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = btn.dataset.view;
      document.querySelectorAll('.view-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderGallery();
    });
  });

  // Category Filters
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      activeFilter = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.toggle('is-active', p === pill);
      });
      renderGallery();
    });
  });

  resetFilterBtn.addEventListener('click', () => {
    activeFilter = 'all';
    document.querySelectorAll('.filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.filter === 'all');
    });
    renderGallery();
  });

  // Lightbox Logic
  function syncLightboxSaveState() {
    const art = ARTWORKS[activeLightboxIndex];
    const isSaved = savedIds.includes(art.id);
    lbSaveBtn.classList.toggle('is-saved', isSaved);
    lbSaveBtn.setAttribute('aria-pressed', String(isSaved));
    lbSaveText.textContent = isSaved ? 'Saved' : 'Save';
  }

  function renderLightbox() {
    const art = ARTWORKS[activeLightboxIndex];
    lightboxImg.src = art.image;
    lightboxImg.alt = art.alt;
    lbCode.textContent = art.code;
    lbTitle.textContent = art.title;
    lbCategory.textContent = art.categoryLabel;
    lbNote.textContent = art.note;
    lbMedium.textContent = art.medium;
    lbDimensions.textContent = art.dimensions;
    lbEdition.textContent = art.edition;
    lbYear.textContent = art.year;
    syncLightboxSaveState();
  }

  function openLightbox(index) {
    activeLightboxIndex = (index + ARTWORKS.length) % ARTWORKS.length;
    renderLightbox();
    lightboxModal.hidden = false;
    document.body.classList.add('modal-open');
    closeLightboxBtn.focus();
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  lbPrevBtn.addEventListener('click', () => {
    activeLightboxIndex = (activeLightboxIndex - 1 + ARTWORKS.length) % ARTWORKS.length;
    renderLightbox();
  });

  lbNextBtn.addEventListener('click', () => {
    activeLightboxIndex = (activeLightboxIndex + 1) % ARTWORKS.length;
    renderLightbox();
  });

  lbSaveBtn.addEventListener('click', () => {
    toggleSave(ARTWORKS[activeLightboxIndex].id);
  });

  lbInquireBtn.addEventListener('click', () => {
    const art = ARTWORKS[activeLightboxIndex];
    closeLightbox();
    openInquiry('Art Acquisition', `${art.code} · ${art.title}`);
  });

  // ==================== ARCHITECTURE INTERFACE ====================
  function renderArchNav() {
    archTabs.innerHTML = ARCH_PROJECTS.map((proj, i) => `
      <button type="button" class="arch-tab ${i === activeArchIndex ? 'is-active' : ''}" data-arch-index="${i}" role="tab" aria-selected="${i === activeArchIndex}">
        <span>${proj.index}</span>${proj.shortTitle}
      </button>
    `).join('');

    archIndexCards.innerHTML = ARCH_PROJECTS.map((proj, i) => `
      <button type="button" class="arch-mini-card ${i === activeArchIndex ? 'is-active' : ''}" data-arch-index="${i}">
        <span class="mono-micro">${proj.code} · ${proj.year}</span>
        <h4>${proj.title}</h4>
        <p>${proj.typology} · ${proj.area}</p>
      </button>
    `).join('');
  }

  function renderArchProject() {
    const proj = ARCH_PROJECTS[activeArchIndex];
    archImage.src = proj.image;
    archImage.alt = proj.alt;
    archViewport.dataset.crop = proj.crop;
    archViewport.dataset.mode = activeArchMode;
    cadOverlay.innerHTML = proj.cadSvg;

    const modeLabel = activeArchMode === 'cad' ? 'CAD ELEVATION' : activeArchMode === 'matrix' ? 'GRID MATRIX' : 'PHOTO STUDY';
    archHudCode.textContent = `${proj.code} · ${modeLabel}`;
    archCoords.textContent = proj.coords;
    archNumber.textContent = `STUDY ${proj.index} / ${pad2(ARCH_PROJECTS.length)}`;
    archStatus.textContent = proj.status;
    archTitle.textContent = proj.title;
    archTypology.textContent = proj.typology;
    archBrief.textContent = proj.brief;
    specArea.textContent = proj.area;
    specYear.textContent = proj.year;
    specLocation.textContent = proj.location;
    specStructure.textContent = proj.structure;

    archSwatches.innerHTML = proj.materials.map((m) => `
      <span class="swatch-chip">
        <span class="swatch-dot" style="background:${m.tone};"></span>
        ${m.name}
      </span>
    `).join('');

    renderArchNav();
  }

  document.addEventListener('click', (e) => {
    const archBtn = e.target.closest('[data-arch-index]');
    if (archBtn) {
      activeArchIndex = Number(archBtn.dataset.archIndex);
      renderArchProject();
    }
  });

  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeArchMode = btn.dataset.archMode;
      document.querySelectorAll('.mode-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderArchProject();
    });
  });

  // Interactive Solar Angle / Shadow Study
  function updateSolarStudy() {
    const val = parseFloat(solarSlider.value); // 6.0 to 20.0
    const hours = Math.floor(val);
    const mins = val % 1 === 0.5 ? '30' : '00';
    solarTimeLabel.textContent = `${pad2(hours)}:${mins} IST`;

    // Normalize 0..1 across day
    const t = (val - 6) / 14;
    const alt = Math.round(Math.max(6, Math.sin(t * Math.PI) * 74));
    const az = Math.round(78 + t * 184);
    solarStats.textContent = `ALT ${alt}° · AZ ${az}°`;

    const beamX = Math.round(t * 100);
    const beamOpacity = (0.14 + Math.sin(t * Math.PI) * 0.34).toFixed(2);
    const angle = Math.round(110 + t * 40);
    const darkAlpha = (0.48 - Math.sin(t * Math.PI) * 0.34).toFixed(2);

    solarBeam.style.opacity = beamOpacity;
    solarBeam.style.background = `linear-gradient(${angle}deg, transparent ${Math.max(0, beamX - 28)}%, rgba(255,255,255,0.65) ${beamX}%, transparent ${Math.min(100, beamX + 26)}%)`;
    solarVignette.style.background = `radial-gradient(circle at ${beamX}% 18%, rgba(255,255,255,0.06) 0%, rgba(0,0,0,${darkAlpha}) 78%)`;
  }

  solarSlider.addEventListener('input', updateSolarStudy);

  document.getElementById('archInquireBtn').addEventListener('click', () => {
    const proj = ARCH_PROJECTS[activeArchIndex];
    openInquiry('Architecture Commission', `${proj.code} · ${proj.title}`);
  });

  // ==================== INQUIRY DRAWER ====================
  function openInquiry(discipline = 'Art Acquisition', reference = '') {
    inquiryForm.hidden = false;
    inquirySuccess.hidden = true;
    formError.hidden = true;
    inqDiscipline.value = discipline;
    inqReference.value = reference;
    inquiryDrawer.hidden = false;
    mobileDrawer.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.add('modal-open');
    document.getElementById('inqName').focus();
  }

  function closeInquiry() {
    inquiryDrawer.hidden = true;
    document.body.classList.remove('modal-open');
  }

  ['openInquiryBtn', 'mobileInquireBtn', 'footerInquireBtn'].forEach((id) => {
    document.getElementById(id).addEventListener('click', () => openInquiry());
  });

  document.getElementById('closeInquiryBtn').addEventListener('click', closeInquiry);
  document.getElementById('newInquiryBtn').addEventListener('click', closeInquiry);
  inquiryDrawer.addEventListener('click', (e) => {
    if (e.target === inquiryDrawer) closeInquiry();
  });

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inqName').value.trim();
    const email = document.getElementById('inqEmail').value.trim();
    const message = document.getElementById('inqMessage').value.trim();

    if (!name || !email || !email.includes('@') || !message) {
      formError.textContent = 'Please complete your name, a valid email address, and a brief note.';
      formError.hidden = false;
      return;
    }

    formError.hidden = true;
    inquiryForm.hidden = true;
    inquirySuccess.hidden = false;
    inquiryForm.reset();
    showToast('Inquiry preview logged');
  });

  // Keyboard Navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightboxModal.hidden) closeLightbox();
      if (!inquiryDrawer.hidden) closeInquiry();
      if (!mobileDrawer.hidden) {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    } else if (!lightboxModal.hidden) {
      if (e.key === 'ArrowRight') {
        activeLightboxIndex = (activeLightboxIndex + 1) % ARTWORKS.length;
        renderLightbox();
      } else if (e.key === 'ArrowLeft') {
        activeLightboxIndex = (activeLightboxIndex - 1 + ARTWORKS.length) % ARTWORKS.length;
        renderLightbox();
      }
    }
  });

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach((el) => revObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Initial Render
  updateSavedCounter();
  renderGallery();
  renderArchProject();
  updateSolarStudy();
})();
