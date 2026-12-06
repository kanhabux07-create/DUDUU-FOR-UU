/* ==========================================================================
   100% EDITABLE SITE_CONFIG — Edit All Text, Photos, Dates & Notes Here!
   Simply change any text, date, or image URL below and save script.js.
   ========================================================================== */
const SITE_CONFIG = {
  couple: {
    herName: 'My Sweetheart',
    herNickname: 'Baby',
    myName: 'Your Forever Boy',
    // Format: YYYY-MM-DDTHH:MM:SS (24-hour local time)
    anniversaryDate: '2024-06-14T18:00:00',
    openingBadge: 'Special Heart Mail',
    openingKicker: 'A Special Delivery For',
    openingButtonHint: 'Tap to Open Your World ♡',
    openingFootnote: 'Sealed with kisses, soft hugs & a little sparkle',
  },

  hero: {
    badge: 'Happy Birthday & Forever Us',
    greeting: 'To My Favorite Person,',
    subtitle:
      'You make ordinary days feel like warm sunshine, cozy blankets, and my favorite love song on repeat.',
    counterLabel: 'Loving You For',
    ctaText: 'Open My Heart',
    plushieCaption: 'Us in plushie form — always cuddling close',
  },

  letter: {
    heading: 'A Love Letter Just For You',
    subheading: 'Tap the wax seal to unseal my favorite words for you.',
    date: 'Written With All My Heart',
    salutation: 'My Dearest Love,',
    paragraphs: [
      'Before you, I never realized how soft and bright life could feel. Every laugh we share, every sleepy voice note, and every little look you give me is something I tuck away safely in my heart.',
      'Thank you for being my safe place, my favorite adventure, and the sweetest soul I have ever known. Even on quiet or messy days, just knowing you are mine makes everything feel okay.',
      'I hope this little corner of the internet reminds you how endlessly adored, cherished, and special you are to me — today, on your birthday, and on every single tomorrow we get to share.',
    ],
    closing: 'Always and completely yours,',
  },

  memories: {
    heading: 'Our Sweetest Memories',
    subheading: 'Swipe, drag, or click through my favorite moments with you.',
    items: [
      {
        image:
          'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
        date: 'Chapter 01',
        caption: 'Soft pastel skies & holding your hand',
        sticker: '🌷',
        tilt: '-2deg',
      },
      {
        image:
          'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
        date: 'Golden Hour',
        caption: 'Your smile that always steals my breath',
        sticker: '🧸',
        tilt: '1.8deg',
      },
      {
        image:
          'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
        date: 'Cozy Date',
        caption: 'Warm coffee, giggles & long walks',
        sticker: '🎀',
        tilt: '-1.2deg',
      },
      {
        image:
          'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&q=80',
        date: 'Sweet Escape',
        caption: 'Every trip feels like magic with you',
        sticker: '✨',
        tilt: '2deg',
      },
      {
        image:
          'https://images.unsplash.com/photo-1494774157365-9e04c6720e47?auto=format&fit=crop&w=800&q=80',
        date: 'Forever Mood',
        caption: 'Never letting go of moments like this',
        sticker: '🍓',
        tilt: '-1.6deg',
      },
    ],
  },

  reasons: {
    heading: 'Reasons Why I Love You',
    subheading: 'Tap the plushie jar for a sweet note, or flip the pastel cards below.',
    cardsHeading: 'Tap Any Card to Flip',
    jarReasons: [
      'The way your eyes light up whenever you talk about something you love.',
      'How soft and safe the whole world feels the second you hug me.',
      'Your adorable little laugh that instantly cures my worst days.',
      'The cute way you get excited over little snacks, plushies, and cozy nights.',
      'How thoughtful and kind you are to everyone around you.',
      'The warmth of your hand fitting perfectly inside mine.',
      'How you remember the tiniest details about things I mentioned once.',
      'Your sleepy voice when we talk late at night.',
      'The way you look at me like I am the only person in the room.',
      'How you turn boring errands into my favorite memories.',
      'Your gentle heart, your strength, and how hard you try every day.',
      'Simply because being with you feels like coming home.',
    ],
    cards: [
      {
        emoji: '🧸',
        frontTitle: 'Your Soft Heart',
        backText: 'You love so gently and deeply — being loved by you is the greatest gift of my life.',
      },
      {
        emoji: '🍓',
        frontTitle: 'Your Sweet Smile',
        backText: 'One smile from you turns my whole mood around faster than anything else on earth.',
      },
      {
        emoji: '🎀',
        frontTitle: 'Your Cute Habits',
        backText: 'Every tiny quirk, silly face, and excited little dance you do makes me fall even harder.',
      },
      {
        emoji: '🌙',
        frontTitle: 'Our Late Talks',
        backText: 'Hours feel like minutes with you. I could listen to your voice forever and never get tired.',
      },
    ],
  },

  timeline: {
    heading: 'Our Story So Far',
    subheading: 'The little milestones that turned into my favorite story ever.',
    items: [
      {
        date: 'The Beginning',
        title: 'The Day We First Talked',
        description:
          'I had no idea one simple conversation was about to become the very best chapter of my life.',
        emoji: '💌',
      },
      {
        date: 'First Date',
        title: 'Butterflies & Endless Smiles',
        description:
          'My heart was racing the whole time, and by the end of the day I already knew I wanted a thousand more dates with you.',
        emoji: '🌸',
      },
      {
        date: 'Favorite Memory',
        title: 'Laughing Until Our Cheeks Hurt',
        description:
          'Our inside jokes, silly photos, and those quiet moments where just sitting next to you felt like everything.',
        emoji: '🧸',
      },
      {
        date: 'Right Now & Forever',
        title: 'Celebrating You Today',
        description:
          'Every day I discover new reasons to love you more. Here is to every birthday, adventure, and cozy night ahead.',
        emoji: '💖',
      },
    ],
  },

  gifts: {
    heading: 'Open When & Love Coupons',
    subheading: 'Comfort notes for any mood, plus unlimited love coupons you can claim anytime.',
    openWhenHeading: 'Open When...',
    couponsHeading: 'Your Love Coupons',
    openWhen: [
      {
        id: 'miss-me',
        emoji: '🥺',
        title: 'Open when you miss me',
        message:
          'Close your eyes for three seconds and imagine me wrapping my arms tightly around you. Text or call me right now — I am always one heartbeat away.',
      },
      {
        id: 'tired',
        emoji: '☁️',
        title: 'Open when you feel tired',
        message:
          'You work so hard and carry so much gracefully. Take a deep breath, drink some water, and let me pamper you with cuddles and zero stress tonight.',
      },
      {
        id: 'cant-sleep',
        emoji: '🌙',
        title: "Open when you can't sleep",
        message:
          'Think of our coziest memory together, curl up under your softest blanket, and know that wherever I am, I am wishing you the sweetest dreams.',
      },
      {
        id: 'need-smile',
        emoji: '🍓',
        title: 'Open when you need a smile',
        message:
          'Reminder: You are literally the cutest human on the planet, my favorite notification, and the best thing that ever happened to me.',
      },
    ],
    coupons: [
      {
        id: 'unlimited-hugs',
        emoji: '🫂',
        title: 'Unlimited Bear Hugs',
        description: 'Redeemable anytime for extra-long, super tight, zero-rush plushie hugs.',
        code: 'HUG-FOREVER',
      },
      {
        id: 'late-night-drive',
        emoji: '🚗',
        title: 'Late Night Drive & Playlist',
        description: 'Your favorite songs on full volume, cozy snacks, and nowhere we have to be.',
        code: 'MOON-DRIVE',
      },
      {
        id: 'dessert-date',
        emoji: '🍰',
        title: 'Favorite Dessert Date',
        description: 'Pick any sweet treat, ice cream, or cafe you are craving — my treat, always.',
        code: 'SWEET-TREAT',
      },
      {
        id: 'extra-cuddles',
        emoji: '🧸',
        title: 'Movie & Extra Cuddles Night',
        description: 'Blanket fort, comfort movies, head scratches, and unlimited forehead kisses.',
        code: 'COZY-NIGHT',
      },
    ],
  },

  finale: {
    heading: "No Matter What, I'm Always Yours",
    promise:
      'I promise to keep choosing you in every season, to hold your hand on hard days, laugh with you over silly things, and love you softer and deeper every single year.',
    hugButtonText: 'Tap for a Hug & Kiss',
    signoff: 'All my love, forever & always —',
    hugMessages: [
      'Sending a giant bear hug! 🫂',
      'Mwah!! Forehead kiss! 💋',
      'You are my whole heart 💖',
      'Cuddle attack incoming! 🧸',
      'Love you endlessly ✨',
      'My favorite person ever 🎀',
    ],
  },
};

