/* ==========================================================================
   INGRAA STUDIO - Core Registry & Stateless Studio Utilities
   Shared by browser UI (window.INGRAA_CORE) and Node unit tests.
   ========================================================================== */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.INGRAA_CORE = factory();
  }
}(typeof self !== 'undefined' ? self : this, () => {
  'use strict';

  /**
   * Editable Studio Configuration.
   * Nullable fields render guarded [PLACEHOLDER] states until configured.
   */
  const STUDIO_CONFIG = {
    name: 'INGRAA STUDIO',
    tagline: 'Art & Architecture',
    handle: '@ingraa.studio',
    instagramUrl: 'https://instagram.com/ingraa.studio',
    locationLabel: 'Mumbai & Bengaluru, India',
    email: null,
    whatsapp: null,
    phone: null,
    address: null,
    hours: null,
    founderBio: null,
    studioPhoto: null,
    studioPhotoAlt: 'INGRAA STUDIO working studio space',
    studioPhotoWidth: 864,
    studioPhotoHeight: 1080,
    disciplineSummary:
      'INGRAA STUDIO works across tactile monochrome fine art and quiet concrete spatial architecture.'
  };

  const ARTWORKS = [
    {
      id: 'ig-001',
      code: 'IG-001',
      title: 'Quiet Fracture',
      category: 'relief',
      categoryLabel: 'Relief & Plaster',
      year: '2026',
      medium: 'Carved lime plaster & raw charcoal pigment',
      dimensions: '140 x 112 x 6 cm',
      edition: 'Unique Original',
      image: 'assets/art-hero.jpg',
      imageWidth: 864,
      imageHeight: 1152,
      alt: 'Quiet Fracture: Carved white plaster and matte charcoal bas-relief sculpture by INGRAA STUDIO',
      span: 'tall',
      aspect: '4-5',
      note: 'Two opposing geometries, one chalk-white and arched, one velvety black and recessed, negotiate a quiet boundary where directional light becomes part of the composition.'
    },
    {
      id: 'ig-002',
      code: 'IG-002',
      title: 'Horizon Index IV',
      category: 'ink',
      categoryLabel: 'Ink & Charcoal',
      year: '2026',
      medium: 'Compressed charcoal & graphite wash on raw linen',
      dimensions: '120 x 160 cm',
      edition: 'Unique Original',
      image: 'assets/art-charcoal-horizon.jpg',
      imageWidth: 1152,
      imageHeight: 864,
      alt: 'Horizon Index IV: Minimalist charcoal drawing on raw pale linen with vertical monolith shadow',
      span: 'wide',
      aspect: '4-3',
      note: 'An atmospheric study reducing landscape to a single breath of horizon and one upright shadow, crafted in layered dry charcoal rubbed directly into unprimed linen.'
    },
    {
      id: 'ig-003',
      code: 'IG-003',
      title: 'Folded Silence',
      category: 'relief',
      categoryLabel: 'Relief & Plaster',
      year: '2025',
      medium: 'Hand-cast matte gypsum plaster relief',
      dimensions: '90 x 90 x 7 cm',
      edition: 'Edition of 3 + 1 AP',
      image: 'assets/art-plaster-fold.jpg',
      imageWidth: 1024,
      imageHeight: 1024,
      alt: 'Folded Silence: Minimalist folded white plaster geometric wall sculpture',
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
      dimensions: '68 x 32 x 32 cm',
      edition: 'Unique Sculpture',
      image: 'assets/art-obsidian-form.jpg',
      imageWidth: 864,
      imageHeight: 1152,
      alt: 'Obsidian Vessel: Carved matte black basalt abstract monolith resting on pale concrete plinth',
      span: 'offset',
      aspect: '3-4',
      note: 'Hand-honed basalt absorbs surrounding room light, leaving only one razor-thin silver edge to register the sculpture mass in space.'
    },
    {
      id: 'ig-005',
      code: 'IG-005',
      title: 'Ascent in Shadow',
      category: 'photo',
      categoryLabel: 'Photography',
      year: '2025',
      medium: 'Archival silver gelatin print on baryta fiber',
      dimensions: '100 x 75 cm',
      edition: 'Edition of 10',
      image: 'assets/art-photo-stair.jpg',
      imageWidth: 864,
      imageHeight: 1152,
      alt: 'Ascent in Shadow: Silver gelatin black and white photograph of a spiral concrete staircase and sunbeam',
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
      dimensions: '110 x 82 cm',
      edition: 'Unique Original',
      image: 'assets/art-ink-void.jpg',
      imageWidth: 864,
      imageHeight: 1152,
      alt: 'Monolith Gesture: Expressive minimalist black sumi ink brushstroke forming an open monolith on cotton paper',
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
      imageWidth: 1344,
      imageHeight: 756,
      crop: 'full',
      alt: 'House of Silence: Minimalist cantilevered poured concrete residence over reflecting pool',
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
            <text x="688" y="359">+/- 0.00 DATUM</text>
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
      imageWidth: 1344,
      imageHeight: 756,
      crop: 'full',
      alt: 'Monolith Pavilion: Concrete gallery pavilion illuminated by a razor-thin vertical skylight slit',
      brief: 'A meditative chamber carved from poured mineral concrete. A single vertical light aperture tracks solar progression across a mirror-honed stone floor, turning time into architecture.',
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
      imageWidth: 1344,
      imageHeight: 756,
      crop: 'detail',
      alt: 'Cantilever Court: Close architectural study of concrete overhang and crisp diagonal shadow lines',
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
      imageWidth: 1344,
      imageHeight: 756,
      crop: 'void',
      alt: 'Void Sanctuary: Interior perspective study of dark stone floor and towering concrete silence',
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
            <text x="332" y="404">14.00 x 14.00 M</text>
          </g>
        </svg>`
    }
  ];

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function cleanText(val) {
    return typeof val === 'string' ? val.trim() : '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanText(email));
  }

  function validateInquiryInput(input = {}) {
    const nameMissing = !cleanText(input.name);
    const emailInvalid = !isValidEmail(input.email);
    const messageMissing = !cleanText(input.message);
    const fields = {
      name: nameMissing,
      email: emailInvalid,
      message: messageMissing
    };

    const issues = [];
    if (nameMissing) issues.push('your name');
    if (emailInvalid) issues.push('a valid email address');
    if (messageMissing) issues.push('a short note');

    return {
      valid: issues.length === 0,
      fields,
      error: issues.length > 0 ? `Please provide ${issues.join(', ')}.` : ''
    };
  }

  function buildInquiryBrief(payload = {}) {
    const discipline = cleanText(payload.discipline || payload.intent) || 'General Inquiry';
    const reference = cleanText(payload.reference) || 'General Studio';
    const name = cleanText(payload.name);
    const email = cleanText(payload.email);
    const message = cleanText(payload.message);

    return [
      'INGRAA STUDIO Inquiry',
      `Division: ${discipline}`,
      `Reference: ${reference}`,
      `From: ${name} (${email})`,
      '',
      message
    ].join('\n');
  }

  function buildInquiryMailto(studioEmail, payload = {}) {
    const target = cleanText(studioEmail);
    if (!target) return null;

    const discipline = cleanText(payload.discipline || payload.intent) || 'Studio Inquiry';
    const reference = cleanText(payload.reference);
    const subject = reference ? `[INGRAA STUDIO] ${discipline}: ${reference}` : `[INGRAA STUDIO] ${discipline}`;
    const body = buildInquiryBrief(payload);

    return `mailto:${target}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function escapeVCardField(val) {
    return cleanText(val).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
  }

  function buildVCard(config = STUDIO_CONFIG, pageUrl = '') {
    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${escapeVCardField(config.name || 'INGRAA STUDIO')}`,
      `ORG:${escapeVCardField(config.name || 'INGRAA STUDIO')}`,
      `TITLE:${escapeVCardField(config.tagline || 'Art & Architecture')}`
    ];

    if (cleanText(config.phone)) {
      lines.push(`TEL;TYPE=WORK,VOICE:${cleanText(config.phone)}`);
    }
    if (cleanText(config.email)) {
      lines.push(`EMAIL;TYPE=INTERNET:${cleanText(config.email)}`);
    }
    if (cleanText(config.address)) {
      lines.push(`ADR;TYPE=WORK:;;${escapeVCardField(config.address)};;;;`);
    }
    if (cleanText(pageUrl)) {
      lines.push(`URL:${cleanText(pageUrl)}`);
    }

    const noteParts = [config.disciplineSummary, config.handle ? `Instagram: ${config.handle}` : '']
      .map(cleanText)
      .filter(Boolean);
    if (noteParts.length > 0) {
      lines.push(`NOTE:${escapeVCardField(noteParts.join(' | '))}`);
    }

    lines.push('END:VCARD');
    return lines.join('\r\n');
  }

  function parseDeepLinkHash(hash) {
    const raw = cleanText(hash).replace(/^#/, '');
    if (!raw) return { type: null, id: null };

    const match = raw.match(/^(art|arch)=([a-z0-9-]+)$/i);
    if (!match) return { type: null, id: null };

    return {
      type: match[1].toLowerCase(),
      id: match[2].toLowerCase()
    };
  }

  function formatSolarMetrics(hourDecimal) {
    const clamped = Math.max(6, Math.min(20, Number(hourDecimal) || 9.5));
    const hours = Math.floor(clamped);
    const mins = clamped % 1 >= 0.5 ? '30' : '00';
    const t = (clamped - 6) / 14;
    const altDeg = Math.round(Math.max(6, Math.sin(t * Math.PI) * 74));
    const azDeg = Math.round(78 + t * 184);
    const beamX = Math.round(t * 100);
    const beamOpacity = (0.14 + Math.sin(t * Math.PI) * 0.34).toFixed(2);
    const angle = Math.round(110 + t * 40);
    const darkAlpha = (0.48 - Math.sin(t * Math.PI) * 0.34).toFixed(2);

    return {
      timeLabel: `${pad2(hours)}:${mins} IST`,
      altDeg,
      azDeg,
      beamX,
      beamOpacity,
      angle,
      darkAlpha
    };
  }

  return {
    STUDIO_CONFIG,
    ARTWORKS,
    ARCH_PROJECTS,
    pad2,
    isValidEmail,
    validateInquiryInput,
    buildInquiryBrief,
    buildInquiryMailto,
    buildVCard,
    parseDeepLinkHash,
    formatSolarMetrics
  };
}));
