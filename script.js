/* ==========================================================================
   Christmas Midnight Snow & Frozen Frost Drop Surprise Engine
   3-layer parallax snow, dripping/shattering frozen frost drops, music box
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'christmas_surprise_v6';

  const DEFAULT_DATA = {
    herName: 'LynChy',
    fromName: 'Zoroqt nahh oun sml ♥',
    letter: [
      'Merry Christmas, LynChy! Having you in my life turned this entire year into the warmest, brightest chapter I could ever dream of. Every laugh we share, every quiet moment together, and every time I see your sweet smile feels like pure Christmas magic.',
      'My biggest Christmas wish for you tonight is simple and endless: I wish you good health, gentle mornings, peaceful nights, and a heart that always feels deeply loved and protected. May every dream you carry bloom beautifully in the year ahead.',
      'No matter how cold the winter wind blows or how busy the world gets, I hope you always remember that you are my favorite gift, my comfort, and my brightest star. Thank you for being wonderfully you—Merry Christmas, my sweetest LynChy.'
    ].join('\n\n'),
    reasons: [
      'Your smile instantly melts away even the heaviest, coldest day.',
      'The way your eyes light up over little moments makes everything feel magical.',
      'Every ordinary day turns into my favorite memory whenever you are near.',
      'Your kindness and gentle heart inspire me to love deeper every single day.',
      'You feel like home—warm, cozy, and full of laughter no matter where we are.',
      'Being loved by you is the greatest Christmas gift I could ever ask for.'
    ],
    photos: [
      {
        src: 'photos/cindy-1.jpg?v=hat2',
        pos: 'center 6%',
        charm: '🎄',
        caption: 'My Favorite Christmas Smile ✨',
        wish: 'May this sweet smile never fade—I wish you a Christmas overflowing with warmth, joy, and all the little things that make your heart happy.',
        bg: 'linear-gradient(145deg, #0F2952 0%, #1E3A8A 55%, #0284C7 100%)',
        art: 'moon'
      },
      {
        src: 'photos/cindy-2.jpg?v=hat2',
        pos: 'center 4%',
        charm: '❄️',
        caption: 'Winter Angel in White ❄️',
        wish: 'Like fresh winter snow catching the starlight, you bring beauty everywhere you go. Wishing you endless grace, confidence, and blessings this Christmas.',
        bg: 'linear-gradient(145deg, #3B0764 0%, #7E22CE 55%, #EC4899 100%)',
        art: 'hearts'
      },
      {
        src: 'photos/cindy-3.jpg?v=hat2',
        pos: 'center 14%',
        charm: '✨',
        caption: 'Cutest Holiday Glow 🎀',
        wish: 'Every time I look at you, my heart skips a beat. My wish for you is cozy nights, sweet treats, warm hugs, and zero worries all season long.',
        bg: 'linear-gradient(145deg, #064E3B 0%, #0F766E 55%, #0284C7 100%)',
        art: 'tree'
      },
      {
        src: 'photos/cindy-4.jpg?v=hat2',
        pos: 'center 12%',
        charm: '♥',
        caption: 'Forever My Favorite Gift ♥',
        wish: 'Under the Christmas tree there could be a thousand presents, and I would still choose you every single time. Merry Christmas, LynChy!',
        bg: 'linear-gradient(145deg, #7C2D12 0%, #B45309 55%, #F59E0B 100%)',
        art: 'gift'
      }
    ]
  };

  const CHRISTMAS_WISHES_LIST = [
    {
      icon: '🌟',
      title: 'Endless Happiness & Bright Mornings',
      body: 'May every morning wake you with gentle sunshine, a light heart, and a reason to smile that bright, unforgettable smile of yours.'
    },
    {
      icon: '🧣',
      title: 'Always Warm, Safe & Healthy',
      body: 'I wish you strong health and cozy warmth through every chilly night—may tiredness and stress melt away like frost in the sun.'
    },
    {
      icon: '🎁',
      title: 'Every Secret Dream Coming True',
      body: 'Whatever quiet wishes you hold inside your heart this Christmas, I pray each one comes true and brings you proud, joyful tears.'
    },
    {
      icon: '☕',
      title: 'Sweet Cozy Moments Together',
      body: 'Here is to more warm drinks, late-night laughs, cute photos, and hand-in-hand walks under glowing holiday lights.'
    },
    {
      icon: '❄️',
      title: 'Peace When Life Feels Heavy',
      body: 'Whenever a day feels tiring or overwhelming, remember you never have to carry it alone—I am always right here in your corner.'
    },
    {
      icon: '💝',
      title: 'Many More Christmases Side by Side',
      body: 'My favorite wish of all: celebrating this Christmas, next Christmas, and countless sparkling winters ahead with you, LynChy.'
    }
  ];

  const SNOWGLOBE_WISHES = [
    '“Merry Christmas, LynChy—may your heart always stay as warm and radiant as your smile.”',
    '“I promise to keep making you laugh through every winter, spring, summer, and autumn ahead.”',
    '“May every snowflake tonight carry a tiny blessing for your health, happiness, and peace.”',
    '“Here is to countless cozy dates, sweet talks, and adventures hand in hand with you.”',
    '“No matter how fast the world spins, my favorite view will always be your beautiful eyes.”',
    '“May the new year bring you gentle days, proud achievements, and dreams coming true.”',
    '“Whenever the night feels cold, remember my arms are always your warmest place to rest.”',
    '“You are the sweetest miracle of my year—thank you for loving me the way you do.”',
    '“Wishing you a Christmas filled with fairy lights, warm hugs, and all your favorite treats.”',
    '“If I had one wish under tonight’s stars, it would simply be more lifetimes with you, LynChy.”'
  ];

  let data = loadData();
  let unlockedSet = new Set();
  let wishIdx = 0;

  // DOM References
  const el = {
    starsLayer: document.getElementById('stars-layer'),
    canvas: document.getElementById('snow-canvas'),
    btnMusic: document.getElementById('btn-music'),
    musicIcon: document.getElementById('music-icon'),
    musicLabel: document.getElementById('music-label'),
    btnSnowMode: document.getElementById('btn-snow-mode'),
    snowModeLabel: document.getElementById('snow-mode-label'),

    introStage: document.getElementById('intro-stage'),
    introName: document.getElementById('intro-name'),
    tagHerName: document.getElementById('tag-her-name'),
    giftBox: document.getElementById('gift-box'),
    giftLightBeam: document.getElementById('gift-light-beam'),
    btnUnwrapGift: document.getElementById('btn-unwrap-gift'),
    btnUnwrapCta: document.getElementById('btn-unwrap-cta'),

    surpriseMain: document.getElementById('surprise-main'),
    heroHerName: document.getElementById('hero-her-name'),
    btnFrostBurst: document.getElementById('btn-frost-burst'),
    btnTreeMagic: document.getElementById('btn-tree-magic'),
    realTreeCanvas: document.getElementById('real-tree-canvas'),
    firewoodHearth: document.getElementById('firewood-hearth'),
    firewoodCanvas: document.getElementById('firewood-canvas'),

    envelopeClosed: document.getElementById('envelope-closed-view'),
    btnOpenLetter: document.getElementById('btn-open-letter'),
    letterPaper: document.getElementById('letter-paper'),
    letterHerName: document.getElementById('letter-her-name'),
    letterBody: document.getElementById('letter-body'),
    letterFromName: document.getElementById('letter-from-name'),

    ornamentGrid: document.getElementById('ornament-grid'),
    unlockCounter: document.getElementById('unlock-counter'),
    galleryHerName: document.getElementById('gallery-her-name'),
    wishesGrid: document.getElementById('wishes-grid'),
    polaroidGrid: document.getElementById('polaroid-grid'),
    lightboxModal: document.getElementById('lightbox-modal'),
    btnCloseLightbox: document.getElementById('btn-close-lightbox'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxWishNote: document.getElementById('lightbox-wish-note'),

    btnShakeGlobe: document.getElementById('btn-shake-globe'),
    btnWishTrigger: document.getElementById('btn-wish-trigger'),
    btnRewrap: document.getElementById('btn-rewrap'),
    globeSnow: document.getElementById('globe-snow'),
    globeWishQuote: document.getElementById('globe-wish-quote'),
    footerHerName: document.getElementById('footer-her-name'),
    bgAudio: document.getElementById('bg-audio'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  /* ========================================================================
     PERSONALIZATION DATA & URL PARAMS (?to=...&from=...)
     ======================================================================== */

  function loadData() {
    let base = {
      ...DEFAULT_DATA,
      reasons: [...DEFAULT_DATA.reasons],
      photos: DEFAULT_DATA.photos.map((p) => ({ ...p }))
    };
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        base = {
          herName: parsed.herName || base.herName,
          fromName: parsed.fromName || base.fromName,
          letter: parsed.letter || base.letter,
          reasons: Array.isArray(parsed.reasons) && parsed.reasons.length ? parsed.reasons : base.reasons,
          photos: Array.isArray(parsed.photos) && parsed.photos.length ? parsed.photos : base.photos
        };
      }
    } catch {}

    // URL query parameters override names for instant personalized sharing
    const params = new URLSearchParams(window.location.search);
    if (params.get('to')) base.herName = params.get('to').slice(0, 40);
    if (params.get('from')) base.fromName = params.get('from').slice(0, 40);
    return base;
  }

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {}
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     RENDER CONTENT & INTERACTIVE FROST ORNAMENTS
     ======================================================================== */

  function renderPersonalization() {
    document.title = `Merry Christmas, ${data.herName} ❄️`;
    el.introName.textContent = data.herName;
    if (el.tagHerName) el.tagHerName.textContent = data.herName;
    el.heroHerName.textContent = data.herName;
    el.letterHerName.textContent = data.herName;
    if (el.galleryHerName) el.galleryHerName.textContent = data.herName;
    el.footerHerName.textContent = data.herName;
    el.letterFromName.textContent = data.fromName;

    const paragraphs = data.letter
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escapeHtml(p).replace(/\n/g, '<br />')}</p>`)
      .join('');
    el.letterBody.innerHTML = paragraphs;

    renderPolaroids();
    renderChristmasWishes();
    renderOrnaments();
  }

  function renderChristmasWishes() {
    if (!el.wishesGrid) return;
    el.wishesGrid.innerHTML = CHRISTMAS_WISHES_LIST.map(
      (w) => `
        <article class="wish-lantern-card">
          <div class="wish-card-top">
            <span class="wish-badge-icon" aria-hidden="true">${w.icon}</span>
            <h3 class="wish-card-title">${escapeHtml(w.title)}</h3>
          </div>
          <p class="wish-card-body">${escapeHtml(w.body)}</p>
        </article>
      `
    ).join('');
  }

  let pendingPhotoIdx = 0;

  function getPolaroidArtSvg(kind) {
    const svgs = {
      moon: '<svg viewBox="0 0 64 64" fill="none" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round"><path d="M40 14a18 18 0 1 0 12 31A15 15 0 0 1 40 14Z" fill="rgba(253,230,138,0.2)"/><circle cx="46" cy="20" r="2" fill="#E0F2FE"/><circle cx="20" cy="18" r="1.5" fill="#E0F2FE"/><path d="M16 46 Q32 38 48 46" stroke="#BAE6FD" stroke-width="1.8"/></svg>',
      hearts: '<svg viewBox="0 0 64 64" fill="none" stroke="#FDE68A" stroke-width="2.2"><path d="M32 50S14 38 14 25a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 13-18 25-18 25Z" fill="rgba(253,164,175,0.28)" stroke="#FDA4AF"/><path d="M22 14l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4Z" fill="#FDE68A" stroke="none"/></svg>',
      tree: '<svg viewBox="0 0 64 64" fill="none" stroke="#BAE6FD" stroke-width="2" stroke-linejoin="round"><polygon points="32 10 46 30 18 30" fill="rgba(186,230,253,0.2)"/><polygon points="32 22 50 46 14 46" fill="rgba(56,189,248,0.22)"/><rect x="29" y="46" width="6" height="8" rx="1" fill="#F59E0B" stroke="none"/><circle cx="32" cy="10" r="3" fill="#FDE047" stroke="none"/></svg>',
      gift: '<svg viewBox="0 0 64 64" fill="none" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round"><rect x="14" y="26" width="36" height="24" rx="4" fill="rgba(254,240,138,0.16)"/><rect x="12" y="20" width="40" height="8" rx="3" fill="rgba(254,240,138,0.24)"/><line x1="32" y1="20" x2="32" y2="50"/><path d="M32 20c-6-8-14-4-10 0m10 0c6-8 14-4 10 0"/></svg>'
    };
    return svgs[kind] || svgs.hearts;
  }

  const HOLLY_SVG = `
    <svg class="polaroid-holly" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M18 22 C8 18, 4 10, 8 6 C14 8, 19 10, 22 18 Z" fill="#15803D" stroke="#86EFAC" stroke-width="1"/>
      <path d="M22 20 C26 10, 35 6, 40 10 C38 16, 34 22, 24 23 Z" fill="#166534" stroke="#86EFAC" stroke-width="1"/>
      <path d="M18 24 C10 28, 7 36, 13 40 C18 37, 22 33, 21 25 Z" fill="#16A34A" stroke="#86EFAC" stroke-width="1"/>
      <circle cx="20" cy="22" r="4" fill="#DC2626" stroke="#FCA5A5" stroke-width="0.9"/>
      <circle cx="25" cy="24" r="3.6" fill="#EF4444" stroke="#FCA5A5" stroke-width="0.9"/>
      <circle cx="21" cy="27" r="3.4" fill="#B91C1C" stroke="#FCA5A5" stroke-width="0.9"/>
    </svg>
  `;

  function renderPolaroids() {
    if (!el.polaroidGrid) return;
    const tilts = ['-2.2deg', '1.8deg', '-1.4deg', '2.1deg'];
    const charms = ['🎄', '❄️', '✨', '♥'];
    el.polaroidGrid.innerHTML = data.photos
      .map((photo, idx) => {
        const hasImg = Boolean(photo.src);
        const objPos = photo.pos || 'center 25%';
        const charm = photo.charm || charms[idx % charms.length];
        return `
          <figure class="polaroid-card" style="--tilt: ${tilts[idx % tilts.length]}">
            <span class="polaroid-tape" aria-hidden="true"></span>
            ${HOLLY_SVG}
            <span class="polaroid-charm" aria-hidden="true">${charm}</span>
            <div class="polaroid-frame" data-view-photo="${idx}">
              <img class="polaroid-img" src="${photo.src}" alt="${escapeHtml(photo.caption)}" style="object-position: ${objPos}" />
              <span class="photo-sparkle ps-1" aria-hidden="true">✦</span>
              <span class="photo-sparkle ps-2" aria-hidden="true">❄</span>
              <span class="photo-sparkle ps-3" aria-hidden="true">✦</span>
            </div>
            <figcaption class="polaroid-caption-row">
              <p class="polaroid-caption">${escapeHtml(photo.caption)}</p>
            </figcaption>
            ${photo.wish ? `<p class="polaroid-wish-preview">${escapeHtml(photo.wish)}</p>` : ''}
          </figure>
        `;
      })
      .join('');

    el.polaroidGrid.querySelectorAll('[data-view-photo]').forEach((frame) => {
      frame.addEventListener('click', () => {
        const idx = Number(frame.dataset.viewPhoto);
        const photo = data.photos[idx];
        if (photo && photo.src) {
          el.lightboxImg.src = photo.src;
          el.lightboxCaption.textContent = photo.caption;
          if (el.lightboxWishNote) {
            el.lightboxWishNote.textContent = photo.wish || 'Merry Christmas, LynChy! ❄️✨';
          }
          el.lightboxModal.classList.remove('hidden');
          spawnFrostBurst(W / 2, H / 2, 22, true);
        }
      });
    });
  }

  function renderOrnaments() {
    const reasons = data.reasons.slice(0, 6);
    el.ornamentGrid.innerHTML = reasons
      .map((text, idx) => {
        const isOpen = unlockedSet.has(idx);
        return `
          <button type="button" class="frost-card ${isOpen ? 'unlocked' : ''}" data-reason-idx="${idx}">
            <div class="frost-cover" aria-hidden="${isOpen}">
              <span class="frost-flake-icon">❄️</span>
              <span class="frost-tap-label">Tap to Melt Frost #${idx + 1}</span>
            </div>
            <span class="reason-num">✦ Reason 0${idx + 1}</span>
            <p class="reason-text">${escapeHtml(text)}</p>
          </button>
        `;
      })
      .join('');

    updateUnlockCounter(reasons.length);

    el.ornamentGrid.querySelectorAll('.frost-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const idx = Number(card.dataset.reasonIdx);
        if (!unlockedSet.has(idx)) {
          unlockedSet.add(idx);
          card.classList.add('unlocked');
          const rect = card.getBoundingClientRect();
          spawnFrostBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 26, true);
          updateUnlockCounter(reasons.length);
          if (unlockedSet.size === reasons.length) {
            showToast('All 6 frozen wishes unlocked! ✨❄️');
            triggerFrostDropWave(18);
          }
        } else {
          spawnFrostBurst(e.clientX, e.clientY, 12, false);
        }
      });
    });
  }

  function updateUnlockCounter(total) {
    el.unlockCounter.textContent = `${unlockedSet.size} of ${total} frosted wishes unlocked`;
  }

  function buildStarsAndGlobe() {
    // Twinkling midnight sky stars
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 65; i++) {
      const s = document.createElement('span');
      s.className = 'star-dot';
      const size = (Math.random() * 2.2 + 1).toFixed(1);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      s.style.top = `${(Math.random() * 68).toFixed(2)}%`;
      s.style.setProperty('--dur', `${(Math.random() * 3.5 + 2.2).toFixed(1)}s`);
      s.style.setProperty('--delay', `${(Math.random() * 4).toFixed(1)}s`);
      frag.appendChild(s);
    }
    el.starsLayer.appendChild(frag);

    // Interior snowglobe flakes
    const gFrag = document.createDocumentFragment();
    for (let i = 0; i < 24; i++) {
      const f = document.createElement('span');
      f.className = 'globe-flake';
      f.style.left = `${(Math.random() * 90 + 5).toFixed(1)}%`;
      f.style.top = `${(Math.random() * 60 - 20).toFixed(1)}%`;
      f.style.setProperty('--fdur', `${(Math.random() * 2.4 + 2).toFixed(1)}s`);
      f.style.setProperty('--fdrift', `${(Math.random() * 28 - 14).toFixed(0)}px`);
      f.style.animationDelay = `${(Math.random() * 3).toFixed(2)}s`;
      gFrag.appendChild(f);
    }
    el.globeSnow.appendChild(gFrag);
  }

  /* ========================================================================
     60FPS OPTIMIZED CANVAS ENGINE: PRE-RENDERED SNOW & FROZEN FROST SPRITES
     Delta-time normalized, zero per-frame shadowBlur, GPU-friendly drawImage
     ======================================================================== */

  const ctx = el.canvas.getContext('2d', { alpha: true });
  let W = 0;
  let H = 0;
  let dpr = 1;
  let mouseWind = 0;
  let targetWind = 0;

  const isMobileViewport = () => window.innerWidth <= 680;
  const SNOW_MODES = [
    { name: 'Winter Blizzard', flakeCount: 175, mobileFlakeCount: 105, dropRate: 0.085, speedMul: 1.38 }
  ];
  let modeIdx = 0;

  let snowflakes = [];
  let frostDrops = [];
  let sparkles = [];

  // Pre-render offscreen sprites ONCE (eliminates expensive per-frame shadowBlur & stroke loops!)
  function makeSoftDotSprite() {
    const c = document.createElement('canvas');
    c.width = 24; c.height = 24;
    const g = c.getContext('2d');
    const rg = g.createRadialGradient(12, 12, 1, 12, 12, 11);
    rg.addColorStop(0, 'rgba(255, 255, 255, 1)');
    rg.addColorStop(0.55, 'rgba(224, 242, 254, 0.8)');
    rg.addColorStop(1, 'rgba(224, 242, 254, 0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, 24, 24);
    return c;
  }

  function makeCrystalSprite() {
    const c = document.createElement('canvas');
    c.width = 32; c.height = 32;
    const g = c.getContext('2d');
    g.translate(16, 16);
    g.strokeStyle = 'rgba(232, 246, 255, 0.96)';
    g.lineWidth = 1.4;
    g.lineCap = 'round';
    const r = 12;
    for (let i = 0; i < 6; i++) {
      g.rotate(Math.PI / 3);
      g.beginPath();
      g.moveTo(0, 0); g.lineTo(0, -r);
      g.moveTo(0, -r * 0.55); g.lineTo(r * 0.28, -r * 0.82);
      g.moveTo(0, -r * 0.55); g.lineTo(-r * 0.28, -r * 0.82);
      g.stroke();
    }
    return c;
  }

  function makeFrostDropSprite() {
    const c = document.createElement('canvas');
    c.width = 40; c.height = 52;
    const g = c.getContext('2d');
    const cx = 20, cy = 28, s = 9;
    // Soft outer ice glow baked into sprite (zero runtime shadowBlur!)
    const halo = g.createRadialGradient(cx, cy, 2, cx, cy, 19);
    halo.addColorStop(0, 'rgba(186, 230, 253, 0.65)');
    halo.addColorStop(1, 'rgba(56, 189, 248, 0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, 40, 52);

    g.save();
    g.translate(cx, cy);
    const grad = g.createRadialGradient(-s * 0.25, -s * 0.1, 0.5, 0, 0, s * 1.45);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
    grad.addColorStop(0.45, 'rgba(186, 230, 253, 0.92)');
    grad.addColorStop(1, 'rgba(56, 189, 248, 0.3)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(0, -s * 1.55);
    g.bezierCurveTo(s * 0.95, -s * 0.2, s * 0.9, s * 0.95, 0, s * 1.05);
    g.bezierCurveTo(-s * 0.9, s * 0.95, -s * 0.95, -s * 0.2, 0, -s * 1.55);
    g.closePath();
    g.fill();

    g.fillStyle = 'rgba(255, 255, 255, 0.88)';
    g.beginPath();
    g.ellipse(-s * 0.22, s * 0.15, s * 0.18, s * 0.34, -0.3, 0, Math.PI * 2);
    g.fill();
    g.restore();
    return c;
  }

  const SPRITE_DOT = makeSoftDotSprite();
  const SPRITE_CRYSTAL = makeCrystalSprite();
  const SPRITE_FROST_DROP = makeFrostDropSprite();

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    el.canvas.width = Math.round(W * dpr);
    el.canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    syncSnowflakeCount();
  }

  function createSnowflake(randomY = false) {
    const layer = Math.random();
    const isCrystal = layer > 0.82;
    return {
      x: Math.random() * (W + 80) - 40,
      y: randomY ? Math.random() * H : -16 - Math.random() * 60,
      r: isCrystal ? Math.random() * 5.2 + 4.5 : Math.random() * 2.8 + 1.4,
      vy: 0.45 + layer * 1.35,
      vx: (Math.random() - 0.5) * 0.4,
      swayAmp: 0.3 + Math.random() * 0.85,
      swayFreq: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + layer * 0.65,
      angle: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.024,
      isCrystal
    };
  }

  function syncSnowflakeCount() {
    const mode = SNOW_MODES[modeIdx];
    const target = isMobileViewport() ? mode.mobileFlakeCount : mode.flakeCount;
    while (snowflakes.length < target) snowflakes.push(createSnowflake(true));
    if (snowflakes.length > target) snowflakes.length = target;
  }

  function createFrostDrop(startX = null) {
    return {
      x: startX !== null ? startX : 28 + Math.random() * (W - 56),
      y: 22 + Math.random() * 34,
      vy: 0,
      gravity: 0.14 + Math.random() * 0.08,
      size: 0.62 + Math.random() * 0.44,
      hangTimer: 24 + Math.random() * 40,
      grow: 0.38,
      trail: []
    };
  }

  function triggerFrostDropWave(count = 14) {
    const capped = Math.min(count, 20);
    for (let i = 0; i < capped; i++) {
      const x = (W / (capped + 1)) * (i + 1) + (Math.random() * 36 - 18);
      const drop = createFrostDrop(x);
      drop.hangTimer = Math.random() * 22;
      frostDrops.push(drop);
    }
    if (frostDrops.length > 26) frostDrops.splice(0, frostDrops.length - 26);
  }

  function spawnFrostBurst(x, y, count = 16, includeGold = false) {
    const n = isMobileViewport() ? Math.min(count, 16) : Math.min(count, 34);
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.4;
      const speed = 1.4 + Math.random() * 4.0;
      const isGold = includeGold && Math.random() > 0.48;
      sparkles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 2.2 + Math.random() * 3.4,
        life: 1,
        decay: 0.02 + Math.random() * 0.022,
        color: isGold ? '#FDE68A' : (Math.random() > 0.4 ? '#E0F2FE' : '#7DD3FC'),
        diamond: Math.random() > 0.35
      });
    }
    if (sparkles.length > 140) sparkles.splice(0, sparkles.length - 140);
  }

  let lastSnowTs = performance.now();

  function animateCanvas(now) {
    requestAnimationFrame(animateCanvas);
    if (document.hidden) {
      lastSnowTs = now;
      return;
    }
    const dt = Math.min(Math.max((now - lastSnowTs) / 16.667, 0.25), 2.2);
    lastSnowTs = now;

    ctx.clearRect(0, 0, W, H);
    const mode = SNOW_MODES[modeIdx];
    mouseWind += (targetWind - mouseWind) * (0.04 * dt);

    // 1. Update & Stamp Snowflakes via GPU-accelerated drawImage
    for (let i = 0; i < snowflakes.length; i++) {
      const f = snowflakes[i];
      f.phase += f.swayFreq * dt;
      f.y += f.vy * mode.speedMul * dt;
      f.x += (f.vx + Math.sin(f.phase) * f.swayAmp + mouseWind * (f.r * 0.28)) * dt;

      if (f.y > H + 20) {
        snowflakes[i] = createSnowflake(false);
        continue;
      }
      if (f.x > W + 40) f.x = -30;
      if (f.x < -40) f.x = W + 30;

      ctx.globalAlpha = f.alpha;
      if (f.isCrystal) {
        f.angle += f.spin * dt;
        const sz = f.r * 2.4;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        ctx.drawImage(SPRITE_CRYSTAL, -sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      } else {
        const sz = f.r * 3.1;
        ctx.drawImage(SPRITE_DOT, f.x - sz / 2, f.y - sz / 2, sz, sz);
      }
    }

    // 2. Spawn & Stamp Frozen Frost Drops
    if (Math.random() < mode.dropRate * dt && frostDrops.length < 18) {
      frostDrops.push(createFrostDrop());
    }

    for (let i = frostDrops.length - 1; i >= 0; i--) {
      const d = frostDrops[i];
      if (d.hangTimer > 0) {
        d.hangTimer -= dt;
        d.grow = Math.min(1, d.grow + 0.025 * dt);
      } else {
        d.trail.push({ x: d.x, y: d.y });
        if (d.trail.length > 5) d.trail.shift();
        d.vy = Math.min(d.vy + d.gravity * dt, 11.5);
        d.y += d.vy * dt;
        d.x += mouseWind * 0.55 * dt;
      }

      const dw = 40 * d.size * d.grow;
      const dh = 52 * d.size * d.grow;
      if (d.trail.length > 1) {
        for (let k = 0; k < d.trail.length; k++) {
          const pt = d.trail[k];
          const ratio = (k + 1) / d.trail.length;
          ctx.globalAlpha = 0.28 * ratio;
          const ts = dw * 0.34 * ratio;
          ctx.drawImage(SPRITE_DOT, pt.x - ts / 2, pt.y - ts / 2, ts, ts);
        }
      }
      ctx.globalAlpha = 0.94;
      ctx.drawImage(SPRITE_FROST_DROP, d.x - dw / 2, d.y - dh * 0.54, dw, dh);

      if (d.y >= H - 8) {
        spawnFrostBurst(d.x, H - 10, 6, false);
        frostDrops.splice(i, 1);
      }
    }

    // 3. Draw Frost & Stardust Sparkle Bursts
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const sp = sparkles[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vy += 0.05 * dt;
      sp.vx *= Math.pow(0.97, dt);
      sp.life -= sp.decay * dt;

      if (sp.life <= 0) {
        sparkles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = sp.life;
      ctx.fillStyle = sp.color;
      if (sp.diamond) {
        const sz = sp.size * sp.life;
        ctx.beginPath();
        ctx.moveTo(sp.x, sp.y - sz * 1.4);
        ctx.lineTo(sp.x + sz * 0.75, sp.y);
        ctx.lineTo(sp.x, sp.y + sz * 1.4);
        ctx.lineTo(sp.x - sz * 0.75, sp.y);
        ctx.closePath();
        ctx.fill();
      } else {
        const sz = sp.size * 2.2;
        ctx.drawImage(SPRITE_DOT, sp.x - sz / 2, sp.y - sz / 2, sz, sz);
      }
    }
    ctx.globalAlpha = 1;
  }

  /* ========================================================================
     LOCKED CONTINUOUS LOOPING MP3 SONG PLAYER (audio/christmas-song.mp3)
     Starts ONLY when the gift is unwrapped, then stays locked on loop
     ======================================================================== */

  const SONG_SRC = 'audio/christmas-song.mp3';
  let hasUnwrapped = false;
  let musicPlaying = false;

  function updateMusicButtonUI() {
    el.btnMusic.classList.toggle('hidden', !hasUnwrapped);
    el.btnMusic.classList.toggle('active', musicPlaying);
    el.musicLabel.textContent = 'Playing ♪';
  }

  function startSong() {
    if (!el.bgAudio || !hasUnwrapped) return;
    if (!el.bgAudio.getAttribute('src')) {
      el.bgAudio.setAttribute('src', SONG_SRC);
    }
    el.bgAudio.loop = true;
    el.bgAudio.volume = 0.85;
    if (!el.bgAudio.paused && musicPlaying) return;
    const playPromise = el.bgAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          musicPlaying = true;
          updateMusicButtonUI();
        })
        .catch(() => {
          updateMusicButtonUI();
        });
    } else {
      musicPlaying = true;
      updateMusicButtonUI();
    }
  }

  function stopAndUnloadSong() {
    hasUnwrapped = false;
    musicPlaying = false;
    if (el.bgAudio) {
      el.bgAudio.pause();
      el.bgAudio.removeAttribute('src');
      el.bgAudio.load();
    }
    updateMusicButtonUI();
  }

  function initLockedMusic() {
    if (!el.bgAudio) return;
    stopAndUnloadSong();

    // Strictly block any playback while gift is still wrapped
    el.bgAudio.addEventListener('play', () => {
      if (!hasUnwrapped) {
        stopAndUnloadSong();
      }
    });

    // Prevent pausing once unwrapped so the song stays locked playing
    el.bgAudio.addEventListener('pause', () => {
      if (hasUnwrapped && musicPlaying) {
        el.bgAudio.play().catch(() => {});
      }
    });

    el.bgAudio.addEventListener('ended', () => {
      if (hasUnwrapped) {
        el.bgAudio.currentTime = 0;
        el.bgAudio.play().catch(() => {});
      }
    });
  }

  function toggleMusic() {
    if (!hasUnwrapped) {
      showToast('Unwrap the gift box to start the song! 🎁♪');
      return;
    }
    startSong();
    showToast('♪ Christmas song is locked on loop for LynChy ♥');
  }

  /* ========================================================================
     INTERACTIVE FLOWS & EVENT BINDING
     ======================================================================== */

  function unwrapSurprise() {
    if (el.giftBox.classList.contains('opening')) return;
    hasUnwrapped = true;
    el.giftBox.classList.add('opening');
    if (el.giftLightBeam) el.giftLightBeam.classList.add('erupt');
    startSong();

    const rect = el.giftBox.getBoundingClientRect();
    spawnFrostBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 56, true);
    triggerFrostDropWave(20);

    setTimeout(() => {
      el.introStage.classList.add('leaving');
      setTimeout(() => {
        el.introStage.classList.add('hidden');
        el.surpriseMain.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 520);
    }, 520);
  }

  function replayUnwrap() {
    stopAndUnloadSong();
    el.surpriseMain.classList.add('hidden');
    el.introStage.classList.remove('hidden', 'leaving');
    el.giftBox.classList.remove('opening');
    if (el.giftLightBeam) el.giftLightBeam.classList.remove('erupt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openLoveLetter() {
    const rect = el.btnOpenLetter.getBoundingClientRect();
    spawnFrostBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34, true);
    el.envelopeClosed.classList.add('hidden');
    el.letterPaper.classList.remove('hidden');
  }

  function shakeSnowglobe() {
    el.btnShakeGlobe.classList.remove('shaking');
    void el.btnShakeGlobe.offsetWidth;
    el.btnShakeGlobe.classList.add('shaking');

    const rect = el.btnShakeGlobe.getBoundingClientRect();
    spawnFrostBurst(rect.left + rect.width / 2, rect.top + 85, 28, true);
    triggerFrostDropWave(10);

    el.globeWishQuote.textContent = SNOWGLOBE_WISHES[wishIdx];
    wishIdx = (wishIdx + 1) % SNOWGLOBE_WISHES.length;
  }

  function bindEvents() {
    window.addEventListener('resize', resizeCanvas);

    // Subtle wind responds to horizontal pointer movement
    window.addEventListener('pointermove', (e) => {
      const normalized = (e.clientX / Math.max(1, W) - 0.5) * 2;
      targetWind = normalized * 1.1;
    }, { passive: true });

    // Prevent double-click / mobile double-tap zoom across all platforms
    document.addEventListener('dblclick', (e) => {
      e.preventDefault();
    }, { passive: false });

    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 320 && !e.target.closest('button, a')) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, { passive: false });

    document.addEventListener('gesturestart', (e) => {
      e.preventDefault();
    });

    // Click anywhere on background to scatter icy frost crystals
    document.addEventListener('click', (e) => {
      if (e.target.closest('input, textarea, form')) return;
      spawnFrostBurst(e.clientX, e.clientY, 10, false);
    });

    el.btnMusic.addEventListener('click', toggleMusic);

    el.btnSnowMode.addEventListener('click', () => {
      triggerFrostDropWave(18);
      spawnFrostBurst(W / 2, H * 0.25, 32, false);
      showToast('Winter Blizzard gust! ❄️');
    });

    el.btnUnwrapGift.addEventListener('click', unwrapSurprise);
    el.btnUnwrapCta.addEventListener('click', unwrapSurprise);
    el.btnFrostBurst.addEventListener('click', () => {
      triggerFrostDropWave(20);
      spawnFrostBurst(W / 2, H * 0.35, 36, true);
      treeShimmerWave = 1.0;
      showToast('Frozen frost shower released! ❄️✨');
    });

    if (el.btnTreeMagic) {
      el.btnTreeMagic.addEventListener('click', (e) => {
        treeShimmerWave = 1.0;
        const rect = el.btnTreeMagic.getBoundingClientRect();
        spawnFrostBurst(rect.left + rect.width / 2, rect.top + rect.height * 0.28, 32, true);
        triggerFrostDropWave(10);
        showToast('Tree lights sparkling for you! ✨🎄');
      });
    }

    el.btnOpenLetter.addEventListener('click', openLoveLetter);
    el.btnShakeGlobe.addEventListener('click', shakeSnowglobe);
    el.btnWishTrigger.addEventListener('click', shakeSnowglobe);
    el.btnRewrap.addEventListener('click', replayUnwrap);

    if (el.btnCloseLightbox) {
      el.btnCloseLightbox.addEventListener('click', () => el.lightboxModal.classList.add('hidden'));
    }
    if (el.lightboxModal) {
      el.lightboxModal.addEventListener('click', (e) => {
        if (e.target === el.lightboxModal) el.lightboxModal.classList.add('hidden');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && el.lightboxModal && !el.lightboxModal.classList.contains('hidden')) {
        el.lightboxModal.classList.add('hidden');
      }
    });
  }

  /* ========================================================================
     REALISTIC PROCEDURAL EVERGREEN CHRISTMAS TREE (High-DPI Canvas)
     Layered drooping pine boughs, ~2,500 individual needles, snow pillows,
     3D specular glass baubles, wrapped gifts, and 60fps twinkling fairy lights
     ======================================================================== */

  let treeShimmerWave = 0;

  function initRealisticTree() {
    const canvas = el.realTreeCanvas;
    if (!canvas) return;
    const tCtx = canvas.getContext('2d');
    const logicalW = 420;
    const logicalH = 490;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = logicalW * scale;
    canvas.height = logicalH * scale;
    tCtx.setTransform(scale, 0, 0, scale, 0, 0);

    // Deterministic PRNG so the tree looks consistently lush & natural
    let seed = 20261225;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    // Offscreen static canvas for crisp needles, snow, bark, ornaments & gifts
    const staticCanvas = document.createElement('canvas');
    staticCanvas.width = logicalW * scale;
    staticCanvas.height = logicalH * scale;
    const sCtx = staticCanvas.getContext('2d');
    sCtx.setTransform(scale, 0, 0, scale, 0, 0);

    const cx = logicalW / 2;
    const topY = 58;
    const baseY = 388;

    // 1. Soft snowy ground drift + tree floor shadow
    const snowGround = sCtx.createRadialGradient(cx, 434, 24, cx, 438, 186);
    snowGround.addColorStop(0, 'rgba(224, 242, 254, 0.36)');
    snowGround.addColorStop(0.58, 'rgba(147, 197, 253, 0.16)');
    snowGround.addColorStop(1, 'rgba(147, 197, 253, 0)');
    sCtx.fillStyle = snowGround;
    sCtx.beginPath();
    sCtx.ellipse(cx, 438, 184, 34, 0, 0, Math.PI * 2);
    sCtx.fill();

    // 2. Realistic Textured Wooden Trunk
    const trunkGrad = sCtx.createLinearGradient(cx - 18, 0, cx + 18, 0);
    trunkGrad.addColorStop(0, '#2A150A');
    trunkGrad.addColorStop(0.42, '#5C331C');
    trunkGrad.addColorStop(0.75, '#3E2010');
    trunkGrad.addColorStop(1, '#1E0E06');
    sCtx.fillStyle = trunkGrad;
    sCtx.beginPath();
    sCtx.moveTo(cx - 13, 358);
    sCtx.lineTo(cx + 13, 358);
    sCtx.lineTo(cx + 21, 416);
    sCtx.lineTo(cx - 21, 416);
    sCtx.closePath();
    sCtx.fill();

    // Subtle bark grooves
    sCtx.strokeStyle = 'rgba(20, 10, 4, 0.45)';
    sCtx.lineWidth = 1.2;
    for (let i = -10; i <= 10; i += 4) {
      sCtx.beginPath();
      sCtx.moveTo(cx + i, 362);
      sCtx.quadraticCurveTo(cx + i + (rand() - 0.5) * 3, 390, cx + i * 1.25, 414);
      sCtx.stroke();
    }

    // Helper: draw one realistic pine bough filled with hundreds of directional needles
    function drawPineBough(x0, y0, x1, y1, depthShade, needleCount) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const len = Math.hypot(dx, dy);
      const baseAngle = Math.atan2(dy, dx);

      // Woody inner twig shadow
      sCtx.strokeStyle = 'rgba(18, 38, 24, 0.72)';
      sCtx.lineWidth = Math.max(1.2, 2.8 * (1 - depthShade * 0.4));
      sCtx.beginPath();
      sCtx.moveTo(x0, y0);
      sCtx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 5, x1, y1);
      sCtx.stroke();

      // Radiating evergreen pine needles along bough
      for (let i = 0; i < needleCount; i++) {
        const u = i / needleCount;
        const px = x0 + dx * u;
        const py = y0 + dy * u + Math.sin(u * Math.PI) * 4.5;
        const side = i % 2 === 0 ? 1 : -1;
        const spread = (0.38 + rand() * 0.62) * side;
        const nLen = (7 + rand() * 10) * (1 - u * 0.32);
        const a = baseAngle + spread;

        // Multi-tone natural fir green palette
        const gBase = 48 + Math.round(depthShade * 48 + u * 26 + rand() * 18);
        const rBase = 8 + Math.round(depthShade * 14 + u * 10);
        const bBase = 28 + Math.round(depthShade * 24 + u * 18);
        sCtx.strokeStyle = `rgb(${rBase}, ${gBase}, ${bBase})`;
        sCtx.lineWidth = 1.05 + rand() * 0.75;
        sCtx.beginPath();
        sCtx.moveTo(px, py);
        sCtx.lineTo(px + Math.cos(a) * nLen, py + Math.sin(a) * nLen);
        sCtx.stroke();

        // Frosted silvery-green needle highlights near tips
        if (u > 0.62 && rand() > 0.66) {
          sCtx.strokeStyle = 'rgba(205, 238, 250, 0.45)';
          sCtx.lineWidth = 0.9;
          sCtx.beginPath();
          sCtx.moveTo(px, py);
          sCtx.lineTo(px + Math.cos(a) * (nLen * 0.92), py + Math.sin(a) * (nLen * 0.92));
          sCtx.stroke();
        }
      }

      // Soft natural snow tuft perched on upper branch tip
      if (len > 22 && depthShade > 0.25) {
        const snowCount = Math.max(2, Math.floor(len / 20));
        for (let k = 0; k < snowCount; k++) {
          const u = 0.42 + (k / snowCount) * 0.52;
          const sx = x0 + dx * u + (rand() - 0.5) * 4;
          const sy = y0 + dy * u - 1.5;
          const rx = 5 + rand() * 7;
          const ry = 2.4 + rand() * 2.5;
          const sg = sCtx.createLinearGradient(sx, sy - ry, sx, sy + ry);
          sg.addColorStop(0, 'rgba(248, 250, 252, 0.92)');
          sg.addColorStop(0.65, 'rgba(224, 242, 254, 0.78)');
          sg.addColorStop(1, 'rgba(125, 211, 252, 0.18)');
          sCtx.fillStyle = sg;
          sCtx.beginPath();
          sCtx.ellipse(sx, sy, rx, ry, baseAngle * 0.25, 0, Math.PI * 2);
          sCtx.fill();
        }
      }
    }

    // 3. Build 14 Lush Evergreen Tiers (Back shadow layer -> Mid -> Front lit boughs)
    const tiers = 14;
    const fairyLights = [];
    const ornaments = [];

    for (let t = tiers - 1; t >= 0; t--) {
      const progress = t / (tiers - 1); // 0 = top, 1 = bottom
      const y = topY + progress * (baseY - topY);
      const maxHalfW = 14 + Math.pow(progress, 0.92) * 136;

      // Dark interior silhouette depth cone segment
      sCtx.fillStyle = 'rgba(5, 24, 16, 0.85)';
      sCtx.beginPath();
      sCtx.moveTo(cx, y - 22);
      sCtx.lineTo(cx + maxHalfW * 0.78, y + 18);
      sCtx.lineTo(cx - maxHalfW * 0.78, y + 18);
      sCtx.closePath();
      sCtx.fill();

      // Back shadow boughs
      const boughPairs = Math.max(2, Math.round(2 + progress * 5));
      for (let b = 0; b < boughPairs; b++) {
        const frac = (b + 0.5) / boughPairs;
        const reach = maxHalfW * (0.55 + frac * 0.48);
        const droop = 10 + progress * 20 + rand() * 8;
        drawPineBough(cx - 4, y - 4, cx - reach, y + droop, 0.25, Math.round(18 + reach * 0.34));
        drawPineBough(cx + 4, y - 4, cx + reach, y + droop, 0.25, Math.round(18 + reach * 0.34));
      }

      // Front sunlit evergreen boughs sweeping outward and forward
      const frontBoughs = Math.max(3, Math.round(3 + progress * 6));
      for (let b = 0; b < frontBoughs; b++) {
        const span = -1 + (2 * b) / Math.max(1, frontBoughs - 1);
        const tx = cx + span * maxHalfW * (0.86 + rand() * 0.16);
        const ty = y + 14 + (1 - Math.abs(span)) * 12 + rand() * 7;
        drawPineBough(
          cx + span * 6,
          y - 2,
          tx,
          ty,
          0.62 + (1 - Math.abs(span)) * 0.34,
          Math.round(20 + Math.hypot(tx - cx, ty - y) * 0.36)
        );
      }

      // Collect fairy lights draped in a gentle swag across this tier
      if (t > 0) {
        const bulbs = Math.max(3, Math.round(3 + progress * 7));
        for (let k = 0; k < bulbs; k++) {
          const u = (k + 0.5) / bulbs;
          const lx = cx - maxHalfW * 0.8 + u * (maxHalfW * 1.6);
          const sag = Math.sin(u * Math.PI) * (10 + progress * 10);
          const ly = y + 2 + sag + (rand() - 0.5) * 6;
          const palette = ['#FFF7D6', '#FDE047', '#FBBF24', '#BAE6FD'];
          fairyLights.push({
            x: lx,
            y: ly,
            r: 2.2 + rand() * 1.6,
            color: palette[Math.floor(rand() * palette.length)],
            phase: rand() * Math.PI * 2,
            speed: 0.03 + rand() * 0.05,
            tier: progress
          });
        }
      }

      // Collect glossy glass baubles positioned naturally inside boughs
      if (t >= 2 && t <= tiers - 1) {
        const orbCount = Math.max(1, Math.round(1 + progress * 3.5));
        for (let o = 0; o < orbCount; o++) {
          const u = (o + 0.5) / orbCount;
          const ox = cx - maxHalfW * 0.72 + u * (maxHalfW * 1.44) + (rand() - 0.5) * 14;
          const oy = y + 8 + (rand() - 0.5) * 10;
          const orbTypes = [
            { hi: '#FEF9C3', mid: '#F59E0B', lo: '#78350F' }, // Champagne Gold
            { hi: '#FECDD3', mid: '#E11D48', lo: '#7F1D1D' }, // Ruby Red
            { hi: '#E0F2FE', mid: '#38BDF8', lo: '#0C4A6E' }, // Frosted Ice Blue
            { hi: '#FFFFFF', mid: '#CBD5E1', lo: '#475569' }  // Pearl Silver
          ];
          ornaments.push({
            x: ox,
            y: oy,
            r: 5.5 + rand() * 3.4,
            style: orbTypes[Math.floor(rand() * orbTypes.length)]
          });
        }
      }
    }

    // 4. Draw Subtle Golden Garland Wire
    sCtx.strokeStyle = 'rgba(253, 224, 71, 0.28)';
    sCtx.lineWidth = 1.1;
    for (let t = 2; t < tiers; t += 2) {
      const progress = t / (tiers - 1);
      const y = topY + progress * (baseY - topY);
      const hw = 14 + Math.pow(progress, 0.92) * 116;
      sCtx.beginPath();
      sCtx.moveTo(cx - hw, y);
      sCtx.quadraticCurveTo(cx, y + 24, cx + hw, y - 3);
      sCtx.stroke();
    }

    // 5. Render 3D Specular Glass Ornaments onto static layer
    ornaments.forEach((orb) => {
      // Soft drop shadow on pine needles
      sCtx.fillStyle = 'rgba(2, 10, 8, 0.45)';
      sCtx.beginPath();
      sCtx.arc(orb.x + 1.5, orb.y + 2, orb.r, 0, Math.PI * 2);
      sCtx.fill();

      // Gold ornament crown cap
      sCtx.fillStyle = '#FCD34D';
      sCtx.fillRect(orb.x - 2, orb.y - orb.r - 2.2, 4, 2.8);

      // 3D Sphere Gradient
      const g = sCtx.createRadialGradient(
        orb.x - orb.r * 0.34,
        orb.y - orb.r * 0.34,
        orb.r * 0.12,
        orb.x,
        orb.y,
        orb.r
      );
      g.addColorStop(0, orb.style.hi);
      g.addColorStop(0.5, orb.style.mid);
      g.addColorStop(1, orb.style.lo);
      sCtx.fillStyle = g;
      sCtx.beginPath();
      sCtx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      sCtx.fill();

      // Crisp specular gloss reflection
      sCtx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      sCtx.beginPath();
      sCtx.ellipse(orb.x - orb.r * 0.32, orb.y - orb.r * 0.32, orb.r * 0.24, orb.r * 0.14, -0.6, 0, Math.PI * 2);
      sCtx.fill();
    });

    // 6. Abundant Pile of 9 Luxury Wrapped Christmas Presents In Front of Tree
    function drawGift(gx, gy, gw, gh, c1, c2, rib, pattern = 'solid') {
      sCtx.save();
      sCtx.shadowColor = 'rgba(0, 0, 0, 0.52)';
      sCtx.shadowBlur = 11;
      sCtx.shadowOffsetY = 5;
      const g = sCtx.createLinearGradient(gx, gy, gx + gw, gy + gh);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      sCtx.fillStyle = g;
      sCtx.beginPath();
      sCtx.roundRect(gx, gy, gw, gh, 4.5);
      sCtx.fill();
      sCtx.restore();

      // Subtle wrapping patterns (stripes or gold polka dots)
      sCtx.save();
      sCtx.beginPath();
      sCtx.roundRect(gx, gy, gw, gh, 4.5);
      sCtx.clip();
      if (pattern === 'stripes') {
        sCtx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        sCtx.lineWidth = 4;
        for (let sx = gx - gh; sx < gx + gw + gh; sx += 11) {
          sCtx.beginPath();
          sCtx.moveTo(sx, gy);
          sCtx.lineTo(sx + gh, gy + gh);
          sCtx.stroke();
        }
      } else if (pattern === 'dots') {
        sCtx.fillStyle = 'rgba(254, 240, 138, 0.25)';
        for (let dx = gx + 6; dx < gx + gw - 4; dx += 11) {
          for (let dy = gy + 6; dy < gy + gh - 4; dy += 10) {
            sCtx.beginPath();
            sCtx.arc(dx, dy, 1.8, 0, Math.PI * 2);
            sCtx.fill();
          }
        }
      }
      // Top lid bevel highlight
      sCtx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      sCtx.fillRect(gx, gy, gw, 6);
      sCtx.restore();

      // Satin Ribbon Cross-Bands
      sCtx.fillStyle = rib;
      sCtx.fillRect(gx + gw / 2 - 3.5, gy, 7, gh);
      sCtx.fillRect(gx, gy + gh / 2 - 2.8, gw, 5.6);

      // Sculpted Ribbon Bow on Top
      sCtx.strokeStyle = rib;
      sCtx.lineWidth = 2.4;
      sCtx.beginPath();
      sCtx.ellipse(gx + gw / 2 - 6, gy - 2.5, 6, 3.4, -0.38, 0, Math.PI * 2);
      sCtx.ellipse(gx + gw / 2 + 6, gy - 2.5, 6, 3.4, 0.38, 0, Math.PI * 2);
      sCtx.stroke();
      sCtx.fillStyle = rib;
      sCtx.beginPath();
      sCtx.arc(gx + gw / 2, gy - 1, 2.8, 0, Math.PI * 2);
      sCtx.fill();

      // Tiny frost edge glint
      sCtx.fillStyle = 'rgba(224, 242, 254, 0.45)';
      sCtx.fillRect(gx + 3, gy, gw * 0.28, 1.5);
    }

    // Back row of taller gifts tucked right under the snowy boughs
    drawGift(cx - 134, 380, 52, 46, '#7E22CE', '#4C1D95', '#FDE68A', 'dots');
    drawGift(cx + 82,  378, 54, 48, '#0369A1', '#0C4A6E', '#FEF08A', 'stripes');
    drawGift(cx - 72,  384, 58, 44, '#047857', '#064E3B', '#FDE047', 'stripes');
    drawGift(cx + 16,  382, 60, 46, '#B45309', '#78350F', '#FFFBEB', 'dots');

    // Middle & Front overflowing row of presents directly in front of the tree
    drawGift(cx - 116, 412, 56, 40, '#DC2626', '#881337', '#FDE047', 'stripes');
    drawGift(cx + 58,  414, 58, 38, '#1D4ED8', '#172554', '#FEF08A', 'dots');
    drawGift(cx - 56,  416, 62, 42, '#FFFBEB', '#E7D8C3', '#DC2626', 'stripes');
    drawGift(cx + 4,   418, 56, 40, '#BE123C', '#7F1D1D', '#FDE68A', 'solid');

    // Cute small stacked jewel gift box perched right on top in center-front
    drawGift(cx - 22,  394, 38, 26, '#F59E0B', '#B45309', '#FFFDF7', 'dots');

    // Festive Decorations Under the Christmas Tree: Candy Canes, Holly, Ornaments & Gingerbread Couple!
    function drawCandyCane(x, y, angle) {
      sCtx.save();
      sCtx.translate(x, y);
      sCtx.rotate(angle);
      sCtx.lineCap = 'round';
      sCtx.strokeStyle = '#FFFFFF';
      sCtx.lineWidth = 5;
      sCtx.beginPath();
      sCtx.moveTo(0, 22);
      sCtx.lineTo(0, 4);
      sCtx.arc(6, 4, 6, Math.PI, 0, false);
      sCtx.stroke();

      sCtx.strokeStyle = '#DC2626';
      sCtx.lineWidth = 5;
      sCtx.setLineDash([4, 4]);
      sCtx.beginPath();
      sCtx.moveTo(0, 22);
      sCtx.lineTo(0, 4);
      sCtx.arc(6, 4, 6, Math.PI, 0, false);
      sCtx.stroke();
      sCtx.setLineDash([]);
      sCtx.restore();
    }

    function drawMiniGingerbread(gx, gy, isGirl) {
      sCtx.save();
      sCtx.translate(gx, gy);
      // Soft snow shadow
      sCtx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      sCtx.beginPath();
      sCtx.ellipse(0, 2, 13, 3.5, 0, 0, Math.PI * 2);
      sCtx.fill();

      // Arms & legs
      sCtx.strokeStyle = '#B85D1F';
      sCtx.lineWidth = 6.5;
      sCtx.lineCap = 'round';
      sCtx.beginPath();
      sCtx.moveTo(-4, -10); sCtx.lineTo(-6, -1);
      sCtx.moveTo(4, -10);  sCtx.lineTo(6, -1);
      sCtx.moveTo(-11, -19); sCtx.lineTo(11, -19);
      sCtx.stroke();

      // Cookie body (dress flare for Gingerbread Girl)
      sCtx.fillStyle = '#C96F2E';
      if (isGirl) {
        sCtx.beginPath();
        sCtx.moveTo(-6, -24); sCtx.lineTo(6, -24);
        sCtx.lineTo(11, -7);  sCtx.lineTo(-11, -7);
        sCtx.closePath();
        sCtx.fill();
        // White icing scalloped skirt hem
        sCtx.strokeStyle = '#FFFFFF';
        sCtx.lineWidth = 1.6;
        sCtx.beginPath();
        sCtx.moveTo(-10, -9); sCtx.quadraticCurveTo(-5, -6, 0, -9);
        sCtx.quadraticCurveTo(5, -6, 10, -9);
        sCtx.stroke();
      } else {
        sCtx.beginPath();
        sCtx.roundRect(-7, -24, 14, 16, 6);
        sCtx.fill();
      }

      // Cookie head
      sCtx.fillStyle = '#C96F2E';
      sCtx.beginPath();
      sCtx.arc(0, -31, 8.8, 0, Math.PI * 2);
      sCtx.fill();

      // Icing eyes, rosy cheeks & sweet smile
      sCtx.fillStyle = '#FFFFFF';
      sCtx.beginPath();
      sCtx.arc(-3, -32.5, 1.4, 0, Math.PI * 2);
      sCtx.arc(3, -32.5, 1.4, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.fillStyle = 'rgba(251, 113, 133, 0.72)';
      sCtx.beginPath();
      sCtx.arc(-5, -29.8, 1.6, 0, Math.PI * 2);
      sCtx.arc(5, -29.8, 1.6, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.strokeStyle = '#FFFFFF';
      sCtx.lineWidth = 1.2;
      sCtx.beginPath();
      sCtx.arc(0, -30, 3.2, 0.2, Math.PI - 0.2);
      sCtx.stroke();

      // Candy buttons
      sCtx.fillStyle = '#EF4444';
      sCtx.beginPath(); sCtx.arc(0, -19, 1.7, 0, Math.PI * 2); sCtx.fill();
      sCtx.fillStyle = '#22C55E';
      sCtx.beginPath(); sCtx.arc(0, -14, 1.7, 0, Math.PI * 2); sCtx.fill();

      // Cute bow on Girl's head or Red Bowtie + Santa hat on Boy
      if (isGirl) {
        sCtx.fillStyle = '#F43F5E';
        sCtx.beginPath();
        sCtx.moveTo(4, -38); sCtx.lineTo(10, -41); sCtx.lineTo(9, -34); sCtx.closePath();
        sCtx.moveTo(4, -38); sCtx.lineTo(-1, -42); sCtx.lineTo(-1, -35); sCtx.closePath();
        sCtx.fill();
        sCtx.fillStyle = '#FDE047';
        sCtx.beginPath(); sCtx.arc(4, -38, 1.6, 0, Math.PI * 2); sCtx.fill();
      } else {
        sCtx.fillStyle = '#DC2626';
        sCtx.beginPath();
        sCtx.moveTo(0, -23); sCtx.lineTo(-4.5, -25.5); sCtx.lineTo(-4.5, -20.5); sCtx.closePath();
        sCtx.moveTo(0, -23); sCtx.lineTo(4.5, -25.5); sCtx.lineTo(4.5, -20.5); sCtx.closePath();
        sCtx.fill();
        sCtx.fillStyle = '#DC2626';
        sCtx.beginPath(); sCtx.moveTo(-7, -37); sCtx.lineTo(1, -46); sCtx.lineTo(8, -37); sCtx.closePath(); sCtx.fill();
        sCtx.fillStyle = '#FFFFFF';
        sCtx.beginPath(); sCtx.roundRect(-8, -38.5, 16, 3.4, 1.7); sCtx.fill();
        sCtx.beginPath(); sCtx.arc(1, -46, 2.2, 0, Math.PI * 2); sCtx.fill();
      }
      sCtx.restore();
    }

    // Holly & Red Berries tucked along the snowy gift bed
    function drawFloorHolly(hx, hy) {
      sCtx.save();
      sCtx.translate(hx, hy);
      sCtx.fillStyle = '#15803D';
      sCtx.beginPath(); sCtx.ellipse(-6, 0, 7, 3.2, -0.35, 0, Math.PI * 2); sCtx.fill();
      sCtx.beginPath(); sCtx.ellipse(6, 0, 7, 3.2, 0.35, 0, Math.PI * 2); sCtx.fill();
      sCtx.fillStyle = '#EF4444';
      sCtx.beginPath(); sCtx.arc(0, -1, 2.4, 0, Math.PI * 2); sCtx.fill();
      sCtx.beginPath(); sCtx.arc(-2.5, 1.5, 2, 0, Math.PI * 2); sCtx.fill();
      sCtx.beginPath(); sCtx.arc(2.5, 1.5, 2, 0, Math.PI * 2); sCtx.fill();
      sCtx.restore();
    }

    // Place Candy Canes, Holly, Dropped Ornaments & Gingerbread Boy + Girl under the Tree!
    drawCandyCane(cx - 122, 434, -0.32);
    drawCandyCane(cx + 114, 434, 0.28);
    drawFloorHolly(cx - 58, 458);
    drawFloorHolly(cx + 62, 458);
    drawFloorHolly(cx, 462);

    // Sparkling fallen baubles resting on the snowdrift
    [
      { x: cx - 88, y: 454, r: 6.5, c1: '#FEF08A', c2: '#B45309' },
      { x: cx + 88, y: 454, r: 6.5, c1: '#FECDD3', c2: '#9F1239' },
      { x: cx + 28, y: 460, r: 5.5, c1: '#E0F2FE', c2: '#0369A1' }
    ].forEach((b) => {
      const bg = sCtx.createRadialGradient(b.x - 2, b.y - 2, 1, b.x, b.y, b.r);
      bg.addColorStop(0, b.c1);
      bg.addColorStop(1, b.c2);
      sCtx.fillStyle = bg;
      sCtx.beginPath(); sCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2); sCtx.fill();
    });

    // Cute Gingerbread Boy & Gingerbread Girl standing happily in front of the presents!
    drawMiniGingerbread(cx - 24, 464, false);
    drawMiniGingerbread(cx + 12, 464, true);

    // Pre-render bokeh fairy-light glow sprites ONCE (eliminates 70+ createRadialGradient calls/frame!)
    const lightSprites = {};
    ['#FFF7D6', '#FDE047', '#FBBF24', '#BAE6FD'].forEach((col) => {
      const c = document.createElement('canvas');
      c.width = 48; c.height = 48;
      const g = c.getContext('2d');
      const rg = g.createRadialGradient(24, 24, 1, 24, 24, 23);
      rg.addColorStop(0, '#FFFFFF');
      rg.addColorStop(0.28, col);
      rg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, 48, 48);
      lightSprites[col] = c;
    });

    // Visibility culling: pause tree animation when hidden or scrolled off-screen
    let treeVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        treeVisible = entries[0].isIntersecting;
      }, { threshold: 0.01 }).observe(canvas);
    }

    // 7. Live 60fps Delta-Time Animation Loop: Star Glow + Sprite-Stamped Fairy Lights
    let tick = 0;
    let lastTreeTs = performance.now();
    function renderTreeFrame(now) {
      requestAnimationFrame(renderTreeFrame);
      if (document.hidden || !treeVisible || el.surpriseMain.classList.contains('hidden')) {
        lastTreeTs = now;
        return;
      }
      const dt = Math.min(Math.max((now - lastTreeTs) / 16.667, 0.25), 2.2);
      lastTreeTs = now;
      tick += dt;
      tCtx.clearRect(0, 0, logicalW, logicalH);

      // Draw crisp pre-rendered evergreen tree, snow, baubles & gifts
      tCtx.drawImage(staticCanvas, 0, 0, logicalW, logicalH);

      if (treeShimmerWave > 0.005) {
        treeShimmerWave *= Math.pow(0.965, dt);
      } else {
        treeShimmerWave = 0;
      }

      // Stamp pre-rendered fairy light sprites with additive bloom (zero per-frame gradient allocations!)
      tCtx.save();
      tCtx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < fairyLights.length; i++) {
        const l = fairyLights[i];
        const pulse = 0.55 + 0.45 * Math.sin(tick * l.speed + l.phase);
        const boost = treeShimmerWave * Math.max(0, 1 - Math.abs(l.tier - (1 - treeShimmerWave)) * 2.5);
        const intensity = Math.min(1.4, pulse + boost * 0.9);
        const sz = l.r * (6.8 + intensity * 5.2);
        const sprite = lightSprites[l.color] || lightSprites['#FDE047'];
        tCtx.globalAlpha = Math.min(1, 0.48 + intensity * 0.48);
        tCtx.drawImage(sprite, l.x - sz / 2, l.y - sz / 2, sz, sz);
      }

      // Draw Radiant Golden Star Topper at Crown
      const starX = cx;
      const starY = topY - 12;
      const starPulse = 0.85 + 0.15 * Math.sin(tick * 0.05) + treeShimmerWave * 0.4;
      const starSz = 88 * starPulse;
      tCtx.globalAlpha = 0.92;
      tCtx.drawImage(lightSprites['#FDE047'], starX - starSz / 2, starY - starSz / 2, starSz, starSz);

      tCtx.strokeStyle = 'rgba(254, 249, 195, 0.72)';
      tCtx.lineWidth = 1.4;
      const rayLen = 28 * starPulse;
      tCtx.beginPath();
      tCtx.moveTo(starX - rayLen, starY);
      tCtx.lineTo(starX + rayLen, starY);
      tCtx.moveTo(starX, starY - rayLen);
      tCtx.lineTo(starX, starY + rayLen);
      tCtx.stroke();
      tCtx.restore();

      // Crisp 3D 5-Pointed Golden Star Shape
      tCtx.save();
      tCtx.translate(starX, starY);
      const sGrad = tCtx.createRadialGradient(-3, -3, 1, 0, 0, 18);
      sGrad.addColorStop(0, '#FFFBEB');
      sGrad.addColorStop(0.55, '#FDE047');
      sGrad.addColorStop(1, '#D97706');
      tCtx.fillStyle = sGrad;
      tCtx.beginPath();
      for (let i = 0; i < 10; i++) {
        const rad = i % 2 === 0 ? 18 : 7.5;
        const ang = (Math.PI / 5) * i - Math.PI / 2;
        if (i === 0) tCtx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        else tCtx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      }
      tCtx.closePath();
      tCtx.fill();
      tCtx.restore();
    }

    requestAnimationFrame(renderTreeFrame);
  }

  /* ========================================================================
     ROYAL STANDING CHRISTMAS NUTCRACKER GUARDS (Handcrafted SVG)
     ======================================================================== */

  function createNutcrackerSvg(variant = 'crimson', uid = '0') {
    const isNavy = variant === 'navy';
    const coatDark = isNavy ? '#172554' : '#7F1D1D';
    const coatLight = isNavy ? '#2563EB' : '#DC2626';
    const pants = isNavy ? '#E2E8F0' : '#0F172A';
    const gem = isNavy ? '#38BDF8' : '#FB7185';
    const staffSide = isNavy ? 'left' : 'right';
    const key = `${variant}-${uid}`;

    return `
      <svg viewBox="0 0 120 240" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="ncCoat-${key}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="${coatDark}"/>
            <stop offset="42%" stop-color="${coatLight}"/>
            <stop offset="100%" stop-color="${coatDark}"/>
          </linearGradient>
          <linearGradient id="ncGold-${key}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFBEB"/>
            <stop offset="45%" stop-color="#FDE047"/>
            <stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
          <linearGradient id="ncHat-${key}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0F172A"/>
            <stop offset="45%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#090E1A"/>
          </linearGradient>
        </defs>

        <!-- Snowy Gilded Pedestal -->
        <ellipse cx="60" cy="229" rx="40" ry="8" fill="rgba(224,242,254,0.28)"/>
        <rect x="24" y="216" width="72" height="14" rx="5" fill="url(#ncGold-${key})" stroke="#78350F" stroke-width="1.2"/>
        <rect x="30" y="210" width="60" height="8" rx="3" fill="${coatDark}" stroke="#FDE68A" stroke-width="1"/>

        <!-- Royal Boots & Legs -->
        <rect x="42" y="162" width="14" height="30" rx="4" fill="${pants}" stroke="rgba(255,255,255,0.2)"/>
        <rect x="64" y="162" width="14" height="30" rx="4" fill="${pants}" stroke="rgba(255,255,255,0.2)"/>
        <path d="M40 186 H57 V211 H37 Q37 203 40 201 Z" fill="#0F172A" stroke="#475569" stroke-width="1"/>
        <path d="M63 186 H80 V201 Q83 203 83 211 H63 Z" fill="#0F172A" stroke="#475569" stroke-width="1"/>
        <rect x="40" y="185" width="17" height="4" rx="1.5" fill="url(#ncGold-${key})"/>
        <rect x="63" y="185" width="17" height="4" rx="1.5" fill="url(#ncGold-${key})"/>

        <!-- Golden Ceremonial Scepter / Candy Staff -->
        ${
          staffSide === 'right'
            ? `<line x1="100" y1="68" x2="100" y2="212" stroke="url(#ncGold-${key})" stroke-width="4.5" stroke-linecap="round"/>
               <circle cx="100" cy="64" r="8" fill="url(#ncGold-${key})" stroke="#FFFBEB" stroke-width="1.2"/>
               <circle cx="100" cy="64" r="3.5" fill="${gem}"/>`
            : `<line x1="20" y1="68" x2="20" y2="212" stroke="url(#ncGold-${key})" stroke-width="4.5" stroke-linecap="round"/>
               <circle cx="20" cy="64" r="8" fill="url(#ncGold-${key})" stroke="#FFFBEB" stroke-width="1.2"/>
               <circle cx="20" cy="64" r="3.5" fill="${gem}"/>`
        }

        <!-- Arms & White Gloves -->
        <rect x="20" y="106" width="15" height="44" rx="7" fill="url(#ncCoat-${key})" stroke="rgba(253,230,138,0.35)"/>
        <rect x="85" y="106" width="15" height="44" rx="7" fill="url(#ncCoat-${key})" stroke="rgba(253,230,138,0.35)"/>
        <rect x="20" y="139" width="15" height="5" rx="2" fill="url(#ncGold-${key})"/>
        <rect x="85" y="139" width="15" height="5" rx="2" fill="url(#ncGold-${key})"/>
        <circle cx="27.5" cy="150" r="6.5" fill="#FFFDF7" stroke="#CBD5E1"/>
        <circle cx="92.5" cy="150" r="6.5" fill="#FFFDF7" stroke="#CBD5E1"/>

        <!-- Royal Tailcoat Torso -->
        <path d="M35 104 H85 L89 166 H31 Z" fill="url(#ncCoat-${key})" stroke="rgba(253,230,138,0.45)" stroke-width="1.2"/>
        <!-- White Fur Hem -->
        <rect x="30" y="161" width="60" height="7" rx="3.5" fill="#F8FAFC"/>

        <!-- Gold Braided Epaulettes -->
        <ellipse cx="32" cy="106" rx="11" ry="6" fill="url(#ncGold-${key})"/>
        <ellipse cx="88" cy="106" rx="11" ry="6" fill="url(#ncGold-${key})"/>

        <!-- Royal Gold Frogging Braids & Brass Buttons -->
        <line x1="42" y1="115" x2="78" y2="115" stroke="url(#ncGold-${key})" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="44" y1="126" x2="76" y2="126" stroke="url(#ncGold-${key})" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="45" y1="137" x2="75" y2="137" stroke="url(#ncGold-${key})" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="42" cy="115" r="2.6" fill="#FFFBEB"/><circle cx="78" cy="115" r="2.6" fill="#FFFBEB"/>
        <circle cx="44" cy="126" r="2.6" fill="#FFFBEB"/><circle cx="76" cy="126" r="2.6" fill="#FFFBEB"/>
        <circle cx="45" cy="137" r="2.6" fill="#FFFBEB"/><circle cx="75" cy="137" r="2.6" fill="#FFFBEB"/>

        <!-- Belt & Gold Buckle -->
        <rect x="33" y="145" width="54" height="10" rx="2" fill="#0F172A"/>
        <rect x="52" y="143" width="16" height="14" rx="2.5" fill="none" stroke="url(#ncGold-${key})" stroke-width="2.8"/>

        <!-- Fluffy Hair Sides & Head -->
        <path d="M35 66 Q26 78 30 96 Q35 98 38 92 Z" fill="#F8FAFC"/>
        <path d="M85 66 Q94 78 90 96 Q85 98 82 92 Z" fill="#F8FAFC"/>
        <rect x="38" y="56" width="44" height="48" rx="14" fill="#FDE1C8" stroke="#E7B794" stroke-width="1"/>

        <!-- Eyes, Brows & Rosy Cheeks -->
        <path d="M44 68 Q49 64 54 67" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M66 67 Q71 64 76 68" stroke="#334155" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="49" cy="74" r="3.4" fill="#0F172A"/><circle cx="50" cy="72.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="71" cy="74" r="3.4" fill="#0F172A"/><circle cx="72" cy="72.8" r="1.1" fill="#FFFFFF"/>
        <circle cx="44" cy="82" r="4.8" fill="rgba(251,113,133,0.55)"/>
        <circle cx="76" cy="82" r="4.8" fill="rgba(251,113,133,0.55)"/>
        <!-- Wooden Nose -->
        <path d="M60 73 L63 82 L57 82 Z" fill="#E8B088"/>

        <!-- Nutcracker Wooden Jaw / Teeth -->
        <rect x="50" y="90" width="20" height="8" rx="2" fill="#FFFDF7" stroke="#CBD5E1" stroke-width="1"/>
        <line x1="55" y1="90" x2="55" y2="98" stroke="#CBD5E1"/>
        <line x1="60" y1="90" x2="60" y2="98" stroke="#CBD5E1"/>
        <line x1="65" y1="90" x2="65" y2="98" stroke="#CBD5E1"/>

        <!-- Curled White Mustache & Beard -->
        <path d="M60 87 Q48 83 38 89 Q46 94 60 90 Q74 94 82 89 Q72 83 60 87 Z" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="0.8"/>
        <path d="M48 97 Q60 116 72 97 Q60 102 48 97 Z" fill="#F8FAFC"/>

        <!-- Tall Royal Shako Hat with Gold Plume & Crest -->
        <path d="M34 58 L30 20 Q60 12 90 20 L86 58 Z" fill="url(#ncHat-${key})" stroke="rgba(253,230,138,0.5)" stroke-width="1.2"/>
        <rect x="33" y="52" width="54" height="8" rx="3" fill="url(#ncGold-${key})"/>
        <path d="M35 28 Q60 22 85 28" stroke="url(#ncGold-${key})" stroke-width="2.5"/>
        <!-- Crest Medallion & Gem -->
        <polygon points="60,26 67,38 60,48 53,38" fill="url(#ncGold-${key})"/>
        <circle cx="60" cy="38" r="3.6" fill="${gem}"/>
        <!-- Top Gold Crown Plume -->
        <circle cx="60" cy="13" r="6" fill="url(#ncGold-${key})"/>
      </svg>
    `;
  }

  function initNutcrackers() {
    document.querySelectorAll('[data-nutcracker]').forEach((btn, idx) => {
      const variant = btn.dataset.variant === 'navy' ? 'navy' : 'crimson';
      btn.innerHTML = createNutcrackerSvg(variant, String(idx));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.remove('saluting');
        void btn.offsetWidth;
        btn.classList.add('saluting');
        const rect = btn.getBoundingClientRect();
        spawnFrostBurst(rect.left + rect.width / 2, rect.top + 36, 22, true);
        showToast('Royal Nutcracker salutes LynChy! 🎺✨');
      });
    });
  }

  /* ========================================================================
     COZY CRACKLING CHRISTMAS FIREWOOD HEARTH + ZOROQT & LYNCHY CHARACTERS
     ======================================================================== */

  function initFirewoodHearth() {
    const canvas = el.firewoodCanvas;
    if (!canvas) return;
    const fCtx = canvas.getContext('2d');
    const W = 400;
    const H = 190;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * scale;
    canvas.height = H * scale;
    fCtx.setTransform(scale, 0, 0, scale, 0, 0);

    const embers = Array.from({ length: 28 }, () => ({
      x: 150 + Math.random() * 100,
      y: 128 + Math.random() * 28,
      vy: 0.45 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.6,
      r: 1.1 + Math.random() * 2.0,
      life: Math.random()
    }));

    let flameBoost = 0;
    if (el.firewoodHearth) {
      el.firewoodHearth.addEventListener('click', (e) => {
        e.stopPropagation();
        flameBoost = 1.0;
        showToast('Zoroqt & LynChy warming up by the fire! 🔥♥');
      });
    }

    function drawOakLog(x, y, len, thick, angle) {
      fCtx.save();
      fCtx.translate(x, y);
      fCtx.rotate(angle);

      const grad = fCtx.createLinearGradient(0, -thick / 2, 0, thick / 2);
      grad.addColorStop(0, '#78350F');
      grad.addColorStop(0.35, '#5C2912');
      grad.addColorStop(0.75, '#3B180B');
      grad.addColorStop(1, '#1F0C06');
      fCtx.fillStyle = grad;
      fCtx.beginPath();
      fCtx.roundRect(-len / 2, -thick / 2, len, thick, thick * 0.42);
      fCtx.fill();

      fCtx.strokeStyle = 'rgba(251, 146, 60, 0.58)';
      fCtx.lineWidth = 1.5;
      fCtx.beginPath();
      fCtx.moveTo(-len * 0.34, -thick / 2 + 1.5);
      fCtx.lineTo(len * 0.34, -thick / 2 + 1.5);
      fCtx.stroke();

      fCtx.fillStyle = '#B47949';
      fCtx.beginPath();
      fCtx.ellipse(len / 2 - 4, 0, thick * 0.28, thick * 0.44, 0, 0, Math.PI * 2);
      fCtx.fill();
      fCtx.strokeStyle = '#5C2912';
      fCtx.lineWidth = 1;
      fCtx.beginPath();
      fCtx.ellipse(len / 2 - 4, 0, thick * 0.14, thick * 0.22, 0, 0, Math.PI * 2);
      fCtx.stroke();
      fCtx.restore();
    }

    function drawFlameTongue(cx, baseY, width, height, sway, colorTop, colorMid, colorBot) {
      fCtx.save();
      const grad = fCtx.createLinearGradient(cx, baseY - height, cx, baseY + 6);
      grad.addColorStop(0, colorTop);
      grad.addColorStop(0.5, colorMid);
      grad.addColorStop(1, colorBot);
      fCtx.fillStyle = grad;
      fCtx.beginPath();
      fCtx.moveTo(cx - width, baseY);
      fCtx.bezierCurveTo(
        cx - width * 1.05, baseY - height * 0.45,
        cx - width * 0.35 + sway * 0.6, baseY - height * 0.78,
        cx + sway, baseY - height
      );
      fCtx.bezierCurveTo(
        cx + width * 0.4 + sway * 0.6, baseY - height * 0.72,
        cx + width * 1.05, baseY - height * 0.42,
        cx + width, baseY
      );
      fCtx.quadraticCurveTo(cx, baseY + 8, cx - width, baseY);
      fCtx.closePath();
      fCtx.fill();
      fCtx.restore();
    }

    function drawNameTag(cx, topY, label, accent) {
      fCtx.save();
      fCtx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      const tw = fCtx.measureText(label).width;
      const pw = tw + 18;
      const ph = 20;
      const rx = cx - pw / 2;
      const ry = topY - ph;

      fCtx.fillStyle = 'rgba(10, 22, 46, 0.86)';
      fCtx.strokeStyle = accent;
      fCtx.lineWidth = 1.3;
      fCtx.beginPath();
      fCtx.roundRect(rx, ry, pw, ph, 10);
      fCtx.fill();
      fCtx.stroke();

      fCtx.fillStyle = '#FFFBEB';
      fCtx.textAlign = 'center';
      fCtx.textBaseline = 'middle';
      fCtx.fillText(label, cx, ry + ph / 2 + 0.5);
      fCtx.restore();
    }

    function drawSantaHatMini(cx, cy, tilt, flipDir) {
      fCtx.save();
      fCtx.translate(cx, cy);
      fCtx.rotate(tilt);
      fCtx.scale(flipDir, 1);

      // Velvet crimson cone
      const hg = fCtx.createLinearGradient(-16, -24, 18, 2);
      hg.addColorStop(0, '#EF4444');
      hg.addColorStop(0.6, '#DC2626');
      hg.addColorStop(1, '#991B1B');
      fCtx.fillStyle = hg;
      fCtx.beginPath();
      fCtx.moveTo(-17, 2);
      fCtx.quadraticCurveTo(-8, -24, 6, -25);
      fCtx.quadraticCurveTo(17, -25, 22, -10);
      fCtx.quadraticCurveTo(15, -15, 11, -11);
      fCtx.quadraticCurveTo(15, -4, 17, 2);
      fCtx.closePath();
      fCtx.fill();

      // Fluffy white pom-pom
      fCtx.fillStyle = '#FFFFFF';
      fCtx.beginPath();
      fCtx.arc(23, -8, 5, 0, Math.PI * 2);
      fCtx.fill();

      // Fluffy white fur cuff
      fCtx.fillStyle = '#F8FAFC';
      fCtx.beginPath();
      fCtx.roundRect(-19, -2, 38, 8.5, 4.2);
      fCtx.fill();
      fCtx.restore();
    }

    // Boy character (Zoroqt) on left facing the fire
    function drawBoyZoroqt(cx, groundY, sway, fireGlow) {
      fCtx.save();
      fCtx.translate(cx, groundY + sway);

      // Soft snow shadow on floor
      fCtx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      fCtx.beginPath();
      fCtx.ellipse(0, 2, 24, 6, 0, 0, Math.PI * 2);
      fCtx.fill();

      // Winter pants & warm snow boots
      fCtx.fillStyle = '#1E293B';
      fCtx.beginPath();
      fCtx.roundRect(-12, -24, 10, 20, 4);
      fCtx.roundRect(2, -24, 10, 20, 4);
      fCtx.fill();
      fCtx.fillStyle = '#451A03';
      fCtx.beginPath();
      fCtx.roundRect(-14, -9, 13, 9, 3.5);
      fCtx.roundRect(2, -9, 14, 9, 3.5);
      fCtx.fill();
      // White boot fur cuffs
      fCtx.fillStyle = '#F8FAFC';
      fCtx.fillRect(-13, -11, 11, 3);
      fCtx.fillRect(2, -11, 11, 3);

      // Christmas Knit Sweater (Forest Green + Crimson Holiday Stripe & Gold Snowflake)
      const swGrad = fCtx.createLinearGradient(-18, -62, 18, -20);
      swGrad.addColorStop(0, '#047857');
      swGrad.addColorStop(1, '#065F46');
      fCtx.fillStyle = swGrad;
      fCtx.beginPath();
      fCtx.roundRect(-17, -62, 34, 41, 10);
      fCtx.fill();
      // Festive crimson chest band & white snowflake dots
      fCtx.fillStyle = '#DC2626';
      fCtx.fillRect(-17, -48, 34, 11);
      fCtx.fillStyle = '#FEF08A';
      for (let x = -11; x <= 11; x += 7.3) {
        fCtx.beginPath();
        fCtx.arc(x, -42.5, 1.7, 0, Math.PI * 2);
        fCtx.fill();
      }
      // White knit hem
      fCtx.fillStyle = '#F8FAFC';
      fCtx.beginPath();
      fCtx.roundRect(-17, -25, 34, 5, 2.5);
      fCtx.fill();

      // Cozy Red & Gold Scarf wrapped around neck
      fCtx.fillStyle = '#B91C1C';
      fCtx.beginPath();
      fCtx.roundRect(-14, -65, 28, 9, 4.5);
      fCtx.fill();
      fCtx.fillStyle = '#FDE047';
      fCtx.fillRect(-9, -64, 4, 7);
      fCtx.fillStyle = '#DC2626';
      fCtx.beginPath();
      fCtx.roundRect(-12, -58, 8, 16, 3);
      fCtx.fill();

      // Arm reaching forward warming hands by the fire
      fCtx.strokeStyle = '#047857';
      fCtx.lineWidth = 8;
      fCtx.lineCap = 'round';
      fCtx.beginPath();
      fCtx.moveTo(10, -52);
      fCtx.quadraticCurveTo(22, -46, 26, -42);
      fCtx.stroke();
      // Warm mitten hand
      fCtx.fillStyle = '#DC2626';
      fCtx.beginPath();
      fCtx.arc(28, -42, 5, 0, Math.PI * 2);
      fCtx.fill();

      // Head with soft firelight rim
      fCtx.fillStyle = '#FDE1C8';
      fCtx.beginPath();
      fCtx.arc(0, -81, 17, 0, Math.PI * 2);
      fCtx.fill();

      // Boy dark hair bangs
      fCtx.fillStyle = '#1C1917';
      fCtx.beginPath();
      fCtx.arc(0, -84, 17.5, Math.PI * 0.92, Math.PI * 2.08);
      fCtx.lineTo(14, -77);
      fCtx.lineTo(6, -82);
      fCtx.lineTo(0, -76);
      fCtx.lineTo(-8, -81);
      fCtx.lineTo(-15, -76);
      fCtx.closePath();
      fCtx.fill();

      // Cute eyes & happy smile looking toward LynChy/fire
      fCtx.fillStyle = '#0F172A';
      fCtx.beginPath();
      fCtx.arc(-4.5, -79, 2.2, 0, Math.PI * 2);
      fCtx.arc(7.5, -79, 2.2, 0, Math.PI * 2);
      fCtx.fill();
      fCtx.fillStyle = '#FFFFFF';
      fCtx.beginPath();
      fCtx.arc(-3.8, -79.7, 0.8, 0, Math.PI * 2);
      fCtx.arc(8.2, -79.7, 0.8, 0, Math.PI * 2);
      fCtx.fill();
      // Rosy fire-warmed cheeks
      fCtx.fillStyle = `rgba(251, 113, 133, ${0.42 + fireGlow * 0.2})`;
      fCtx.beginPath();
      fCtx.ellipse(-9, -74.5, 3.2, 2, 0, 0, Math.PI * 2);
      fCtx.ellipse(11, -74.5, 3.2, 2, 0, 0, Math.PI * 2);
      fCtx.fill();
      // Sweet smile
      fCtx.strokeStyle = '#9A3412';
      fCtx.lineWidth = 1.6;
      fCtx.beginPath();
      fCtx.arc(2, -74.5, 4, 0.15, Math.PI - 0.15);
      fCtx.stroke();

      // Santa Hat on Zoroqt's head
      drawSantaHatMini(-1, -96, -0.1, -1);

      fCtx.restore();
      drawNameTag(cx, groundY - 126 + sway, 'Zoroqt', '#7DD3FC');
    }

    // Girl character (LynChy) on right facing the fire
    function drawGirlLynChy(cx, groundY, sway, fireGlow) {
      fCtx.save();
      fCtx.translate(cx, groundY + sway);

      // Soft snow shadow on floor
      fCtx.fillStyle = 'rgba(0, 0, 0, 0.35)';
      fCtx.beginPath();
      fCtx.ellipse(0, 2, 24, 6, 0, 0, Math.PI * 2);
      fCtx.fill();

      // Flowing chestnut hair back layer
      fCtx.fillStyle = '#5C331C';
      fCtx.beginPath();
      fCtx.roundRect(-19, -86, 38, 42, 16);
      fCtx.fill();

      // Winter tights & cute red/white Christmas boots
      fCtx.fillStyle = '#1E293B';
      fCtx.fillRect(-9, -20, 6, 14);
      fCtx.fillRect(3, -20, 6, 14);
      fCtx.fillStyle = '#991B1B';
      fCtx.beginPath();
      fCtx.roundRect(-12, -9, 11, 9, 3.5);
      fCtx.roundRect(2, -9, 11, 9, 3.5);
      fCtx.fill();
      fCtx.fillStyle = '#FFFFFF';
      fCtx.fillRect(-11, -11, 9, 3);
      fCtx.fillRect(2, -11, 9, 3);

      // Christmas Velvet Coat Dress (Crimson + White Fluffy Fur Trim & Gold Bow)
      const drGrad = fCtx.createLinearGradient(-20, -62, 20, -16);
      drGrad.addColorStop(0, '#DC2626');
      drGrad.addColorStop(1, '#991B1B');
      fCtx.fillStyle = drGrad;
      fCtx.beginPath();
      fCtx.moveTo(-13, -62);
      fCtx.lineTo(13, -62);
      fCtx.lineTo(23, -18);
      fCtx.lineTo(-23, -18);
      fCtx.closePath();
      fCtx.fill();

      // White fluffy fur collar, center stripe & hem on dress
      fCtx.fillStyle = '#FFFDF7';
      fCtx.beginPath();
      fCtx.roundRect(-24, -22, 48, 6.5, 3.5);
      fCtx.fill();
      fCtx.fillRect(-3.5, -60, 7, 38);
      fCtx.beginPath();
      fCtx.ellipse(0, -61, 14, 5, 0, 0, Math.PI * 2);
      fCtx.fill();

      // Cute golden ribbon belt & bow at waist
      fCtx.fillStyle = '#FDE047';
      fCtx.fillRect(-15, -42, 30, 4.5);
      fCtx.beginPath();
      fCtx.arc(0, -40, 3.5, 0, Math.PI * 2);
      fCtx.fill();

      // Arm reaching gently toward the fire
      fCtx.strokeStyle = '#DC2626';
      fCtx.lineWidth = 7.5;
      fCtx.lineCap = 'round';
      fCtx.beginPath();
      fCtx.moveTo(-10, -52);
      fCtx.quadraticCurveTo(-22, -46, -26, -42);
      fCtx.stroke();
      // White fluffy mitten
      fCtx.fillStyle = '#FFFDF7';
      fCtx.beginPath();
      fCtx.arc(-28, -42, 4.8, 0, Math.PI * 2);
      fCtx.fill();

      // Head
      fCtx.fillStyle = '#FDE1C8';
      fCtx.beginPath();
      fCtx.arc(0, -81, 17, 0, Math.PI * 2);
      fCtx.fill();

      // Chestnut hair bangs framing her face
      fCtx.fillStyle = '#6B3A20';
      fCtx.beginPath();
      fCtx.arc(0, -84, 17.5, Math.PI * 0.88, Math.PI * 2.12);
      fCtx.lineTo(17, -64);
      fCtx.lineTo(12, -74);
      fCtx.lineTo(6, -80);
      fCtx.lineTo(0, -76);
      fCtx.lineTo(-7, -80);
      fCtx.lineTo(-13, -74);
      fCtx.lineTo(-17, -64);
      fCtx.closePath();
      fCtx.fill();

      // Sparkling eyes & warm smile looking toward Zoroqt/fire
      fCtx.fillStyle = '#0F172A';
      fCtx.beginPath();
      fCtx.arc(-7.5, -79, 2.3, 0, Math.PI * 2);
      fCtx.arc(4.5, -79, 2.3, 0, Math.PI * 2);
      fCtx.fill();
      fCtx.fillStyle = '#FFFFFF';
      fCtx.beginPath();
      fCtx.arc(-6.8, -79.7, 0.9, 0, Math.PI * 2);
      fCtx.arc(5.2, -79.7, 0.9, 0, Math.PI * 2);
      fCtx.fill();
      // Soft pink blush cheeks
      fCtx.fillStyle = `rgba(251, 113, 133, ${0.52 + fireGlow * 0.2})`;
      fCtx.beginPath();
      fCtx.ellipse(-11, -74.5, 3.4, 2.1, 0, 0, Math.PI * 2);
      fCtx.ellipse(9, -74.5, 3.4, 2.1, 0, 0, Math.PI * 2);
      fCtx.fill();
      // Sweet smile
      fCtx.strokeStyle = '#9A3412';
      fCtx.lineWidth = 1.6;
      fCtx.beginPath();
      fCtx.arc(-1.5, -74.5, 3.8, 0.15, Math.PI - 0.15);
      fCtx.stroke();

      // Santa Hat on LynChy's head
      drawSantaHatMini(1, -96, 0.1, 1);

      fCtx.restore();
      drawNameTag(cx, groundY - 126 + sway, 'LynChy', '#FDA4AF');
    }

    // Visibility culling + delta-time pacing for Firewood Hearth
    let hearthVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        hearthVisible = entries[0].isIntersecting;
      }, { threshold: 0.01 }).observe(canvas);
    }

    let t = 0;
    let lastFireTs = performance.now();
    function tickFire(now) {
      requestAnimationFrame(tickFire);
      if (document.hidden || !hearthVisible || el.surpriseMain.classList.contains('hidden')) {
        lastFireTs = now;
        return;
      }
      const dt = Math.min(Math.max((now - lastFireTs) / 16.667, 0.25), 2.2);
      lastFireTs = now;
      t += 0.08 * dt;
      if (flameBoost > 0.01) flameBoost *= Math.pow(0.95, dt);
      else flameBoost = 0;

      fCtx.clearRect(0, 0, W, H);

      // Cozy snowy night hearth backdrop with warm golden firelight spill
      const fireFlicker = 0.5 + 0.5 * Math.sin(t * 2.1);
      const bg = fCtx.createRadialGradient(W / 2, H * 0.78, 16, W / 2, H * 0.72, 210);
      bg.addColorStop(0, `rgba(249, 115, 22, ${0.34 + fireFlicker * 0.08})`);
      bg.addColorStop(0.55, 'rgba(124, 45, 18, 0.24)');
      bg.addColorStop(1, 'rgba(10, 16, 30, 0.96)');
      fCtx.fillStyle = bg;
      fCtx.fillRect(0, 0, W, H);

      // Snowy ground strip where Zoroqt, firewood, and LynChy sit
      const groundGrad = fCtx.createLinearGradient(0, 152, 0, H);
      groundGrad.addColorStop(0, 'rgba(224, 242, 254, 0.22)');
      groundGrad.addColorStop(1, 'rgba(15, 23, 42, 0.75)');
      fCtx.fillStyle = groundGrad;
      fCtx.beginPath();
      fCtx.ellipse(W / 2, 178, 225, 32, 0, 0, Math.PI * 2);
      fCtx.fill();

      // Glowing hot coal bed in center
      const coalGlow = fCtx.createRadialGradient(W / 2, 166, 12, W / 2, 166, 86);
      coalGlow.addColorStop(0, 'rgba(253, 186, 116, 0.92)');
      coalGlow.addColorStop(0.5, 'rgba(234, 88, 12, 0.65)');
      coalGlow.addColorStop(1, 'rgba(124, 45, 18, 0)');
      fCtx.fillStyle = coalGlow;
      fCtx.beginPath();
      fCtx.ellipse(W / 2, 165, 84, 15, 0, 0, Math.PI * 2);
      fCtx.fill();

      // Back dancing flames
      const boostH = 1 + flameBoost * 0.3;
      fCtx.save();
      fCtx.globalCompositeOperation = 'lighter';
      drawFlameTongue(
        W / 2 - 24, 154, 18, (42 + Math.sin(t * 1.4) * 6) * boostH, Math.sin(t * 1.1) * 5,
        'rgba(251, 146, 60, 0)', 'rgba(234, 88, 12, 0.75)', 'rgba(194, 65, 12, 0.9)'
      );
      drawFlameTongue(
        W / 2 + 24, 154, 18, (40 + Math.cos(t * 1.6) * 6) * boostH, Math.cos(t * 1.3) * 5,
        'rgba(251, 146, 60, 0)', 'rgba(234, 88, 12, 0.75)', 'rgba(194, 65, 12, 0.9)'
      );
      drawFlameTongue(
        W / 2, 154, 28, (64 + Math.sin(t * 1.9 + 1) * 8) * boostH, Math.sin(t * 1.5) * 7,
        'rgba(254, 215, 170, 0.05)', 'rgba(249, 115, 22, 0.88)', 'rgba(220, 38, 38, 0.85)'
      );
      fCtx.restore();

      // Crossed Stacked Oak Firewood Logs in Center
      drawOakLog(W / 2 - 14, 157, 94, 16, -0.15);
      drawOakLog(W / 2 + 16, 157, 92, 16, 0.16);
      drawOakLog(W / 2, 165, 104, 17, -0.02);

      // Front bright golden flames
      fCtx.save();
      fCtx.globalCompositeOperation = 'lighter';
      drawFlameTongue(
        W / 2, 156, 18, (48 + Math.cos(t * 2.2) * 7) * boostH, Math.cos(t * 1.8) * 5,
        'rgba(255, 251, 235, 0.25)', 'rgba(253, 224, 71, 0.92)', 'rgba(249, 115, 22, 0.85)'
      );
      drawFlameTongue(
        W / 2, 157, 9, (22 + Math.sin(t * 3.1) * 4) * boostH, Math.sin(t * 2.4) * 3,
        'rgba(255, 255, 255, 0.85)', 'rgba(254, 240, 138, 0.95)', 'rgba(251, 191, 36, 0.7)'
      );

      // Rising warm ember sparks
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.y -= e.vy * (1 + flameBoost * 0.8);
        e.x += e.vx + Math.sin(t + i) * 0.35;
        e.life -= 0.013;
        if (e.life <= 0 || e.y < 14) {
          e.x = W / 2 - 42 + Math.random() * 84;
          e.y = 148 + Math.random() * 14;
          e.life = 0.75 + Math.random() * 0.25;
        }
        fCtx.globalAlpha = Math.max(0, e.life);
        fCtx.fillStyle = e.life > 0.55 ? '#FEF08A' : '#FB923C';
        fCtx.beginPath();
        fCtx.arc(e.x, e.y, e.r * e.life, 0, Math.PI * 2);
        fCtx.fill();
      }
      fCtx.restore();

      // Floating Little Heart Glowing Between Zoroqt & LynChy
      const heartY = 58 + Math.sin(t * 0.9) * 5;
      fCtx.save();
      fCtx.font = '700 16px sans-serif';
      fCtx.textAlign = 'center';
      fCtx.shadowColor = 'rgba(251, 113, 133, 0.9)';
      fCtx.shadowBlur = 12;
      fCtx.fillStyle = '#FDA4AF';
      fCtx.fillText('♥', W / 2, heartY);
      fCtx.restore();

      // Helper: Draw Mini Gingerbread Boy (left by Zoroqt) & Gingerbread Girl (right by LynChy)
      function drawHearthGingerbread(gx, gy, bounce, isGirl) {
        fCtx.save();
        fCtx.translate(gx, gy - bounce);
        fCtx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        fCtx.beginPath();
        fCtx.ellipse(0, 2 + bounce * 0.5, 11, 3, 0, 0, Math.PI * 2);
        fCtx.fill();

        fCtx.strokeStyle = '#B45309';
        fCtx.lineWidth = 6.2;
        fCtx.lineCap = 'round';
        fCtx.beginPath();
        fCtx.moveTo(-4, -10); fCtx.lineTo(-6, -2);
        fCtx.moveTo(4, -10);  fCtx.lineTo(6, -2);
        fCtx.moveTo(-10, -18); fCtx.lineTo(10, -18);
        fCtx.stroke();

        fCtx.fillStyle = '#C26A2B';
        if (isGirl) {
          fCtx.beginPath();
          fCtx.moveTo(-6, -23); fCtx.lineTo(6, -23);
          fCtx.lineTo(11, -7);  fCtx.lineTo(-11, -7);
          fCtx.closePath();
          fCtx.fill();
          fCtx.strokeStyle = '#FFFFFF';
          fCtx.lineWidth = 1.5;
          fCtx.beginPath();
          fCtx.moveTo(-10, -9); fCtx.quadraticCurveTo(-5, -6, 0, -9);
          fCtx.quadraticCurveTo(5, -6, 10, -9);
          fCtx.stroke();
        } else {
          fCtx.beginPath();
          fCtx.roundRect(-7, -23, 14, 16, 6);
          fCtx.fill();
        }

        fCtx.fillStyle = '#C26A2B';
        fCtx.beginPath();
        fCtx.arc(0, -30, 8.5, 0, Math.PI * 2);
        fCtx.fill();

        fCtx.fillStyle = '#FFFFFF';
        fCtx.beginPath();
        fCtx.arc(-3, -31.5, 1.4, 0, Math.PI * 2);
        fCtx.arc(3, -31.5, 1.4, 0, Math.PI * 2);
        fCtx.fill();
        fCtx.fillStyle = 'rgba(251, 113, 133, 0.72)';
        fCtx.beginPath();
        fCtx.arc(-5, -29, 1.5, 0, Math.PI * 2);
        fCtx.arc(5, -29, 1.5, 0, Math.PI * 2);
        fCtx.fill();
        fCtx.strokeStyle = '#FFFFFF';
        fCtx.lineWidth = 1.2;
        fCtx.beginPath();
        fCtx.arc(0, -29, 3.2, 0.2, Math.PI - 0.2);
        fCtx.stroke();

        fCtx.fillStyle = '#EF4444';
        fCtx.beginPath(); fCtx.arc(0, -19, 1.7, 0, Math.PI * 2); fCtx.fill();
        fCtx.fillStyle = '#22C55E';
        fCtx.beginPath(); fCtx.arc(0, -13.5, 1.7, 0, Math.PI * 2); fCtx.fill();

        if (isGirl) {
          // Cute pink-red bow + tiny Santa hat for Gingerbread Girl!
          fCtx.fillStyle = '#F43F5E';
          fCtx.beginPath();
          fCtx.moveTo(5, -37); fCtx.lineTo(11, -40); fCtx.lineTo(10, -33); fCtx.closePath();
          fCtx.moveTo(5, -37); fCtx.lineTo(0, -41); fCtx.lineTo(0, -34); fCtx.closePath();
          fCtx.fill();
          fCtx.fillStyle = '#FDE047';
          fCtx.beginPath(); fCtx.arc(5, -37, 1.6, 0, Math.PI * 2); fCtx.fill();
        } else {
          fCtx.fillStyle = '#DC2626';
          fCtx.beginPath(); fCtx.moveTo(-7, -36); fCtx.lineTo(1, -46); fCtx.lineTo(8, -36); fCtx.closePath(); fCtx.fill();
          fCtx.fillStyle = '#FFFFFF';
          fCtx.beginPath(); fCtx.roundRect(-8, -37.5, 16, 3.5, 1.8); fCtx.fill();
          fCtx.beginPath(); fCtx.arc(1, -46, 2.3, 0, Math.PI * 2); fCtx.fill();
        }
        fCtx.restore();
      }

      drawHearthGingerbread(126, 168, Math.abs(Math.sin(t * 1.15)) * 4, false);
      drawHearthGingerbread(274, 168, Math.abs(Math.sin(t * 1.15 + 1.5)) * 4, true);

      // Draw Boy (Zoroqt) on Left & Girl (LynChy) on Right!
      drawBoyZoroqt(64, 168, Math.sin(t * 0.6) * 1.8, fireFlicker);
      drawGirlLynChy(336, 168, Math.sin(t * 0.6 + 1.4) * 1.8, fireFlicker);
    }

    requestAnimationFrame(tickFire);
  }

  /* ========================================================================
     INTERACTIVE FROSTED GINGERBREAD MAN COOKIE BUDDIES (SVG)
     ======================================================================== */

  function createGingerbreadSvg(style = 'bowtie', uid = '0') {
    const isBow = style === 'bow';
    const gId = `gbCookie-${uid}`;
    return `
      <svg viewBox="0 0 110 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id="${gId}" cx="40%" cy="32%" r="68%">
            <stop offset="0%" stop-color="#D9833C"/>
            <stop offset="65%" stop-color="#B85D1F"/>
            <stop offset="100%" stop-color="#8A3E10"/>
          </radialGradient>
        </defs>

        <!-- Cookie Body, Arms & Legs -->
        <g fill="url(#${gId})" stroke="#6B2F0B" stroke-width="2">
          <!-- Arms -->
          <rect x="10" y="54" width="90" height="20" rx="10"/>
          <!-- Legs -->
          <rect x="28" y="84" width="22" height="38" rx="11" transform="rotate(8 39 103)"/>
          <rect x="60" y="84" width="22" height="38" rx="11" transform="rotate(-8 71 103)"/>
          <!-- Torso -->
          <rect x="30" y="50" width="50" height="50" rx="20"/>
          <!-- Head -->
          <circle cx="55" cy="34" r="24"/>
        </g>

        <!-- White Zig-Zag Frosting Cuffs on Wrists & Ankles -->
        <path d="M18 56 Q21 64 18 72" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M92 56 Q89 64 92 72" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M29 109 Q38 106 47 111" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M63 111 Q72 106 81 109" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>

        <!-- Icing Eyes, Rosy Cheeks & Happy Smile -->
        <circle cx="46" cy="30" r="3.4" fill="#FFFFFF"/>
        <circle cx="46.5" cy="30" r="1.6" fill="#1C1917"/>
        <circle cx="64" cy="30" r="3.4" fill="#FFFFFF"/>
        <circle cx="64.5" cy="30" r="1.6" fill="#1C1917"/>
        <circle cx="40" cy="38" r="4" fill="rgba(251,113,133,0.68)"/>
        <circle cx="70" cy="38" r="4" fill="rgba(251,113,133,0.68)"/>
        <path d="M46 41 Q55 49 64 41" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>

        <!-- White Icing Hair Swirl or Cute Red Bow / Bowtie -->
        ${
          isBow
            ? `<path d="M64 12 L78 8 L74 22 Z" fill="#EF4444" stroke="#FEF08A" stroke-width="1"/>
               <path d="M64 12 L54 4 L52 18 Z" fill="#DC2626" stroke="#FEF08A" stroke-width="1"/>
               <circle cx="63" cy="12" r="3.5" fill="#FDE047"/>`
            : `<path d="M42 15 Q55 9 68 15" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
               <polygon points="55,58 43,52 43,64" fill="#DC2626"/>
               <polygon points="55,58 67,52 67,64" fill="#EF4444"/>
               <circle cx="55" cy="58" r="3.2" fill="#FDE047"/>`
        }

        <!-- Festive Gumdrop Candy Buttons -->
        <circle cx="55" cy="72" r="5" fill="#EF4444" stroke="#FFFFFF" stroke-width="1.4"/>
        <circle cx="55" cy="86" r="5" fill="#22C55E" stroke="#FFFFFF" stroke-width="1.4"/>
      </svg>
    `;
  }

  function initGingerbreadBuddies() {
    document.querySelectorAll('[data-gingerbread]').forEach((btn, idx) => {
      const style = btn.dataset.gbStyle === 'bow' ? 'bow' : 'bowtie';
      btn.innerHTML = createGingerbreadSvg(style, String(idx));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        btn.classList.remove('hopping');
        void btn.offsetWidth;
        btn.classList.add('hopping');
        const rect = btn.getBoundingClientRect();
        spawnFrostBurst(rect.left + rect.width / 2, rect.top + 30, 20, true);
        showToast('Sweet as gingerbread, warmer than cocoa for LynChy! 🍪✨');
      });
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */

  resizeCanvas();
  syncSnowflakeCount();
  buildStarsAndGlobe();
  renderPersonalization();
  initNutcrackers();
  initGingerbreadBuddies();
  initRealisticTree();
  initFirewoodHearth();
  initLockedMusic();
  bindEvents();
  // Initial welcome frost drops from icicle canopy
  triggerFrostDropWave(8);
  requestAnimationFrame(animateCanvas);
})();