/* ==========================================================================
   Storage Keys & Runtime State
   ========================================================================== */
const STORAGE_KEYS = {
  coupons: 'romantic_site_claimed_coupons_v1',
  hugs: 'romantic_site_hug_count_v1',
};

const state = {
  lenis: null,
  embla: null,
  jarIndex: -1,
  shuffledReasons: [],
  hugCount: Number(localStorage.getItem(STORAGE_KEYS.hugs) || 0),
  claimedCoupons: new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.coupons) || '[]')),
  isLoveMode: false,
  isMusicPlaying: false,
  audioCtx: null,
  musicTimer: null,
  reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
};

const FALLBACK_POLAROID_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFF4F8"/>
        <stop offset="100%" stop-color="#FFD6E7"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#g)"/>
    <circle cx="90" cy="70" r="35" fill="#FFFDFB" opacity="0.7"/>
    <circle cx="310" cy="230" r="45" fill="#FFFDFB" opacity="0.6"/>
    <path d="M200 210 C200 210 135 165 135 122 C135 98 154 80 177 80 C190 80 197 87 200 95 C203 87 210 80 223 80 C246 80 265 98 265 122 C265 165 200 210 200 210 Z" fill="#FF85B3"/>
    <text x="200" y="255" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#4A2E35">Our Favorite Memory</text>
  </svg>
