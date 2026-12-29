/* ==========================================================================
   INGRAA STUDIO - Interactive Art Account & Architecture Interface
   ========================================================================== */

(() => {
  'use strict';

  const CORE = window.INGRAA_CORE || {};
  const STUDIO_CONFIG = CORE.STUDIO_CONFIG || {};
  const ARTWORKS = CORE.ARTWORKS || [];
  const ARCH_PROJECTS = CORE.ARCH_PROJECTS || [];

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
  let releaseFocusTrap = null;
  let lastFocusedTrigger = null;

  // DOM References
  const htmlEl = document.documentElement;
  const siteHeader = document.getElementById('siteHeader');
  const themeToggle = document.getElementById('themeToggle');
  const mobileShareBtn = document.getElementById('mobileShareBtn');
  const scrollProgress = document.getElementById('scrollProgress');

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
  const lightboxMedia = document.getElementById('lightboxMedia');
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

  // Header Scroll State, Section Spy & Native Share
  async function shareStudio() {
    const shareData = {
      title: STUDIO_CONFIG.name || 'INGRAA STUDIO',
      text: STUDIO_CONFIG.disciplineSummary || 'Monochrome art & spatial architecture by INGRAA STUDIO.',
      url: window.location.href
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Studio link copied');
    } catch {
      showToast('Copy link from your browser bar');
    }
  }

  if (mobileShareBtn) {
    mobileShareBtn.addEventListener('click', shareStudio);
  }

  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const dockLinks = Array.from(document.querySelectorAll('.dock-link'));
  const observedSections = ['collection', 'studio', 'architecture', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === entry.target.id);
          });
          dockLinks.forEach((link) => {
            link.classList.toggle('is-active', link.dataset.section === entry.target.id);
          });
        }
      });
    }, { rootMargin: '-34% 0px -48% 0px' });

    observedSections.forEach((sec) => spy.observe(sec));
  }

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

  function trapFocus(container, onEscape) {
    const focusable = Array.from(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);

    if (focusable.length === 0) return () => {};
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    function onKeydown(e) {
      if (e.key === 'Escape' && typeof onEscape === 'function') {
        e.preventDefault();
        onEscape();
        return;
      }
      if (e.key !== 'Tab') return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    container.addEventListener('keydown', onKeydown);
    first.focus();
    return () => container.removeEventListener('keydown', onKeydown);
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
        <article class="art-card" data-span="${art.span}" data-aspect="${art.aspect}">
          <div class="art-img-box">
            <button type="button" class="art-card-trigger" data-open-art="${idx}" aria-label="Open ${art.title} (${art.code})">
              <img src="${art.image}" width="${art.imageWidth}" height="${art.imageHeight}" alt="${art.alt}" loading="lazy" />
            </button>
            <button type="button" class="card-save-btn ${isSaved ? 'is-saved' : ''}" data-save-id="${art.id}" aria-label="${isSaved ? 'Remove bookmark for' : 'Bookmark'} ${art.title}" aria-pressed="${isSaved}">
              <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6">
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
      openLightbox(idx, artTrigger);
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
        const active = p === pill;
        p.classList.toggle('is-active', active);
        p.setAttribute('aria-pressed', String(active));
      });
      renderGallery();
    });
  });

  resetFilterBtn.addEventListener('click', () => {
    activeFilter = 'all';
    document.querySelectorAll('.filter-pill').forEach((p) => {
      const active = p.dataset.filter === 'all';
      p.classList.toggle('is-active', active);
      p.setAttribute('aria-pressed', String(active));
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
    lightboxImg.width = art.imageWidth;
    lightboxImg.height = art.imageHeight;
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

  function openLightbox(index, triggerEl = null) {
    lastFocusedTrigger = triggerEl || document.activeElement;
    activeLightboxIndex = (index + ARTWORKS.length) % ARTWORKS.length;
    renderLightbox();
    lightboxModal.hidden = false;
    document.body.classList.add('modal-open');
    if (releaseFocusTrap) releaseFocusTrap();
    releaseFocusTrap = trapFocus(lightboxModal, closeLightbox);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#art=${ARTWORKS[activeLightboxIndex].id}`);
    }
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.classList.remove('modal-open');
    if (releaseFocusTrap) {
      releaseFocusTrap();
      releaseFocusTrap = null;
    }
    if (window.location.hash.startsWith('#art=') && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#collection');
    }
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
    lastFocusedTrigger = null;
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  function stepLightbox(delta) {
    activeLightboxIndex = (activeLightboxIndex + delta + ARTWORKS.length) % ARTWORKS.length;
    renderLightbox();
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#art=${ARTWORKS[activeLightboxIndex].id}`);
    }
  }

  lbPrevBtn.addEventListener('click', () => stepLightbox(-1));
  lbNextBtn.addEventListener('click', () => stepLightbox(1));

  // Touch swipe inside Lightbox media
  if (lightboxMedia) {
    let touchStartX = 0;
    let touchStartY = 0;
    lightboxMedia.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    }, { passive: true });
    lightboxMedia.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  lbSaveBtn.addEventListener('click', () => {
    toggleSave(ARTWORKS[activeLightboxIndex].id);
  });

  lbInquireBtn.addEventListener('click', () => {
    const art = ARTWORKS[activeLightboxIndex];
    closeLightbox();
    openInquiry('Art Acquisition', `${art.code} · ${art.title}`);
  });

  // ==================== ABOUT & STUDIO PROFILE ====================
  function renderStudioAbout() {
    const founderEl = document.getElementById('studioFounderNote');
    const locEl = document.getElementById('studioMetaLocation');
    const hoursEl = document.getElementById('studioMetaHours');
    const photoSlot = document.getElementById('studioPhotoSlot');

    if (founderEl) {
      founderEl.textContent =
        STUDIO_CONFIG.founderBio ||
        '[FOUNDER & PRACTICE NOTE PLACEHOLDER: Set STUDIO_CONFIG.founderBio in studio-core.js when ready.]';
    }
    if (locEl) {
      locEl.textContent = STUDIO_CONFIG.address || STUDIO_CONFIG.locationLabel || 'Mumbai & Bengaluru, India';
    }
    if (hoursEl) {
      hoursEl.textContent = STUDIO_CONFIG.hours || '[HOURS PLACEHOLDER: By appointment]';
    }
    if (photoSlot) {
      if (STUDIO_CONFIG.studioPhoto) {
        const w = STUDIO_CONFIG.studioPhotoWidth || 864;
        const h = STUDIO_CONFIG.studioPhotoHeight || 1080;
        photoSlot.innerHTML = `<img src="${STUDIO_CONFIG.studioPhoto}" width="${w}" height="${h}" alt="${STUDIO_CONFIG.studioPhotoAlt || 'INGRAA STUDIO space'}" loading="lazy" />`;
      } else {
        photoSlot.innerHTML = `
          <div class="studio-photo-placeholder" role="img" aria-label="Upcoming studio photograph placeholder">
            <svg aria-hidden="true" viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.3">
              <rect x="6" y="8" width="36" height="32" rx="4" />
              <line x1="6" y1="30" x2="42" y2="30" />
              <circle cx="17" cy="18" r="3" />
              <polyline points="14 30 24 20 35 30" />
            </svg>
            <strong>[STUDIO PHOTO SLOT: UPCOMING]</strong>
            <span>Set STUDIO_CONFIG.studioPhoto in studio-core.js to drop in your studio portrait or space photograph.</span>
          </div>
        `;
      }
    }
  }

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
    document.body.classList.add('modal-open');
    document.getElementById('inqName').focus();
  }

  function closeInquiry() {
    inquiryDrawer.hidden = true;
    document.body.classList.remove('modal-open');
  }

  ['openInquiryBtn', 'footerInquireBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => openInquiry());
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

  function applyDeepLink(hash) {
    if (!CORE.parseDeepLinkHash) return;
    const target = CORE.parseDeepLinkHash(hash);
    if (target.type === 'art') {
      const idx = ARTWORKS.findIndex((a) => a.id.toLowerCase() === target.id);
      if (idx !== -1) openLightbox(idx);
    } else if (target.type === 'arch') {
      const idx = ARCH_PROJECTS.findIndex((p) => p.id.toLowerCase() === target.id);
      if (idx !== -1) {
        activeArchIndex = idx;
        renderArchProject();
        const archSec = document.getElementById('architecture');
        if (archSec) archSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  window.addEventListener('hashchange', () => applyDeepLink(window.location.hash));

  // Sync dynamic counts & Initial Render
  const worksCountEl = document.getElementById('worksCount');
  const spacesCountEl = document.getElementById('spacesCount');
  const heroWorksEl = document.getElementById('heroWorksCount');
  const heroSpacesEl = document.getElementById('heroSpacesCount');
  if (worksCountEl) worksCountEl.textContent = pad2(ARTWORKS.length);
  if (spacesCountEl) spacesCountEl.textContent = pad2(ARCH_PROJECTS.length);
  if (heroWorksEl) heroWorksEl.textContent = pad2(ARTWORKS.length);
  if (heroSpacesEl) heroSpacesEl.textContent = pad2(ARCH_PROJECTS.length);

  updateSavedCounter();
  renderGallery();
  renderStudioAbout();
  renderArchProject();
  updateSolarStudy();
  applyDeepLink(window.location.hash);
})();
