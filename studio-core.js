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
    tagline: 'Original Handpaintings',
    handle: '@ingraa_studio',
    instagramUrl: 'https://instagram.com/ingraa_studio',
    locationLabel: 'India',
    email: null,
    whatsapp: null,
    phone: null,
    address: null,
    hours: null,
    founderBio: null,
    studioPhoto: null,
    studioPhotoAlt: 'INGRAA STUDIO painting atelier and worktable',
    studioPhotoWidth: 864,
    studioPhotoHeight: 1080,
    disciplineSummary:
      'Original handpaintings on canvas, hand-painted upcycled floppy discs, CDs & vinyl records, pen ink drawings, and custom commissions by INGRAA STUDIO.',
    exhibitions: []
  };

  const ARTWORKS = [
    {
      id: 'ig-001',
      code: 'IG-001',
      title: 'Traditional Warrior (Palyagara)',
      category: 'canvas',
      categoryLabel: 'Canvas',
      year: '2025',
      medium: 'Hand-painted acrylic on stretched canvas',
      dimensions: 'On Inquiry',
      edition: 'Original Painting',
      framed: 'Unframed stretched canvas',
      availability: 'On Inquiry',
      image: 'assets/art-traditional-warrior.jpg',
      imageWidth: 2048,
      imageHeight: 2645,
      detailOrigin: '50% 24%',
      placeholderPhoto: false,
      ambience: {
        accent: '#D8A236',
        glow: 'rgba(216, 162, 54, 0.22)',
        isMonochrome: false
      },
      alt: 'Traditional Warrior (Palyagara) full-length handpainting on golden ochre canvas by INGRAA STUDIO',
      span: 'tall',
      aspect: '4-5',
      note: 'Signed by Surendra (2025). Detailed figurative canvas pairing radiant ochre warmth, crimson folds, and ceremonial ornamentation.'
    },
    {
      id: 'ig-002',
      code: 'IG-002',
      title: 'Bengal Tiger',
      category: 'canvas',
      categoryLabel: 'Canvas',
      year: '2025',
      medium: 'Hand-painted acrylic on black primed canvas',
      dimensions: 'On Inquiry',
      edition: 'Original Painting',
      framed: 'Unframed stretched canvas',
      availability: 'On Inquiry',
      image: 'assets/art-bengal-tiger.jpg',
      imageWidth: 914,
      imageHeight: 1280,
      detailOrigin: '50% 38%',
      placeholderPhoto: false,
      ambience: {
        accent: '#D48A2A',
        glow: 'rgba(212, 138, 42, 0.20)',
        isMonochrome: false
      },
      alt: 'Bengal Tiger handpainting emerging out of matte black canvas by INGRAA STUDIO',
      span: 'wide',
      aspect: '4-5',
      note: 'Signed by Surendra (2025). High-contrast wildlife portrait built stroke by stroke out of a deep matte black canvas.'
    },
    {
      id: 'ig-003',
      code: 'IG-003',
      title: 'Monochrome Buddha',
      category: 'canvas',
      categoryLabel: 'Canvas',
      year: 'Studio Archive',
      medium: 'Acrylic in cobalt blue tones & copper-gold ground on canvas',
      dimensions: 'On Inquiry',
      edition: 'Original Painting',
      framed: 'Unframed stretched canvas',
      availability: 'On Inquiry',
      image: 'assets/art-monochrome-buddha.jpg',
      imageWidth: 929,
      imageHeight: 1280,
      detailOrigin: '50% 42%',
      placeholderPhoto: false,
      ambience: {
        accent: '#3B7DE0',
        glow: 'rgba(59, 125, 224, 0.22)',
        isMonochrome: false
      },
      alt: 'Monochrome Buddha handpainting in cobalt blue with warm golden halo by INGRAA STUDIO',
      span: 'square',
      aspect: '3-4',
      note: 'Signed by Surendra. Ultramarine blue tonal study balanced against a warm hand-blended gold and copper halo.'
    },
    {
      id: 'ig-004',
      code: 'IG-004',
      title: 'Upcycle Art 1',
      category: 'upcycled',
      categoryLabel: 'Upcycled Media',
      year: 'Studio Archive',
      medium: 'Hand-painted geometric patterns on 16 upcycled CDs',
      dimensions: 'On Inquiry',
      edition: 'Original Upcycled Mosaic',
      framed: 'Black frame on matte board',
      availability: 'On Inquiry',
      image: 'assets/art-upcycle-cd-1.jpg',
      imageWidth: 1562,
      imageHeight: 1600,
      detailOrigin: '50% 50%',
      placeholderPhoto: false,
      ambience: {
        accent: '#C8C8D0',
        glow: 'rgba(200, 200, 208, 0.16)',
        isMonochrome: true
      },
      alt: 'Upcycle Art 1 monochrome geometric mandala patterns painted across sixteen CDs by INGRAA STUDIO',
      span: 'offset',
      aspect: '1-1',
      note: 'Sixteen salvaged optical discs individually hand-drawn in crisp black-and-white radial geometry and framed as a cohesive study.'
    },
    {
      id: 'ig-005',
      code: 'IG-005',
      title: 'Michael Jackson on Floppy Discs',
      category: 'upcycled',
      categoryLabel: 'Upcycled Media',
      year: '2025',
      medium: 'Hand-painted acrylic on tiled 3.5-inch floppy discs',
      dimensions: 'On Inquiry',
      edition: 'Original Upcycled Piece',
      framed: 'Dark timber frame',
      availability: 'On Inquiry',
      image: 'assets/art-mj-floppy.jpg',
      imageWidth: 1280,
      imageHeight: 1600,
      detailOrigin: '52% 40%',
      placeholderPhoto: false,
      ambience: {
        accent: '#9AA3B5',
        glow: 'rgba(154, 163, 181, 0.19)',
        isMonochrome: false
      },
      alt: 'Michael Jackson spotlight portrait painted across tiled floppy discs by INGRAA STUDIO',
      span: 'portrait',
      aspect: '4-5',
      note: 'Signed by Surendra (2025). Stage spotlight composition painted over a gridded wall of vintage floppy discs inside a dark wood frame.'
    },
    {
      id: 'ig-006',
      code: 'IG-006',
      title: 'Bird Sketch with Pen',
      category: 'ink',
      categoryLabel: 'Pen & Ink',
      year: 'Studio Archive',
      medium: 'Fine cross-hatched black pen ink on archival paper',
      dimensions: 'On Inquiry',
      edition: 'Original Drawing',
      framed: 'Framed in matte black',
      availability: 'On Inquiry',
      image: 'assets/art-bird-pen.jpg',
      imageWidth: 1478,
      imageHeight: 1600,
      detailOrigin: '44% 46%',
      placeholderPhoto: false,
      ambience: {
        accent: '#CFCFD6',
        glow: 'rgba(207, 207, 214, 0.16)',
        isMonochrome: true
      },
      alt: 'Bird Sketch with Pen monochrome ink illustration of three birds under a full moon by INGRAA STUDIO',
      span: 'wide',
      aspect: '1-1',
      note: 'Dense hand-built cross-hatching traces foliage, feathers, and moonlight in pure black ink line work.'
    },
    {
      id: 'ig-007',
      code: 'IG-007',
      title: 'Clint Eastwood on Floppy Discs',
      category: 'upcycled',
      categoryLabel: 'Upcycled Media',
      year: '2021',
      medium: 'Hand-painted acrylic on tiled 3.5-inch floppy discs',
      dimensions: 'On Inquiry',
      edition: 'Original Upcycled Piece',
      framed: 'Dark frame',
      availability: 'On Inquiry',
      image: 'assets/art-clint-floppy.jpg',
      imageWidth: 914,
      imageHeight: 1280,
      detailOrigin: '52% 38%',
      placeholderPhoto: false,
      ambience: {
        accent: '#D9AE38',
        glow: 'rgba(217, 174, 56, 0.22)',
        isMonochrome: false
      },
      alt: 'Clint Eastwood Western portrait painted across golden-ochre floppy discs by INGRAA STUDIO',
      span: 'tall',
      aspect: '3-4',
      note: 'Signed by Surendra (2021). Warm ochre and rust pigments layered across thirty-five arranged floppy discs.'
    },
    {
      id: 'ig-008',
      code: 'IG-008',
      title: 'Michael Jackson on Gramophone Disc (Blue)',
      category: 'upcycled',
      categoryLabel: 'Upcycled Media',
      year: 'Studio Archive',
      medium: 'Acrylic painted directly on vinyl gramophone record',
      dimensions: 'On Inquiry',
      edition: 'Original Vinyl Piece',
      framed: 'Circular painted record',
      availability: 'On Inquiry',
      image: 'assets/art-mj-vinyl-blue.jpg',
      imageWidth: 853,
      imageHeight: 1280,
      detailOrigin: '48% 48%',
      placeholderPhoto: false,
      ambience: {
        accent: '#1F75FE',
        glow: 'rgba(31, 117, 254, 0.24)',
        isMonochrome: false
      },
      alt: 'Michael Jackson crisp silhouette hand-painted over a cobalt blue vinyl gramophone disc by INGRAA STUDIO',
      span: 'portrait',
      aspect: '3-4',
      note: 'Signed by Surendra. Stark monochrome figure outlined cleanly against a hand-brushed cobalt vinyl ground.'
    },
    {
      id: 'ig-009',
      code: 'IG-009',
      title: 'Five Tulips Study',
      category: 'canvas',
      categoryLabel: 'Canvas',
      year: 'Studio Archive',
      medium: 'Hand-painted acrylic on dark primed ground',
      dimensions: 'On Inquiry',
      edition: 'Original Painting',
      framed: 'Framed in walnut wood',
      availability: 'On Inquiry',
      image: 'assets/art-tulips.jpg',
      imageWidth: 1185,
      imageHeight: 1600,
      detailOrigin: '48% 42%',
      placeholderPhoto: false,
      ambience: {
        accent: '#4FA85D',
        glow: 'rgba(79, 168, 93, 0.20)',
        isMonochrome: false
      },
      alt: 'Five colorful hand-painted tulips framed in walnut wood by INGRAA STUDIO',
      span: 'square',
      aspect: '3-4',
      note: 'Textured botanical brushwork in vermilion, ochre, pink, cobalt, and leaf green lifted against a matte black backdrop.'
    },
    {
      id: 'ig-010',
      code: 'IG-010',
      title: 'Acrylic on Canvas (Bird)',
      category: 'canvas',
      categoryLabel: 'Canvas',
      year: 'Studio Archive',
      medium: 'Hand-painted acrylic on mini stretched canvas',
      dimensions: 'On Inquiry',
      edition: 'Original Painting',
      framed: 'Unframed stretched canvas',
      availability: 'On Inquiry',
      image: 'assets/art-acrylic-bird.jpg',
      imageWidth: 720,
      imageHeight: 1280,
      detailOrigin: '50% 48%',
      placeholderPhoto: false,
      ambience: {
        accent: '#58B847',
        glow: 'rgba(88, 184, 71, 0.20)',
        isMonochrome: false
      },
      alt: 'Vibrant green barbet bird perched on a branch, acrylic on canvas by INGRAA STUDIO',
      span: 'offset',
      aspect: '1-1',
      note: 'Crisp feather brushwork in emerald green, crimson, and cobalt blue over a neutral silver-grey canvas.'
    },
    {
      id: 'ig-011',
      code: 'IG-011',
      title: 'Acrylic on Canvas (RAM)',
      category: 'canvas',
      categoryLabel: 'Canvas',
      year: 'Studio Archive',
      medium: 'Hand-painted acrylic silhouette on canvas',
      dimensions: 'On Inquiry',
      edition: 'Original Painting',
      framed: 'Unframed stretched canvas',
      availability: 'On Inquiry',
      image: 'assets/art-acrylic-ram.jpg',
      imageWidth: 720,
      imageHeight: 1280,
      detailOrigin: '50% 50%',
      placeholderPhoto: false,
      ambience: {
        accent: '#E65C26',
        glow: 'rgba(230, 92, 38, 0.22)',
        isMonochrome: false
      },
      alt: 'Black ram silhouette standing before a glowing yellow sun and vermilion dusk gradient by INGRAA STUDIO',
      span: 'tall',
      aspect: '1-1',
      note: 'Signed by Surendra. Fiery orange-red gradient backing a bold black silhouette and warm sun disc.'
    },
    {
      id: 'ig-012',
      code: 'IG-012',
      title: 'Upcycle Art 2',
      category: 'upcycled',
      categoryLabel: 'Upcycled Media',
      year: 'Studio Archive',
      medium: 'Hand-painted geometric mandalas on 14 upcycled CDs',
      dimensions: 'On Inquiry',
      edition: 'Original Upcycled Mosaic',
      framed: 'Black frame on matte board',
      availability: 'On Inquiry',
      image: 'assets/art-upcycle-cd-2.jpg',
      imageWidth: 1600,
      imageHeight: 1505,
      detailOrigin: '50% 50%',
      placeholderPhoto: false,
      ambience: {
        accent: '#C8C8D0',
        glow: 'rgba(200, 200, 208, 0.16)',
        isMonochrome: true
      },
      alt: 'Upcycle Art 2 landscape composition of fourteen hand-painted geometric CDs by INGRAA STUDIO',
      span: 'wide',
      aspect: '1-1',
      note: 'Fourteen upcycled optical discs arranged horizontally, each carrying a distinct hand-drawn monochrome symmetry motif.'
    },
    {
      id: 'ig-013',
      code: 'IG-013',
      title: 'Michael Jackson on Gramophone Disc',
      category: 'upcycled',
      categoryLabel: 'Upcycled Media',
      year: 'Studio Archive',
      medium: 'High-contrast black & white acrylic on vinyl gramophone record',
      dimensions: 'On Inquiry',
      edition: 'Original Vinyl Piece',
      framed: 'Circular painted record',
      availability: 'On Inquiry',
      image: 'assets/art-mj-vinyl-bw.jpg',
      imageWidth: 1955,
      imageHeight: 2780,
      detailOrigin: '50% 44%',
      placeholderPhoto: false,
      ambience: {
        accent: '#D4D4DA',
        glow: 'rgba(212, 212, 218, 0.17)',
        isMonochrome: true
      },
      alt: 'Black and white expressive portrait of Michael Jackson painted on a vinyl gramophone disc by INGRAA STUDIO',
      span: 'feature',
      aspect: '4-5',
      note: 'Close-up black and white portrait brushwork painted directly across the grooved circular surface of a vintage gramophone disc.'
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
      `Topic: ${discipline}`,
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
      `TITLE:${escapeVCardField(config.tagline || 'Original Handpaintings')}`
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

    const match = raw.match(/^(art)=([a-z0-9-]+)$/i);
    if (!match) return { type: null, id: null };

    return {
      type: match[1].toLowerCase(),
      id: match[2].toLowerCase()
    };
  }

  return {
    STUDIO_CONFIG,
    ARTWORKS,
    pad2,
    isValidEmail,
    validateInquiryInput,
    buildInquiryBrief,
    buildInquiryMailto,
    buildVCard,
    parseDeepLinkHash
  };
}));