`);

/* ==========================================================================
   Helper Utilities
   ========================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function setText(selector, value) {
  const el = $(selector);
  if (el && value !== undefined) el.textContent = value;
}

function announce(message) {
  const region = $('#live-announcer');
  if (!region) return;
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = message;
  });
}

/* ==========================================================================
   Canvas Confetti Celebrations (Blush Pink, Rose Gold & Pearl White)
   ========================================================================== */
let heartShape = null;
function getHeartShape() {
  if (heartShape || typeof window.confetti?.shapeFromPath !== 'function') {
    return heartShape;
  }
  heartShape = window.confetti.shapeFromPath({
    path: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  });
  return heartShape;
}

function fireLoveConfetti(custom = {}) {
  if (typeof window.confetti !== 'function') return;
  const count = state.reducedMotion ? 16 : custom.particleCount || 55;
  const heart = getHeartShape();
  const shapes = heart ? [heart, 'circle'] : ['circle'];

  window.confetti({
    particleCount: count,
    spread: 78,
    startVelocity: 38,
    scalar: 1.08,
    colors: ['#FF6B9E', '#FFB6D0', '#FFE0EC', '#F5D09C', '#FFFDFB'],
    shapes,
    origin: { y: 0.65 },
    disableForReducedMotion: true,
    ...custom,
  });
}

function fireDualHugConfetti() {
  if (typeof window.confetti !== 'function') return;
  fireLoveConfetti({ particleCount: 48, angle: 60, spread: 64, origin: { x: 0.12, y: 0.72 } });
  fireLoveConfetti({ particleCount: 48, angle: 120, spread: 64, origin: { x: 0.88, y: 0.72 } });
}

/* ==========================================================================
   Populate All Sections From SITE_CONFIG
   ========================================================================== */
function hydrateStaticTexts() {
  const { couple, hero, letter, memories, reasons, timeline, gifts, finale } = SITE_CONFIG;
  document.title = `For ${couple.herName} ♡`;

  // Opening Gate
  setText('#opening-badge-text', couple.openingBadge);
  setText('#opening-kicker', couple.openingKicker);
  setText('#opening-heading', couple.herName);
  setText('#opening-cta-hint', couple.openingButtonHint);
  setText('#opening-footnote', couple.openingFootnote);
  setText('#preview-script', `My Dearest ${couple.herNickname},`);
  setText('#preview-sub', `A dreamy universe of love made just for you.`);

  // Hero
  setText('#hero-badge-text', hero.badge);
  setText('#hero-greeting', hero.greeting);
  setText('#her-name-display', couple.herName);
  setText('#hero-subtitle', hero.subtitle);
  setText('#hero-counter-label', hero.counterLabel);
  setText('#hero-cta-text', hero.ctaText);
  setText('#hero-plushie-caption', hero.plushieCaption);

  // Love Letter
  setText('#letter-heading', letter.heading);
  setText('#letter-subheading', letter.subheading);
  setText('#letter-date', letter.date);
  setText('#letter-salutation', letter.salutation);
  setText('#letter-closing', letter.closing);
  setText('#letter-signature', couple.myName);

  // Section Headings
  setText('#memories-heading', memories.heading);
  setText('#memories-subheading', memories.subheading);
  setText('#reasons-heading', reasons.heading);
  setText('#reasons-subheading', reasons.subheading);
  setText('#reasons-cards-heading', reasons.cardsHeading);
  setText('#timeline-heading', timeline.heading);
  setText('#timeline-subheading', timeline.subheading);
  setText('#gifts-heading', gifts.heading);
  setText('#gifts-subheading', gifts.subheading);
  setText('#open-when-heading', gifts.openWhenHeading);
  setText('#coupons-heading', gifts.couponsHeading);

  // Finale & Footer
  setText('#finale-heading', finale.heading);
  setText('#finale-promise', finale.promise);
  setText('#hug-button-text', finale.hugButtonText);
  setText('#finale-signoff', finale.signoff);
  setText('#finale-signature', couple.myName);
  setText('#footer-her-name', couple.herName);
}

function renderLetterParagraphs() {
  const container = $('#letter-paragraphs');
  if (!container) return;
  container.innerHTML = '';

  SITE_CONFIG.letter.paragraphs.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    container.appendChild(p);
  });
}

function renderMemoriesCarousel() {
  const track = $('#memories-track');
  const dotsWrap = $('#carousel-dots');
  if (!track || !dotsWrap) return;

  track.innerHTML = '';
  dotsWrap.innerHTML = '';

  SITE_CONFIG.memories.items.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.className = `embla__slide${index === 0 ? ' is-selected' : ''}`;

    const card = document.createElement('figure');
    card.className = 'polaroid-card tilt-surface';
    card.style.setProperty('--tilt', item.tilt || '0deg');

    const tape = document.createElement('span');
    tape.className = 'polaroid-tape';
    tape.setAttribute('aria-hidden', 'true');

    const sticker = document.createElement('span');
    sticker.className = 'polaroid-sticker';
    sticker.setAttribute('aria-hidden', 'true');
    sticker.textContent = item.sticker || '💖';

    const photoWrap = document.createElement('div');
    photoWrap.className = 'polaroid-photo-wrap';

    const img = document.createElement('img');
    img.className = 'polaroid-img';
    img.src = item.image;
    img.alt = item.caption;
    img.width = 400;
    img.height = 300;
    img.loading = index < 2 ? 'eager' : 'lazy';
    img.addEventListener('error', () => {
      if (img.src !== FALLBACK_POLAROID_SVG) {
        img.src = FALLBACK_POLAROID_SVG;
      }
    });
    photoWrap.appendChild(img);

    const figcaption = document.createElement('figcaption');
    const dateSpan = document.createElement('span');
    dateSpan.className = 'polaroid-date';
    dateSpan.textContent = item.date;

    const captionP = document.createElement('p');
    captionP.className = 'polaroid-caption';
    captionP.textContent = item.caption;

    figcaption.append(dateSpan, captionP);
    card.append(tape, sticker, photoWrap, figcaption);
    slide.appendChild(card);
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'carousel-dot';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    dot.setAttribute('aria-label', `Go to memory ${index + 1}`);
    dotsWrap.appendChild(dot);
  });
}

function renderFlipCards() {
  const grid = $('#reasons-grid');
  if (!grid) return;
  grid.innerHTML = '';

  SITE_CONFIG.reasons.cards.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'flip-card';
    btn.setAttribute('aria-pressed', 'false');

    btn.innerHTML = `
      <span class="flip-card-inner">
        <span class="flip-card-front">
          <span class="flip-emoji" aria-hidden="true">${item.emoji}</span>
          <span class="flip-front-title"></span>
          <span class="flip-tap-hint">Tap to flip ♡</span>
        </span>
        <span class="flip-card-back">
          <span class="flip-emoji" aria-hidden="true">💖</span>
          <span class="flip-back-text"></span>
        </span>
      </span>
    `;

    btn.querySelector('.flip-front-title').textContent = item.frontTitle;
    btn.querySelector('.flip-back-text').textContent = item.backText;

    btn.addEventListener('click', () => {
      const next = !btn.classList.contains('is-flipped');
      btn.classList.toggle('is-flipped', next);
      btn.setAttribute('aria-pressed', String(next));
      if (next) {
        announce(`${item.frontTitle}: ${item.backText}`);
      }
    });

    grid.appendChild(btn);
  });
}

function renderTimeline() {
  const list = $('#timeline-list');
  if (!list) return;
  list.innerHTML = '';

  SITE_CONFIG.timeline.items.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'timeline-item reveal-on-scroll';

    li.innerHTML = `
      <span class="timeline-marker" aria-hidden="true">${item.emoji}</span>
      <article class="timeline-card glass-card">
        <span class="timeline-date"></span>
        <h3 class="timeline-title"></h3>
        <p class="timeline-desc"></p>
      </article>
    `;

    li.querySelector('.timeline-date').textContent = item.date;
    li.querySelector('.timeline-title').textContent = item.title;
    li.querySelector('.timeline-desc').textContent = item.description;

    list.appendChild(li);
  });
}

function renderOpenWhenCards() {
  const grid = $('#open-when-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const dialog = $('#open-when-dialog');
  const dialogEmoji = $('#open-when-dialog-emoji');
  const dialogTitle = $('#open-when-dialog-title');
  const dialogBody = $('#open-when-dialog-body');

  SITE_CONFIG.gifts.openWhen.forEach((item) => {
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    cardBtn.className = 'open-when-card';

    cardBtn.innerHTML = `
      <span class="open-when-emoji" aria-hidden="true">${item.emoji}</span>
      <h4 class="open-when-title"></h4>
      <span class="open-when-cta">Tap to read 💌</span>
    `;

    cardBtn.querySelector('.open-when-title').textContent = item.title;

    cardBtn.addEventListener('click', () => {
      if (dialogEmoji) dialogEmoji.textContent = item.emoji;
      if (dialogTitle) dialogTitle.textContent = item.title;
      if (dialogBody) dialogBody.textContent = item.message;
      dialog?.showModal();
      fireLoveConfetti({ particleCount: 30, spread: 58, origin: { y: 0.55 } });
    });

    grid.appendChild(cardBtn);
  });
}

function renderCoupons() {
  const grid = $('#coupons-grid');
  if (!grid) return;
  grid.innerHTML = '';

  SITE_CONFIG.gifts.coupons.forEach((item) => {
    const isClaimed = state.claimedCoupons.has(item.id);
    const card = document.createElement('article');
    card.className = `coupon-card tilt-surface${isClaimed ? ' is-claimed' : ''}`;

    card.innerHTML = `
      ${isClaimed ? '<span class="coupon-stamp" aria-hidden="true">REDEEMED ♡</span>' : ''}
      <div class="coupon-top">
        <span class="coupon-icon" aria-hidden="true">${item.emoji}</span>
        <div>
          <h4 class="coupon-title"></h4>
          <p class="coupon-desc"></p>
        </div>
      </div>
      <div class="coupon-footer">
        <span class="coupon-code">${item.code}</span>
        <button type="button" class="coupon-claim-btn" aria-pressed="${isClaimed ? 'true' : 'false'}">
          ${isClaimed ? 'Claimed ♡' : 'Claim Coupon'}
        </button>
      </div>
    `;

    card.querySelector('.coupon-title').textContent = item.title;
    card.querySelector('.coupon-desc').textContent = item.description;

    const claimBtn = card.querySelector('.coupon-claim-btn');
    claimBtn.addEventListener('click', () => {
      if (state.claimedCoupons.has(item.id)) {
        announce(`${item.title} is already claimed and waiting for you!`);
        return;
      }
      state.claimedCoupons.add(item.id);
      localStorage.setItem(STORAGE_KEYS.coupons, JSON.stringify([...state.claimedCoupons]));
      renderCoupons();
      initTiltCards();

      const rect = claimBtn.getBoundingClientRect();
      fireLoveConfetti({
        particleCount: 52,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top + rect.height / 2) / window.innerHeight,
        },
      });
      announce(`Coupon claimed: ${item.title}`);
    });

    grid.appendChild(card);
  });
}

/* ==========================================================================
   Live "Days Together" Counter
   ========================================================================== */
function initAnniversaryCounter() {
  const daysEl = $('#count-days');
  const hoursEl = $('#count-hours');
  const minsEl = $('#count-minutes');
  const secsEl = $('#count-seconds');
  const sinceEl = $('#anniversary-display');

  const startDate = new Date(SITE_CONFIG.couple.anniversaryDate);
  if (Number.isNaN(startDate.getTime())) return;

  if (sinceEl) {
    const formatted = new Intl.DateTimeFormat(undefined, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(startDate);
    sinceEl.textContent = `Since ${formatted} — and counting forever`;
  }

  const updateTick = () => {
    const diffMs = Math.max(0, Date.now() - startDate.getTime());
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days).toLocaleString();
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  };

  updateTick();
  setInterval(updateTick, 1000);
}

/* ==========================================================================
   Preloader & Special 3D Portal Opening Envelope
   ========================================================================== */
function setWebsiteInert(isLocked) {
  ['#site-header', '#main-content', '#site-footer'].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    if (isLocked) {
      el.setAttribute('inert', '');
    } else {
      el.removeAttribute('inert');
    }
  });
  document.body.classList.toggle('gate-locked', isLocked);
}

function initOpeningExperience() {
  const preloader = $('#preloader');
  const gate = $('#opening-gate');
  const envelope = $('#opening-envelope');
  const openBtn = $('#open-website-btn');
  const replayBtn = $('#replay-opening-btn');

  setWebsiteInert(true);

  window.addEventListener('load', () => {
    setTimeout(() => preloader?.classList.add('is-done'), 550);
  });

  if (document.readyState === 'complete') {
    setTimeout(() => preloader?.classList.add('is-done'), 450);
  }

  openBtn?.addEventListener('click', () => {
    if (!envelope || !gate) return;
    envelope.classList.add('is-opening');

    // Dual celebration burst in pink + champagne gold
    fireLoveConfetti({ particleCount: 70, spread: 95, origin: { y: 0.56 } });
    setTimeout(() => {
      fireLoveConfetti({ particleCount: 45, angle: 60, spread: 60, origin: { x: 0.18, y: 0.65 } });
      fireLoveConfetti({ particleCount: 45, angle: 120, spread: 60, origin: { x: 0.82, y: 0.65 } });
    }, 220);

    announce('Opening your surprise website!');

    const delay = state.reducedMotion ? 150 : 880;
    setTimeout(() => {
      gate.classList.add('is-revealed');
      setWebsiteInert(false);
      document.body.classList.add('site-entered');
      initLenis();
      initEmblaCarousel();
      $('#hero-heading')?.focus({ preventScroll: true });
    }, delay);
  });

  replayBtn?.addEventListener('click', () => {
    if (!envelope || !gate) return;
    if (state.lenis) {
      state.lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
    document.body.classList.remove('site-entered');
    envelope.classList.remove('is-opening');
    gate.classList.remove('is-revealed');
    setWebsiteInert(true);
    openBtn?.focus();
    announce('Replaying the opening envelope.');
  });
}

/* ==========================================================================
   Lenis Smooth Scroll & Active Pill Navigation
   ========================================================================== */
function initLenis() {
  if (state.lenis || state.reducedMotion || typeof window.Lenis !== 'function') {
    initSmoothAnchorLinks();
    return;
  }

  state.lenis = new window.Lenis({
    duration: 1.18,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  function raf(time) {
    state.lenis?.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  initSmoothAnchorLinks();
}

function initSmoothAnchorLinks() {
  $$('[data-scroll-target]').forEach((link) => {
    if (link.dataset.scrollBound === 'true') return;
    link.dataset.scrollBound = 'true';

    link.addEventListener('click', (event) => {
      const targetSelector = link.getAttribute('data-scroll-target');
      const target = targetSelector ? $(targetSelector) : null;
      if (!target) return;

      event.preventDefault();
      if (state.lenis) {
        state.lenis.scrollTo(target, { offset: -28 });
      } else {
        target.scrollIntoView({ behavior: state.reducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  const sections = $$('main > section[id]');
  const navLinks = $$('.pill-nav-link');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((navLink) => {
          navLink.classList.toggle('is-active', navLink.getAttribute('href') === id);
        });
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   Embla Carousel + 3D Depth Selection & Tilt Hover
   ========================================================================== */
function initEmblaCarousel() {
  if (typeof window.EmblaCarousel !== 'function') return;
  const viewport = $('#memories-viewport');
  if (!viewport) return;

  const syncSlidesAndDots = () => {
    if (!state.embla) return;
    const selected = state.embla.selectedScrollSnap();
    $$('.embla__slide').forEach((slide, idx) => {
      slide.classList.toggle('is-selected', idx === selected);
    });
    $$('.carousel-dot').forEach((dot, idx) => {
      dot.setAttribute('aria-selected', idx === selected ? 'true' : 'false');
    });
  };

  if (state.embla) {
    state.embla.reInit();
  } else {
    state.embla = window.EmblaCarousel(viewport, {
      loop: true,
      align: 'start',
      containScroll: 'trimSnaps',
    });

    $('#carousel-prev')?.addEventListener('click', () => state.embla?.scrollPrev());
    $('#carousel-next')?.addEventListener('click', () => state.embla?.scrollNext());

    state.embla.on('select', syncSlidesAndDots);
    state.embla.on('reInit', syncSlidesAndDots);
  }

  $$('.carousel-dot').forEach((dot, idx) => {
    dot.addEventListener('click', () => state.embla?.scrollTo(idx));
  });

  syncSlidesAndDots();
}

function initTiltCards() {
  if (state.reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

  $$('.tilt-surface').forEach((card) => {
    if (card.dataset.tiltBound === 'true') return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(850px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ==========================================================================
   Interactive Sections: Hero CTA, Love Letter, Love Jar & Finale Hug Button
   ========================================================================== */
function initHeroAndLetter() {
  const openHeartBtn = $('#open-heart-btn');
  openHeartBtn?.addEventListener('click', () => {
    const rect = openHeartBtn.getBoundingClientRect();
    fireLoveConfetti({
      particleCount: 70,
      spread: 88,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
    });
    announce('Sending you all my love!');
  });

  const letterEnv = $('#letter-envelope');
  const toggleLetterBtn = $('#toggle-letter-btn');
  const letterBtnText = $('#letter-btn-text');

  toggleLetterBtn?.addEventListener('click', () => {
    if (!letterEnv) return;
    const isOpen = !letterEnv.classList.contains('is-open');
    letterEnv.classList.toggle('is-open', isOpen);
    toggleLetterBtn.setAttribute('aria-expanded', String(isOpen));
    if (letterBtnText) {
      letterBtnText.textContent = isOpen ? 'Fold Back Into Envelope' : 'Open Love Letter';
    }
    if (isOpen) {
      fireLoveConfetti({ particleCount: 58, spread: 76, origin: { y: 0.6 } });
      announce('Love letter opened.');
    } else {
      announce('Love letter folded back into the envelope.');
    }
  });
}

function initLoveJar() {
  const jarBtn = $('#love-jar-btn');
  const counterEl = $('#jar-counter');
  const textEl = $('#jar-reason-text');

  const refillReasons = () => {
    state.shuffledReasons = [...SITE_CONFIG.reasons.jarReasons];
    for (let i = state.shuffledReasons.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [state.shuffledReasons[i], state.shuffledReasons[j]] = [
        state.shuffledReasons[j],
        state.shuffledReasons[i],
      ];
    }
  };

  refillReasons();

  jarBtn?.addEventListener('click', () => {
    if (!textEl || !counterEl) return;

    state.jarIndex += 1;
    if (state.jarIndex >= state.shuffledReasons.length) {
      refillReasons();
      state.jarIndex = 0;
    }

    const total = state.shuffledReasons.length;
    const picked = state.shuffledReasons[state.jarIndex];
    counterEl.textContent = `Reason #${state.jarIndex + 1} of ${total}`;
    textEl.textContent = picked;

    jarBtn.classList.remove('is-shaking');
    textEl.classList.remove('is-popping');
    void jarBtn.offsetWidth;
    jarBtn.classList.add('is-shaking');
    textEl.classList.add('is-popping');

    const rect = jarBtn.getBoundingClientRect();
    fireLoveConfetti({
      particleCount: 28,
      spread: 54,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
    });
    announce(`Reason ${state.jarIndex + 1}: ${picked}`);
  });
}

