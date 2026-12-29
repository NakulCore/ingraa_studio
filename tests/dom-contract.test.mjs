import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const readRepoFile = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

test('Task 2: document includes skip link, scroll progress, slim top bar, and mobile bottom dock', () => {
  const html = readRepoFile('index.html');

  assert.match(html, /<a\s+href="#mainContent"\s+class="skip-link"/);
  assert.match(html, /<main\s+id="mainContent"/);
  assert.match(html, /id="scrollProgress"/);

  // Nav links must not use ARIA tablist around anchor links
  assert.doesNotMatch(html, /class="nav-links"[^>]*role="tablist"/);
  assert.doesNotMatch(html, /id="mobileMenuBtn"/);
  assert.doesNotMatch(html, /id="mobileDrawer"/);

  // Slim header mobile share action & mobile bottom dock targets
  assert.match(html, /id="mobileShareBtn"/);
  assert.match(html, /<nav[^>]+id="mobileBottomDock"/);
  for (const href of ['#collection', '#studio', '#architecture', '#contact']) {
    const dockBlock = html.match(/<nav[^>]+id="mobileBottomDock"[\s\S]*?<\/nav>/)?.[0] || '';
    assert.ok(dockBlock.includes(`href="${href}"`), `Bottom dock missing ${href}`);
    const targetId = href.slice(1);
    assert.ok(html.includes(`id="${targetId}"`), `Missing target section #${targetId}`);
  }

  // Hero artwork dimensions and fetchpriority
  const heroImgTag = html.match(/<img[^>]+src="assets\/art-hero\.jpg"[^>]*>/)?.[0] || '';
  assert.ok(heroImgTag.length > 0, 'Missing hero image tag');
  assert.match(heroImgTag, /width="864"/);
  assert.match(heroImgTag, /height="1152"/);
  assert.match(heroImgTag, /fetchpriority="high"/);
  assert.doesNotMatch(heroImgTag, /loading="lazy"/);

  // No decorative pulse-dot or ambient orb blobs in HTML
  assert.doesNotMatch(html, /class="orb\b/);
  assert.doesNotMatch(html, /class="grid-veil"/);
  assert.doesNotMatch(html, /class="pulse-dot"/);
  assert.doesNotMatch(html, /CURATOR&apos;S PICK/);
});

test('Task 3: gallery cards avoid nested interactive roles, filter-bar uses aria-pressed, and lightbox supports swipe & focus trap', () => {
  const html = readRepoFile('index.html');
  const js = readRepoFile('script.js');

  // Filter bar uses role="group" + aria-pressed instead of role="tablist"
  assert.doesNotMatch(html, /class="filter-bar"[^>]*role="tablist"/);
  assert.match(html, /class="filter-bar"[^>]*role="group"/);
  assert.match(html, /class="filter-pill is-active"[^>]*aria-pressed="true"/);

  // Lightbox controls & swipe media region
  assert.match(html, /id="lightboxMedia"/);
  assert.match(html, /id="closeLightboxBtn"[^>]*aria-label=/);
  assert.match(html, /id="lbPrevBtn"[^>]*aria-label=/);
  assert.match(html, /id="lbNextBtn"[^>]*aria-label=/);
  assert.match(html, /id="lbSaveBtn"[^>]*aria-pressed=/);

  // No clickable article[role="button"] wrapping nested bookmark button
  assert.doesNotMatch(js, /<article[^>]*role="button"/);
  assert.match(js, /class="art-card-trigger"/);
  assert.match(js, /width="\$\{art\.imageWidth\}"\s+height="\$\{art\.imageHeight\}"/);
  assert.match(js, /trapFocus/);
  assert.match(js, /parseDeepLinkHash/);
  assert.equal(js.includes('\u2014'), false, 'Found em dash in script.js');
});

test('Task 4: expanded About section includes photo slot, two-discipline layout, 4-stage process, and removes legacy 3-card pillars', () => {
  const html = readRepoFile('index.html');
  const css = readRepoFile('styles.css');
  const js = readRepoFile('script.js');

  assert.doesNotMatch(html, /class="studio-pillars/);
  assert.doesNotMatch(css, /\.studio-pillars\b/);
  assert.match(html, /id="studioPhotoSlot"/);
  assert.match(html, /id="studioFounderNote"/);
  assert.match(html, /id="studioMetaLocation"/);
  assert.match(html, /id="studioMetaHours"/);
  assert.match(html, /class="disciplines-grid\b/);
  const disciplineMatches = html.match(/class="discipline-card/g) || [];
  assert.equal(disciplineMatches.length, 2);

  assert.match(html, /class="process-list\b/);
  const processMatches = html.match(/class="process-row"/g) || [];
  assert.equal(processMatches.length, 4);

  assert.match(js, /function renderStudioAbout/);
  assert.match(js, /STUDIO PHOTO SLOT: UPCOMING/);
  assert.equal(html.includes('\u2014'), false, 'Found em dash in index.html');
});

test('Task 5: inline #contact desk, vCard, guarded placeholders, bottom-sheet drawer, and arch dimensions', () => {
  const html = readRepoFile('index.html');
  const css = readRepoFile('styles.css');
  const js = readRepoFile('script.js');

  // Architecture image explicit dimensions
  const archImgTag = html.match(/<img[^>]+id="archImage"[^>]*>/)?.[0] || '';
  assert.match(archImgTag, /width="1344"/);
  assert.match(archImgTag, /height="756"/);

  // Contact studio desk controls
  for (const id of [
    'contactActionsGrid',
    'saveVcfBtn',
    'contactShareBtn',
    'contactForm',
    'contactName',
    'contactEmail',
    'contactReference',
    'contactMessage',
    'contactError',
    'contactSummary',
    'contactCopyBriefBtn',
    'contactMailtoBtn'
  ]) {
    assert.ok(html.includes(`id="${id}"`), `Missing #${id} in index.html`);
  }

  // Visible <label for="..."> for every form input/select/textarea
  for (const fieldId of [
    'contactName',
    'contactEmail',
    'contactReference',
    'contactMessage',
    'inqDiscipline',
    'inqReference',
    'inqName',
    'inqEmail',
    'inqMessage'
  ]) {
    assert.match(html, new RegExp(`<label\\s+for="${fieldId}"`));
  }

  // Drawer bottom-sheet handle & shared inquiry summary
  assert.match(html, /class="sheet-handle"/);
  assert.match(html, /id="inqCopyBriefBtn"/);
  assert.match(html, /id="inqMailtoBtn"/);

  // 16px+ mobile inputs & bottom-sheet media rule
  assert.match(css, /font-size:\s*1rem/);
  assert.match(css, /@keyframes slideUpSheet/);

  // Guarded placeholder logic & vCard generation in script.js
  assert.match(js, /function renderContactDesk/);
  assert.match(js, /function downloadVCard/);
  assert.match(js, /function bindInquiryForm/);
  assert.doesNotMatch(html + js, /(mailto|tel):null|wa\.me\/null/);
});

test('Task 6: scroll choreography uses rAF progress, reduced-motion guard, and backdrop-filter dose cap', () => {
  const html = readRepoFile('index.html');
  const css = readRepoFile('styles.css');
  const js = readRepoFile('script.js');

  const backdropMatches = css.match(/^\s*backdrop-filter:/gm) || [];
  assert.ok(backdropMatches.length <= 2, `Expected <= 2 backdrop-filter rules, found ${backdropMatches.length}`);
  assert.doesNotMatch(css, /@keyframes\s+(driftA|driftB|pulseSoft|scanLine)/);
  assert.doesNotMatch(css, /^\s*\.orb\b/m);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);

  const viewportMeta = html.match(/<meta[^>]+name="viewport"[^>]*>/i)?.[0] || '';
  assert.doesNotMatch(viewportMeta, /user-scalable\s*=\s*no|maximum-scale\s*=\s*1(\.0)?/i);

  assert.match(js, /function initSmoothScrollChoreography/);
  assert.match(js, /requestAnimationFrame/);
  assert.match(js, /prefers-reduced-motion:\s*reduce/);
});

test('Task 7 QA fixes: inline favicon, global [hidden] rule, 44px brand-pill, and non-overlapping hero chip', () => {
  const html = readRepoFile('index.html');
  const css = readRepoFile('styles.css');

  assert.match(html, /<link\s+rel="icon"\s+type="image\/svg\+xml"/);
  assert.match(css, /\[hidden\]\s*\{\s*display:\s*none\s*!important;\s*\}/);
  assert.match(css, /\.brand-pill\s*\{[^}]*min-height:\s*44px/);
  assert.match(css, /\.chip-bottom-left\s*\{[^}]*bottom:\s*132px/);
});

test('Whole-branch review fixes: dynamic focus trap, full-card trigger, Alabaster mode contrast, 320px/slider sizing, and focus retention', () => {
  const html = readRepoFile('index.html');
  const css = readRepoFile('styles.css');
  const js = readRepoFile('script.js');

  // 1. trapFocus queries live visible focusables inside onKeydown and summary moves focus
  assert.match(js, /function getVisibleFocusable\(/);
  assert.match(js, /copyBtn\.focus\(\)/);

  // 2. .art-card-trigger includes .art-card-meta (title clickable) & view-grid wraps cleanly on narrow mobile
  assert.match(js, /<button[^>]+class="art-card-trigger"[\s\S]*class="art-card-meta"[\s\S]*<\/button>/);
  assert.match(css, /\.view-grid \.art-card-meta\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.view-grid \.art-card-sub\s*\{[^}]*white-space:\s*normal/);

  // 3. Active architecture mode has high-contrast solid token & aria-pressed
  assert.match(css, /\.mode-btn\.is-active\s*\{[^}]*background:\s*var\(--btn-solid-bg\)/);
  assert.match(html, /data-arch-mode="visual"\s+aria-pressed="true"/);
  assert.match(js, /setAttribute\('aria-pressed'/);

  // 4. Mobile scroll-padding-bottom, 320px nav/mode fit, 44px range input, and flexible button min-height
  assert.match(css, /scroll-padding-bottom:/);
  assert.match(css, /@media\s*\(max-width:\s*380px\)/);
  assert.match(css, /\.solar-slider-wrap input\[type="range"\]\s*\{[^}]*min-height:\s*44px/);
  assert.doesNotMatch(css, /\.btn-solid,\s*\.btn-glass\s*\{[^}]*[^-]height:\s*46px/);

  // 5. Preserve focus on bookmark toggle & arch switch; no misleading cursor:pointer on .hero-glass-frame
  assert.match(js, /function updateGallerySaveButtons\(/);
  assert.match(js, /function updateArchNavSelection\(/);
  assert.doesNotMatch(css, /\.hero-glass-frame\s*\{[^}]*cursor:\s*pointer/);
});