function initFinaleAndCouponsReset() {
  const hugBtn = $('#hug-btn');
  const hugCountEl = $('#hug-count');
  const floatWrap = $('#hug-floating-messages');

  if (hugCountEl) hugCountEl.textContent = String(state.hugCount);

  hugBtn?.addEventListener('click', () => {
    state.hugCount += 1;
    localStorage.setItem(STORAGE_KEYS.hugs, String(state.hugCount));
    if (hugCountEl) hugCountEl.textContent = String(state.hugCount);

    fireDualHugConfetti();

    if (floatWrap) {
      const messages = SITE_CONFIG.finale.hugMessages;
      const msg = messages[Math.floor(Math.random() * messages.length)];
      const pill = document.createElement('span');
      pill.className = 'hug-float-pill';
      pill.textContent = msg;
      pill.style.setProperty('--hug-x', `${Math.round((Math.random() - 0.5) * 190)}px`);
      floatWrap.appendChild(pill);
      pill.addEventListener('animationend', () => pill.remove(), { once: true });
      setTimeout(() => pill.remove(), 1700);
    }

    announce(`Hug and kiss sent! Total hugs: ${state.hugCount}`);
  });

  $('#reset-coupons-btn')?.addEventListener('click', () => {
    state.claimedCoupons.clear();
    localStorage.removeItem(STORAGE_KEYS.coupons);
    renderCoupons();
    initTiltCards();
    announce('All love coupons have been refreshed!');
  });
}

/* ==========================================================================
   3D Depth Parallax, Floating Petals & Pink Sparkle Cursor Trail
   ========================================================================== */
function spawnFloatingPetals(count = 18) {
  const container = $('#floating-petals');
  if (!container || state.reducedMotion) return;
  container.innerHTML = '';

  const glyphs = ['♡', '✿', '✦', '🌸'];
  const colors = ['#FF85B3', '#FFB6D0', '#F5D09C', '#FF6B9E'];

  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'petal';
    span.textContent = glyphs[i % glyphs.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.setProperty('--petal-size', `${11 + Math.random() * 12}px`);
    span.style.setProperty('--petal-color', colors[i % colors.length]);
    span.style.setProperty('--petal-duration', `${8 + Math.random() * 9}s`);
    span.style.setProperty('--petal-delay', `${-Math.random() * 12}s`);
    span.style.setProperty('--petal-drift', `${Math.round((Math.random() - 0.5) * 120)}px`);
    container.appendChild(span);
  }
}

function initParallaxAndSparkles() {
  if (state.reducedMotion) return;

  const depthItems = $$('[data-parallax]');
  const trail = $('#sparkle-trail');
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  let pointerX = 0;
  let pointerY = 0;
  let scrollShift = 0;
  let lastSparkleAt = 0;
  let rafPending = false;

  const applyParallax = () => {
    rafPending = false;
    depthItems.forEach((el) => {
      const factor = Number(el.getAttribute('data-parallax') || 0.04);
      const px = (pointerX * factor).toFixed(1);
      const py = (pointerY * factor - scrollShift * factor * 1.4).toFixed(1);
      el.style.setProperty('--px', `${px}px`);
      el.style.setProperty('--py', `${py}px`);
    });
  };

  window.addEventListener(
    'scroll',
    () => {
      scrollShift = window.scrollY * 0.25;
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(applyParallax);
      }
    },
    { passive: true }
  );

  if (!isFinePointer) return;

  window.addEventListener('pointermove', (event) => {
    pointerX = event.clientX - window.innerWidth / 2;
    pointerY = event.clientY - window.innerHeight / 2;
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(applyParallax);
    }

    const now = performance.now();
    const minInterval = state.isLoveMode ? 30 : 62;
    if (!trail || now - lastSparkleAt < minInterval) return;
    lastSparkleAt = now;

    const sparkle = document.createElement('span');
    sparkle.className = 'cursor-sparkle';
    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;
    sparkle.innerHTML =
      '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z" fill="#FF85B3"/></svg>';
    trail.appendChild(sparkle);
    sparkle.addEventListener('animationend', () => sparkle.remove(), { once: true });
    setTimeout(() => sparkle.remove(), 750);
  });
}

/* ==========================================================================
   Top Controls: Gentle Romantic Chime & Love Mode
   ========================================================================== */
function playChimeNote(freq, duration = 1.4) {
  if (!state.audioCtx) return;
  const now = state.audioCtx.currentTime;
  const osc = state.audioCtx.createOscillator();
  const gain = state.audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(state.audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

function initUtilityControls() {
  const musicBtn = $('#music-toggle');
  const loveModeBtn = $('#love-mode-toggle');

  const melody = [523.25, 659.25, 783.99, 987.77, 1046.5, 987.77, 783.99, 659.25];
  let step = 0;

  musicBtn?.addEventListener('click', async () => {
    state.isMusicPlaying = !state.isMusicPlaying;
    musicBtn.setAttribute('aria-pressed', String(state.isMusicPlaying));

    if (state.isMusicPlaying) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!state.audioCtx && AudioCtx) {
        state.audioCtx = new AudioCtx();
      }
      if (state.audioCtx?.state === 'suspended') {
        await state.audioCtx.resume();
      }
      playChimeNote(melody[step % melody.length]);
      step += 1;
      state.musicTimer = setInterval(() => {
        playChimeNote(melody[step % melody.length]);
        step += 1;
      }, 650);
      announce('Romantic music chime turned on.');
    } else {
      clearInterval(state.musicTimer);
      state.musicTimer = null;
      announce('Romantic music chime turned off.');
    }
  });

  loveModeBtn?.addEventListener('click', () => {
    state.isLoveMode = !state.isLoveMode;
    loveModeBtn.setAttribute('aria-pressed', String(state.isLoveMode));
    document.body.classList.toggle('love-mode', state.isLoveMode);
    spawnFloatingPetals(state.isLoveMode ? 32 : 18);
    if (state.isLoveMode) {
      fireLoveConfetti({ particleCount: 45, spread: 85, origin: { y: 0.3 } });
      announce('Extra sparkle Love Mode enabled!');
    } else {
      announce('Love Mode returned to gentle glow.');
    }
  });
}

/* ==========================================================================
   Scroll-Reveal Observer
   ========================================================================== */
function initScrollReveals() {
  if (state.reducedMotion) return;
  document.documentElement.classList.add('js-motion');

  const elements = $$('.reveal-on-scroll:not(.is-visible)');
  if (!elements.length) return;
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Bootstrap Application
   ========================================================================== */
function bootstrap() {
  hydrateStaticTexts();
  renderLetterParagraphs();
  renderMemoriesCarousel();
  renderFlipCards();
  renderTimeline();
  renderOpenWhenCards();
  renderCoupons();

  initAnniversaryCounter();
  initOpeningExperience();
  initHeroAndLetter();
  initLoveJar();
  initFinaleAndCouponsReset();
  initUtilityControls();
  initTiltCards();
  spawnFloatingPetals(18);
  initParallaxAndSparkles();
  initScrollReveals();
}

document.addEventListener('DOMContentLoaded', bootstrap);
