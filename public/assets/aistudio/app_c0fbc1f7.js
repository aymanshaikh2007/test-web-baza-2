/* ==========================================================================
   RAG — hanging rail showcase + store page
   --------------------------------------------------------------------------
   README

   Everything you would normally change lives in BRAND and PRODUCTS below.
   You never need to touch the code under "ENGINE".

   ▸ ADD A PRODUCT
     1. Put the images in /assets. Each garment needs a FRONT and a BACK
        image, transparent background, hanger included at the top, the hook
        centred. Front and back must be the same pixel size.
        Save a .png and (optionally) a .webp with the same name next to it.
     2. Copy one object in PRODUCTS, give it a unique `id` (letters, numbers
        and dashes), then update title, price, sizes, description, bullets.
     3. Set `ratio` = image width ÷ image height (e.g. 1075 / 1400 = 0.77).
        This reserves the right space before images load (no layout shift).
     4. The rail order is the order of the PRODUCTS array. 6–8 looks best.

   ▸ SIDE PHOTO (how it hangs on the rail)
     On the rail each piece hangs side-on, like a real clothes rail. Add a
     side photo to the colour as `side: "assets/name-side.png"` and set the
     product's `sideRatio` = side image width ÷ height. Touching the piece
     turns it round to the front photo. No side photo? The front is used.

   ▸ ADD A COLOUR TO A PRODUCT
     Add an entry to that product's `colours` array (1 to 4 colours):
       { name: "BEIGE", hex: "#C9B79C",
         front: "assets/tee-beige-front.png", back: "assets/tee-beige-back.png" }
     `hex` tints the hanging tag in the product view. The first colour is the
     one shown on the rail.

   ▸ CHANGE THE BRAND COLOUR / BACKGROUND
     Edit BRAND.accent (ticker + tiny highlights) and BRAND.background.
     Any CSS colour works ("#ff2a2a", "rgb(...)").

   ▸ WHERE "SEE AVAILABILITY" GOES
     BRAND.useBuiltInStore = true  → links open product.html (this site's own
                                      store page with a cart).
     BRAND.useBuiltInStore = false → links open each product's
                                      availabilityUrl, and the home button opens
                                      BRAND.storeBaseUrl.

   ▸ CHECKOUT
     BRAND.checkout = "whatsapp" → sends a pre-filled WhatsApp message with
                                   the cart to BRAND.whatsapp.
     BRAND.checkout = "store"    → opens BRAND.storeBaseUrl.
   ========================================================================== */

const BRAND = {
  name: "RAG",
  logo: "assets/logo.png",            // transparent PNG/SVG, shown top-centre
  accent: "#39FF14",                  // ticker strip + tiny highlights
  background: "#EDEDEA",
  tickerText: "IT'S US, NEVER THEM • NEW DROPS • LAGOS •",
  headline: "IT'S US, NEVER THEM.",       // big line under the logo; text after the comma is shown in grey
  instagram: "@rag",                  // shown in About / Contact
  email: "hello@rag.example",
  whatsapp: "2340000000000",          // international format, digits only
  about: "RAG is a streetwear label built on texture, print and attitude. Pieces are made in small runs and hung here as they drop.",
  currency: "NGN",                    // base currency of the prices below
  locale: "en-NG",
  // Extra currencies for the store-page selector. rate = value of 1 base unit.
  currencies: { NGN: 1, USD: 0.00065, GBP: 0.0005, ZAR: 0.012 },
  storeBaseUrl: "https://store.example.com",   // external store (if any)
  useBuiltInStore: true,              // true = SEE AVAILABILITY opens product.html
  checkout: "whatsapp",               // "whatsapp" or "store"
  useWebP: true,                      // serve .webp with .png fallback
  storeNav: [                         // store-page top-left nav
    { label: "BRAND", href: "index.html" },
    { label: "WARDROBE", href: "index.html" },
    { label: "NEW ARRIVALS", href: "index.html" },
    { label: "LOGIN", href: "https://store.example.com/account" },
    { label: "ORDERS", href: "https://store.example.com/account" }
  ],
  accountUrl: "https://store.example.com/account"
};

const PRODUCTS = [
  {
    id: "jharokha-hoodie",
    title: "JHAROKHA PAISLEY HOODIE",
    price: 380000,
    ratio: 1095 / 1400,
    sideRatio: 0.341,
    availabilityUrl: "https://store.example.com/products/jharokha-hoodie",
    colours: [
      { name: "SKY", hex: "#A9C4E8", front: "assets/hoodie-paisley-front.png", back: "assets/hoodie-paisley-back.png",
        side: "assets/hoodie-paisley-side.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "All-over paisley fleece hoodie with appliqué patchwork panels and an arched architectural print on the back.",
    bullets: ["All-over paisley print", "Raw-edge appliqué patches", "Brushed fleece interior", "Arched back panel"]
  },
  {
    id: "faith-tank",
    title: "FAITH STAYED TANK TOP",
    price: 150000,
    ratio: 855 / 1400,
    sideRatio: 0.327,
    availabilityUrl: "https://store.example.com/products/faith-tank",
    colours: [
      { name: "BLACK", hex: "#141414", front: "assets/tank-black-front.png", back: "assets/tank-black-back.png",
        side: "assets/tank-black-side.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "A washed-black sleeveless tee with a hand-brushed FAITH print across the front and a gothic triple cross on the back.",
    bullets: ["Boxy, cropped-armhole fit", "Washed heavyweight cotton", "\"Fear left, Faith stayed\" neck-rib print", "Cross graphic on back"]
  },
  {
    id: "tapestry-biker",
    title: "TAPESTRY JUNGLE BIKER JACKET",
    price: 450000,
    ratio: 1075 / 1400,
    sideRatio: 0.333,
    availabilityUrl: "https://store.example.com/products/tapestry-biker",
    colours: [
      { name: "FOREST", hex: "#1F5B3A", front: "assets/jacket-green-front.png", back: "assets/jacket-green-back.png",
        side: "assets/jacket-green-side.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "A biker jacket cut from a heavy woven tapestry: jungle camo in green, rust and black, finished with a raw frayed hem.",
    bullets: ["Jacquard tapestry weave", "Asymmetric zip front", "Sun motif at chest and back yoke", "Frayed hem and woven waistband"]
  },
  {
    id: "spirit-tee",
    title: "SPIRIT OF THE FOREST TEE",
    price: 180000,
    ratio: 1133 / 1400,
    sideRatio: 0.357,
    availabilityUrl: "https://store.example.com/products/spirit-tee",
    colours: [
      { name: "RED", hex: "#B0141B", front: "assets/tee-red-front.png", back: "assets/tee-red-back.png",
        side: "assets/tee-red-side.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "Oversized red tee with a small chest logo up front and a full-back illustrated elephant print.",
    bullets: ["Heavyweight cotton jersey", "Dropped shoulder, boxy fit", "Full-back elephant print", "Script detailing on sleeves"]
  },
  {
    id: "studded-harrington",
    title: "STUDDED SUEDE HARRINGTON",
    price: 420000,
    ratio: 1081 / 1400,
    sideRatio: 0.337,
    availabilityUrl: "https://store.example.com/products/studded-harrington",
    colours: [
      { name: "CRIMSON", hex: "#A3121B", front: "assets/jacket-red-front.png", back: "assets/jacket-red-back.png",
        side: "assets/jacket-red-side.png" }
    ],
    sizes: ["S", "M", "L", "XL"],
    description: "A crimson suede-feel Harrington scattered with hand-set metal studs, heaviest across the shoulders and sleeves.",
    bullets: ["Brushed suede-feel shell", "Hand-set metal studs", "Two-way silver zip", "Elasticated cuffs and hem"]
  }
];

/* If a product has no images, these SVG silhouettes are generated instead,
   so the site still works before real photos arrive. */
const PLACEHOLDERS = true;


/* ==========================================================================
   ENGINE — shared helpers
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyTheme() {
  const r = document.documentElement.style;
  r.setProperty("--bg", BRAND.background);
  r.setProperty("--accent", BRAND.accent);
  // darker version of the accent, readable on white (store nav)
  r.setProperty("--accent-ink", `color-mix(in srgb, ${BRAND.accent} 50%, #000)`);
  const logo = $("#brandLogo");
  if (logo) { logo.src = BRAND.logo; logo.alt = BRAND.name; }
  document.title = document.body.dataset.page === "store" ? document.title : BRAND.name;
}

/** Title-case "DISTRESSED TANK TOP" → "Distressed Tank Top" */
const titleCase = s => s.toLowerCase().replace(/\b([a-z])/g, m => m.toUpperCase());

/** Choose black or white text for a background colour. */
function inkFor(hex) {
  const h = hex.replace("#", "");
  const n = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4].map(i => parseInt(n.substr(i, 2), 16) / 255)
    .map(c => (c <= .03928 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4));
  return .2126 * r + .7152 * g + .0722 * b > .35 ? "#111" : "#fff";
}

/** Simple SVG garment silhouette (hanger included) used as a placeholder. */
function placeholderSVG(hex, back) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 780 1000'>
    <path d='M390 70c0-30 26-52 52-42 22 8 26 36 8 50L390 118' fill='none' stroke='#777' stroke-width='9'/>
    <path d='M250 140h280l30 28H220z' fill='#5a3a24'/>
    <path d='M250 150l-150 60-70 330 110 25 40-200v600h420V415l40 200 110-25-70-330-150-60c-20 50-70 70-140 70s-120-20-140-70z' fill='${hex}'/>
    ${back ? "" : "<path d='M340 170c15 30 85 30 100 0' fill='none' stroke='rgba(0,0,0,.25)' stroke-width='6'/>"}
  </svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

/** Resolve an image path for a colour/side, falling back to a placeholder. */
function imgSrc(colour, side) {
  const p = colour[side];
  if (!p && PLACEHOLDERS) return placeholderSVG(colour.hex, side === "back");
  return p;
}
const webpOf = src => (BRAND.useWebP && /\.png$/i.test(src) ? src.replace(/\.png$/i, ".webp") : null);

/** <picture> markup with WebP source + PNG fallback. */
function pictureHTML(src, { lazy = false, alt = "" } = {}) {
  const w = webpOf(src);
  return `<picture>${w ? `<source type="image/webp" srcset="${w}">` : ""}<img src="${src}" alt="${alt}" draggable="false" decoding="async"${lazy ? ' loading="lazy"' : ""}></picture>`;
}
/** Swap the image inside an existing <picture>. */
function setPicture(root, src) {
  const source = root.querySelector("source");
  const w = webpOf(src);
  if (source && w) source.srcset = w; else if (source) source.remove();
  root.querySelector("img").src = src;
}

/** Warm the browser cache for an image (uses WebP when possible). */
const preloaded = new Set();
function preload(src) {
  const best = webpOf(src) || src;
  if (!best || preloaded.has(best)) return Promise.resolve();
  preloaded.add(best);
  const i = new Image(); i.decoding = "async"; i.src = best;
  return i.decode ? i.decode().catch(() => {}) : Promise.resolve();
}

function money(amount, code = BRAND.currency) {
  const rate = BRAND.currencies[code] ?? 1;
  try {
    return new Intl.NumberFormat(BRAND.locale, { style: "currency", currency: code, minimumFractionDigits: 2 }).format(amount * rate);
  } catch { return `${code} ${(amount * rate).toFixed(2)}`; }
}

function availabilityHref(product) {
  if (BRAND.useBuiltInStore) return product ? `product.html?id=${encodeURIComponent(product.id)}` : `product.html?id=${encodeURIComponent(PRODUCTS[0].id)}`;
  return product ? product.availabilityUrl : BRAND.storeBaseUrl;
}

/** Seamless ticker: two identical halves scrolling to -50%. */
function buildTicker() {
  const track = $("#tickerTrack");
  if (!track) return;
  const unit = `<span>${BRAND.tickerText}</span>`;
  track.innerHTML = unit;
  const one = track.firstElementChild.getBoundingClientRect().width || 300;
  const copies = Math.max(2, Math.ceil(window.innerWidth / one) + 1);
  const half = unit.repeat(copies);
  track.innerHTML = half + half;
  track.style.setProperty("--tick-dur", `${(one * copies) / 45}s`);   // ~45px/s
}

const anim = (el, frames, opts) =>
  el.animate ? el.animate(frames, { fill: "both", ...opts }) : { finished: Promise.resolve(), cancel() {} };


/* ==========================================================================
   ENGINE — showcase (index.html)
   ========================================================================== */

function initShowcase() {
  const stage = $("#stage"), rack = $("#rack"), caption = $("#caption");

  /* ---------- headline under the logo ---------- */
  const headline = $("#headline");
  if (headline && BRAND.headline) {
    const cut = BRAND.headline.indexOf(",");
    const a = cut < 0 ? BRAND.headline : BRAND.headline.slice(0, cut + 1);
    const b = cut < 0 ? "" : BRAND.headline.slice(cut + 1).trim();
    headline.innerHTML = `<span class="hl-a">${a}</span>${b ? ` <span class="hl-b">${b}</span>` : ""}`;
  } else if (headline) headline.remove();
  const pv = $("#pv");
  const items = [];        // { el, swing, product, angle, vel, cx }

  /* ---------- build the rail ---------- */
  // Clothes hang side-on, packed like a real rail (the `side` photo). The one
  // you point at or touch turns round to its front photo and the others slide
  // apart to make room. Products without a side photo use the front, turned.
  PRODUCTS.forEach((p, i) => {
    const c = p.colours[0];
    const front = imgSrc(c, "front");
    const side = c.side || null;
    const el = document.createElement("button");
    el.type = "button";
    el.className = "garment" + (side ? "" : " no-side");
    el.setAttribute("role", "listitem");
    el.setAttribute("aria-label", `${titleCase(p.title)}, ${titleCase(c.name)}. Open product`);
    el.style.setProperty("--ratio", p.ratio || .78);
    el.style.setProperty("--sratio", side ? (p.sideRatio || .34) : (p.ratio || .78));
    el.innerHTML = `
      <div class="drop"><div class="swing">
        <div class="face face-side">
          <div class="g-shadow" aria-hidden="true">${pictureHTML(side || front)}</div>
          <div class="g-img">${pictureHTML(side || front)}</div>
        </div>
        <div class="face face-front">
          <div class="g-shadow" aria-hidden="true">${pictureHTML(front, { lazy: true })}</div>
          <div class="g-img">${pictureHTML(front, { lazy: true })}</div>
        </div>
      </div></div>`;
    rack.appendChild(el);
    items.push({ el, swing: $(".swing", el), drop: $(".drop", el), product: p, angle: 0, vel: 0, cx: 0, w: 0, sw: 0 });
  });

  // first product: preload every image so the first open is instant
  PRODUCTS[0].colours.forEach(c => { preload(imgSrc(c, "front")); preload(imgSrc(c, "back")); });
  // front photos of everything on the rail, so turning is instant
  setTimeout(() => PRODUCTS.forEach(p => preload(imgSrc(p.colours[0], "front"))), 600);

  const homeAvail = $("#homeAvail");
  homeAvail.href = availabilityHref(null);
  if (BRAND.useBuiltInStore) homeAvail.removeAttribute("target");

  /* ---------- rail layout ---------- */
  const railEl = $(".rail");
  let hovered = -1, pitch = 0, base = [];

  function layout() {
    const vw = window.innerWidth, n = items.length;
    const gh = rack.offsetHeight;
    items.forEach(it => {
      it.w = it.el.offsetWidth;
      it.sw = gh * parseFloat(getComputedStyle(it.el).getPropertyValue("--sratio"));
    });
    const avgSide = items.reduce((a, it) => a + it.sw, 0) / n;
    const maxW = Math.max(...items.map(it => it.w));
    const edge = Math.max(16, vw * .05);
    // shoulder to shoulder, squeezing tighter if the screen is narrow
    const room = vw - edge * 2 - maxW;
    pitch = n > 1 ? Math.max(10, Math.min(avgSide * .9, room / (n - 1))) : 0;
    const span = (n - 1) * pitch;
    const start = vw / 2 - span / 2;
    base = items.map((_, i) => start + i * pitch);
    // rod: the group plus room for a garment turning at either end
    const pad = Math.max(maxW / 2, avgSide) + 20;
    railEl.style.left = `${Math.max(6, start - pad)}px`;
    railEl.style.width = `${Math.min(vw - 12, span + pad * 2)}px`;
    position();
  }

  function position() {
    const h = hovered;
    items.forEach((it, i) => {
      let c = base[i];
      if (h >= 0 && i !== h) {
        // push neighbours just clear of the turned garment
        const need = items[h].w / 2 + it.sw / 2 - it.sw * .12;
        const shift = Math.max(0, need - pitch);
        c += Math.sign(i - h) * shift;
      }
      it.cx = c;
      it.el.style.transform = `translate3d(${(c - it.w / 2).toFixed(1)}px,0,0)`;
      it.el.style.zIndex = i === h ? 100 : (h < 0 ? i + 1 : 60 - Math.abs(i - h));
      it.el.classList.toggle("is-front", i === h);
    });
  }

  /** which garment is under this x position */
  function pick(x) {
    if (hovered >= 0 && Math.abs(x - items[hovered].cx) < items[hovered].w * .42) return hovered;
    let best = -1, d = Infinity;
    items.forEach((it, i) => { const k = Math.abs(x - it.cx); if (k < d) { d = k; best = i; } });
    const r = railEl.getBoundingClientRect();
    return x >= r.left - 10 && x <= r.right + 10 ? best : -1;
  }
  /** is this y inside the band where the clothes hang */
  function inBand(y) {
    const r = rack.getBoundingClientRect();
    return y >= r.top - 24 && y <= r.bottom;
  }

  /* ---------- pendulum physics ---------- */
  const K = 38, DAMP = 2.1, MAXA = 7;
  let running = false, lastT = 0;
  function tick(t) {
    const dt = Math.min(.033, (t - lastT) / 1000 || .016); lastT = t;
    let moving = false;
    for (const it of items) {
      const acc = -K * it.angle - DAMP * it.vel;
      it.vel += acc * dt;
      it.angle = Math.max(-MAXA, Math.min(MAXA, it.angle + it.vel * dt));
      if (Math.abs(it.angle) > .01 || Math.abs(it.vel) > .02) moving = true;
      else { it.angle = 0; it.vel = 0; }
      it.swing.style.transform = `rotate(${it.angle.toFixed(3)}deg)`;
    }
    if (moving) requestAnimationFrame(tick); else running = false;
  }
  function kick() {
    if (REDUCED || running) return;
    running = true; lastT = performance.now(); requestAnimationFrame(tick);
  }
  function sway(x, dx) {
    if (REDUCED || !dx) return;
    const reach = Math.max(pitch * 2.5, 60);
    for (const it of items) {
      const d = Math.abs(x - it.cx);
      if (d < reach) it.vel += dx * .3 * (1 - d / reach);
    }
    kick();
  }

  /* ---------- drop-in on load ---------- */
  function dropIn() {
    const railBottom = rack.getBoundingClientRect().bottom;
    items.forEach((it, i) => {
      if (REDUCED) { anim(it.drop, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: i * 80 }); return; }
      anim(it.drop, [
        { transform: `translateY(${-railBottom - 40}px)`, opacity: 0, offset: 0 },
        { opacity: 1, offset: .25 },
        { transform: "translateY(0)", opacity: 1 }
      ], { duration: 720, delay: i * 80, easing: "cubic-bezier(.5,0,.35,1)" })
        .finished.then(() => { it.vel += (i % 2 ? -1 : 1) * (22 + Math.random() * 10); kick(); });
    });
  }

  /* ---------- turning a garment to face you ---------- */
  function setHover(i, quiet) {
    if (hovered === i) return;
    const prev = hovered;
    hovered = i;
    position();
    if (i >= 0) { items[i].vel += (prev < i ? 1 : -1) * 14; kick(); }
    if (i >= 0 && !quiet) {
      const p = items[i].product;
      caption.textContent = `${titleCase(p.title)}, ${titleCase(p.colours[0].name)}`;
      caption.classList.add("is-on");
      p.colours.forEach(c => preload(imgSrc(c, "front")));
    } else caption.classList.remove("is-on");
  }

  const pvOpen = () => document.body.classList.contains("pv-open");

  // mouse: point at a garment to turn it, click to open
  let lastMX = null;
  stage.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" || pvOpen()) return;
    const dx = lastMX == null ? 0 : e.clientX - lastMX; lastMX = e.clientX;
    if (!inBand(e.clientY)) { if (hovered >= 0) setHover(-1); return; }
    setHover(pick(e.clientX));
    sway(e.clientX, dx);
  });
  stage.addEventListener("pointerleave", e => {
    if (e.pointerType !== "mouse") return;
    lastMX = null; if (!pvOpen()) setHover(-1);
  });

  // touch: first touch turns a garment round, touching it again opens it.
  // Sliding a finger along the rail flips through the pieces.
  let press = null;
  stage.addEventListener("pointerdown", e => {
    if (pvOpen() || !inBand(e.clientY)) return;
    press = { x: e.clientX, lastX: e.clientX, moved: false, before: hovered, type: e.pointerType };
  });
  stage.addEventListener("pointermove", e => {
    if (!press || e.pointerType === "mouse") return;
    if (Math.abs(e.clientX - press.x) > 8) press.moved = true;
    if (press.moved) { setHover(pick(e.clientX)); sway(e.clientX, e.clientX - press.lastX); }
    press.lastX = e.clientX;
  });
  stage.addEventListener("pointerup", e => {
    if (!press) return;
    const t = press; press = null;
    if (t.moved || pvOpen() || !inBand(e.clientY)) return;
    const i = pick(e.clientX);
    if (i < 0) { setHover(-1); return; }
    if (t.type === "mouse" || i === t.before) openProduct(i);
    else setHover(i);
  });
  stage.addEventListener("pointercancel", () => { press = null; });

  // keyboard: Tab to a garment turns it, Enter opens it
  items.forEach((it, i) => {
    it.el.addEventListener("focus", () => { if (it.el.matches(":focus-visible")) setHover(i); });
    it.el.addEventListener("blur", () => { if (!pvOpen() && it.el.matches(":focus-visible")) setHover(-1); });
    it.el.addEventListener("click", e => { if (e.detail === 0) openProduct(i); });
  });

  /* ======================================================================
     Product view
     ====================================================================== */
  const move = $("#pvMove"), swap = $("#pvSwap"), hang = $("#pvHang"), flip = $("#pvFlip");
  const layers = $("#pvLayers"), shadow = $("#pvShadow"), tagsEl = $("#pvTags");
  const titleEl = $("#pvTitle"), availEl = $("#pvAvail");
  const btnFront = $("#sideFront"), btnBack = $("#sideBack");
  const fadeEls = [$("#pvClose"), $("#pvPrev"), $("#pvNext"), tagsEl, $("#pvInfo")];
  fadeEls.forEach(el => el.classList.add("pv-fade"));

  const state = { index: -1, colour: 0, side: "front", busy: false };
  const DUR = 700, EASE = "cubic-bezier(.65,0,.35,1)";

  function currentSrc() { return imgSrc(PRODUCTS[state.index].colours[state.colour], state.side); }

  /** Fill the product view for the current product (no animation). */
  function renderProduct() {
    const p = PRODUCTS[state.index];
    hang.style.setProperty("--ratio", p.ratio || .78);
    const src = currentSrc();
    layers.innerHTML = `<div class="pv-layer">${pictureHTML(src, { alt: `${titleCase(p.title)}, ${titleCase(p.colours[state.colour].name)}, ${state.side}` })}</div>`;
    shadow.innerHTML = pictureHTML(src);
    titleEl.textContent = p.title;
    availEl.href = availabilityHref(p);
    if (BRAND.useBuiltInStore) availEl.removeAttribute("target"); else availEl.target = "_blank";
    setSideButtons();
    tagsEl.innerHTML = "";
    p.colours.forEach((c, ci) => {
      const t = document.createElement("button");
      t.type = "button"; t.className = "tag";
      t.setAttribute("aria-pressed", ci === state.colour);
      t.setAttribute("aria-label", `Colour ${titleCase(c.name)}`);
      t.style.setProperty("--tint", c.hex);
      t.style.setProperty("--tint-ink", inkFor(c.hex));
      t.innerHTML = `<span class="tag-inner"><span class="tag-card"><span>${c.name}</span></span></span>`;
      t.addEventListener("click", () => setColour(ci));
      tagsEl.appendChild(t);
    });
    items.forEach((it, i) => it.el.classList.toggle("is-hidden", i === state.index));
    // warm every variant of this product and its neighbours
    [state.index, (state.index + 1) % PRODUCTS.length, (state.index - 1 + PRODUCTS.length) % PRODUCTS.length]
      .forEach(pi => PRODUCTS[pi].colours.forEach(c => { preload(imgSrc(c, "front")); preload(imgSrc(c, "back")); }));
  }

  function setSideButtons() {
    btnFront.setAttribute("aria-pressed", state.side === "front");
    btnBack.setAttribute("aria-pressed", state.side === "back");
  }

  /** transform that maps the product-view garment onto a rail garment */
  function flipTransform(i) {
    const from = items[i].el.getBoundingClientRect();
    const to = move.getBoundingClientRect();
    const s = from.height / to.height;
    return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${s})`;
  }

  async function openProduct(i) {
    if (state.busy || pv.classList.contains("is-open")) return;
    state.busy = true;
    state.index = i; state.colour = 0; state.side = "front";
    setHover(i, true);
    items[i].angle = 0; items[i].vel = 0; items[i].swing.style.transform = "";
    renderProduct();
    pv.scrollTop = 0;
    pv.classList.add("is-open"); pv.setAttribute("aria-hidden", "false");
    document.body.classList.add("pv-open");
    requestAnimationFrame(() => pv.classList.add("ui-on"));

    if (REDUCED) {
      await anim(move, [{ opacity: 0 }, { opacity: 1 }], { duration: 350 }).finished;
    } else {
      await anim(move, [{ transform: flipTransform(i) }, { transform: "none" }], { duration: DUR, easing: EASE }).finished;
    }
    state.busy = false;
    $("#pvClose").focus({ preventScroll: true, focusVisible: false });
  }

  async function closeProduct() {
    if (state.busy || !pv.classList.contains("is-open")) return;
    state.busy = true;
    const i = state.index;
    pv.classList.remove("ui-on");
    document.body.classList.remove("pv-open");
    // morph back to the rail's image (first colour, front) while flying home
    if (state.side !== "front" || state.colour !== 0) {
      state.side = "front"; state.colour = 0;
      crossfadeTo(currentSrc());
    }
    if (REDUCED) await anim(move, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished;
    else await anim(move, [{ transform: "none" }, { transform: flipTransform(i) }], { duration: DUR, easing: EASE }).finished;
    items[i].el.classList.remove("is-hidden");
    pv.classList.remove("is-open"); pv.setAttribute("aria-hidden", "true");
    move.getAnimations?.().forEach(a => a.cancel());
    items[i].vel += 14; kick();                     // settles back on the rail
    state.busy = false; state.index = -1;
    items[i].el.focus({ preventScroll: true });
  }

  /** colour tag click: crossfade to that colour */
  async function setColour(ci) {
    if (ci === state.colour || state.busy) return;
    state.colour = ci;
    [...tagsEl.children].forEach((t, k) => t.setAttribute("aria-pressed", k === ci));
    if (!REDUCED) {
      [...tagsEl.children].forEach((t, k) => anim(t, [
        { transform: "rotate(0)" }, { transform: `rotate(${k === ci ? 7 : 4}deg)` },
        { transform: "rotate(-3deg)" }, { transform: "rotate(1deg)" }, { transform: "rotate(0)" }
      ], { duration: 900, easing: "ease-out", delay: k * 40, fill: "none" }));
      anim(hang, [{ transform: "rotate(0)" }, { transform: "rotate(2.2deg)" }, { transform: "rotate(-1.4deg)" },
        { transform: "rotate(.5deg)" }, { transform: "rotate(0)" }], { duration: 1000, easing: "ease-out", fill: "none" });
    }
    await crossfadeTo(currentSrc());
  }

  async function crossfadeTo(src) {
    await preload(src);
    const layer = document.createElement("div");
    layer.className = "pv-layer";
    layer.innerHTML = pictureHTML(src);
    layer.style.opacity = 0;
    layers.appendChild(layer);
    shadow.innerHTML = pictureHTML(src);
    await anim(layer, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-in-out" }).finished;
    while (layers.children.length > 1) layers.firstElementChild.remove();
    layer.getAnimations?.().forEach(a => a.cancel()); layer.style.opacity = "";
  }

  /** FRONT/BACK: rotateY, swapping images at 90° */
  async function flipTo(side) {
    if (side === state.side || state.busy) return;
    state.busy = true;
    state.side = side; setSideButtons();
    const src = currentSrc();
    await preload(src);
    if (REDUCED) { await crossfadeTo(src); state.busy = false; return; }
    const dir = side === "back" ? 1 : -1;
    await anim(flip, [{ transform: "rotateY(0)" }, { transform: `rotateY(${90 * dir}deg)` }], { duration: 230, easing: "cubic-bezier(.55,0,.9,.4)" }).finished;
    setPicture(layers.lastElementChild, src);
    setPicture(shadow, src);
    await anim(flip, [{ transform: `rotateY(${-90 * dir}deg)` }, { transform: "rotateY(0)" }], { duration: 270, easing: "cubic-bezier(.1,.6,.45,1)" }).finished;
    flip.getAnimations?.().forEach(a => a.cancel());
    state.busy = false;
  }

  /** previous / next product */
  async function step(dir) {
    if (state.busy || state.index < 0) return;
    state.busy = true;
    const out = REDUCED ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-90 * dir}px) rotateY(${70 * dir}deg)` }];
    await anim(swap, out, { duration: 320, easing: "cubic-bezier(.5,0,.75,0)" }).finished;
    state.index = (state.index + dir + PRODUCTS.length) % PRODUCTS.length;
    state.colour = 0; state.side = "front";
    setHover(state.index, true);                    // the rail behind follows along
    renderProduct();
    await preload(currentSrc());
    const inn = REDUCED ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateX(${90 * dir}px) rotateY(${-70 * dir}deg)` }, { opacity: 1, transform: "none" }];
    await anim(swap, inn, { duration: 480, easing: "cubic-bezier(.2,.7,.3,1)" }).finished;
    swap.getAnimations?.().forEach(a => a.cancel());
    if (!REDUCED) anim(hang, [{ transform: "rotate(0)" }, { transform: `rotate(${-2 * dir}deg)` }, { transform: `rotate(${1.1 * dir}deg)` }, { transform: "rotate(0)" }], { duration: 900, easing: "ease-out", fill: "none" });
    state.busy = false;
  }

  $("#pvClose").addEventListener("click", closeProduct);
  $("#pvPrev").addEventListener("click", () => step(-1));
  $("#pvNext").addEventListener("click", () => step(1));
  btnFront.addEventListener("click", () => flipTo("front"));
  btnBack.addEventListener("click", () => flipTo("back"));

  // swipe in product view
  let touch = null;
  pv.addEventListener("touchstart", e => { const t = e.touches[0]; touch = { x: t.clientX, y: t.clientY }; }, { passive: true });
  pv.addEventListener("touchend", e => {
    if (!touch) return;
    const t = e.changedTouches[0], dx = t.clientX - touch.x, dy = t.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- About / Contact panel ---------- */
  const panel = $("#panel");
  let panelReturn = null;
  const igHandle = BRAND.instagram.replace(/^@/, "");
  const panels = {
    about: { title: `About ${BRAND.name}`, body: `<p>${BRAND.about}</p><a href="https://instagram.com/${igHandle}" target="_blank" rel="noopener">Instagram ${BRAND.instagram} ↗</a>` },
    contact: { title: "Contact", body: `
      <a href="mailto:${BRAND.email}">Email · ${BRAND.email}</a>
      <a href="https://wa.me/${BRAND.whatsapp}" target="_blank" rel="noopener">WhatsApp ↗</a>
      <a href="https://instagram.com/${igHandle}" target="_blank" rel="noopener">Instagram ${BRAND.instagram} ↗</a>` }
  };
  function openPanel(key, btn) {
    panelReturn = btn;
    $("#panelTitle").textContent = panels[key].title;
    $("#panelBody").innerHTML = panels[key].body;
    panel.hidden = false;
    $("#panelClose").focus();
  }
  function closePanel() { panel.hidden = true; panelReturn?.focus(); }
  document.querySelectorAll("[data-panel]").forEach(b => b.addEventListener("click", () => openPanel(b.dataset.panel, b)));
  $("#panelClose").addEventListener("click", closePanel);
  panel.addEventListener("click", e => { if (e.target === panel) closePanel(); });

  /* ---------- keyboard ---------- */
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!panel.hidden) closePanel(); else closeProduct(); return; }
    if (!pv.classList.contains("is-open") || !panel.hidden) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
  });

  /* ---------- go ---------- */
  let rT;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(() => { layout(); buildTicker(); }, 120); });
  layout();
  requestAnimationFrame(() => rack.classList.add("is-ready"));   // animate moves only after first layout
  dropIn();
}


/* ==========================================================================
   ENGINE — store page (product.html?id=...)
   ========================================================================== */

function initStore() {
  const params = new URLSearchParams(location.search);
  const product = PRODUCTS.find(p => p.id === params.get("id")) || PRODUCTS[0];
  const CART_KEY = `${BRAND.name.toLowerCase()}-cart`;
  const CUR_KEY = `${BRAND.name.toLowerCase()}-currency`;
  const st = { colour: 0, size: null, qty: 1, currency: BRAND.currency };
  try { const c = localStorage.getItem(CUR_KEY); if (c && BRAND.currencies[c] != null) st.currency = c; } catch {}

  document.title = `${titleCase(product.title)} — ${BRAND.name}`;

  /* header */
  $("#storeNav").innerHTML = BRAND.storeNav.map(n => `<a href="${n.href}">${n.label}</a>`).join("");
  $("#accountBtn").href = BRAND.accountUrl;
  const cur = $("#currency");
  cur.innerHTML = Object.keys(BRAND.currencies).map(c => `<option${c === st.currency ? " selected" : ""}>${c}</option>`).join("");
  cur.addEventListener("change", () => { st.currency = cur.value; try { localStorage.setItem(CUR_KEY, cur.value); } catch {} renderPrice(); renderCart(); });

  const searchBtn = $("#searchBtn"), searchBar = $("#searchBar"), searchInput = $("#searchInput");
  $("#searchList").innerHTML = PRODUCTS.map(p => `<option value="${titleCase(p.title)}">`).join("");
  searchBtn.addEventListener("click", () => {
    searchBar.hidden = !searchBar.hidden;
    searchBtn.setAttribute("aria-expanded", !searchBar.hidden);
    if (!searchBar.hidden) searchInput.focus();
  });
  searchBar.addEventListener("submit", e => {
    e.preventDefault();
    const q = searchInput.value.trim().toLowerCase();
    const hit = PRODUCTS.find(p => p.title.toLowerCase().includes(q));
    if (hit) location.href = `product.html?id=${encodeURIComponent(hit.id)}`;
  });

  /* product details */
  $("#buyTitle").textContent = product.title;
  $("#buyDesc").textContent = product.description;
  $("#buyBullets").innerHTML = product.bullets.map(b => `<li>${b}</li>`).join("");
  const renderPrice = () => { $("#buyPrice").textContent = money(product.price, st.currency); };
  renderPrice();

  /* gallery */
  const gallery = $("#gallery"), dots = $("#galleryDots");
  function renderGallery() {
    const c = product.colours[st.colour];
    const shots = [imgSrc(c, "front"), imgSrc(c, "back")];
    gallery.innerHTML = shots.map((s, i) => `<div class="slide" data-i="${i}">${pictureHTML(s, { lazy: i > 0, alt: `${titleCase(product.title)}, ${titleCase(c.name)}, ${i ? "back" : "front"}` })}</div>`).join("");
    dots.innerHTML = shots.map((_, i) => `<button type="button" aria-label="Image ${i + 1}" aria-current="${i === 0}"></button>`).join("");
    [...dots.children].forEach((d, i) => d.addEventListener("click", () => gallery.scrollTo({ left: i * gallery.clientWidth, behavior: REDUCED ? "auto" : "smooth" })));
    gallery.scrollLeft = 0;
    // desktop zoom: click to zoom, image follows the cursor
    gallery.querySelectorAll(".slide").forEach(sl => {
      const img = $("img", sl);
      sl.addEventListener("click", e => {
        if (window.matchMedia("(hover: none)").matches) return;
        sl.classList.toggle("is-zoom"); moveZoom(e, sl, img);
      });
      sl.addEventListener("mousemove", e => { if (sl.classList.contains("is-zoom")) moveZoom(e, sl, img); });
      sl.addEventListener("mouseleave", () => sl.classList.remove("is-zoom"));
    });
  }
  function moveZoom(e, sl, img) {
    const r = img.getBoundingClientRect();
    const box = sl.classList.contains("is-zoom") ? r : null;
    if (!box) { img.style.transformOrigin = ""; return; }
    // origin is computed from the unscaled box so the point under the cursor stays put
    const base = img.offsetWidth, baseH = img.offsetHeight;
    const left = (sl.clientWidth - base) / 2, top = (sl.clientHeight - baseH) / 2;
    const sr = sl.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - sr.left - left) / base));
    const y = Math.min(1, Math.max(0, (e.clientY - sr.top - top) / baseH));
    img.style.transformOrigin = `${x * 100}% ${y * 100}%`;
  }
  gallery.addEventListener("scroll", () => {
    const i = Math.round(gallery.scrollLeft / Math.max(1, gallery.clientWidth));
    [...dots.children].forEach((d, k) => d.setAttribute("aria-current", k === i ? "true" : "false"));
  }, { passive: true });

  /* options */
  const colourOpts = $("#colourOpts"), sizeOpts = $("#sizeOpts");
  function renderColours() {
    colourOpts.innerHTML = product.colours.map((c, i) => `<button type="button" class="opt" aria-pressed="${i === st.colour}">${c.name}</button>`).join("");
    [...colourOpts.children].forEach((b, i) => b.addEventListener("click", () => { st.colour = i; renderColours(); renderGallery(); }));
    $("#colourName").textContent = product.colours[st.colour].name;
  }
  function renderSizes() {
    sizeOpts.innerHTML = product.sizes.map(s => `<button type="button" class="opt size" aria-pressed="${s === st.size}">${s}</button>`).join("");
    [...sizeOpts.children].forEach((b, i) => b.addEventListener("click", () => { st.size = product.sizes[i]; $("#buyNote").textContent = ""; renderSizes(); }));
  }
  if (product.sizes.length === 1) st.size = product.sizes[0];
  renderColours(); renderSizes(); renderGallery();

  const qtyOut = $("#qty");
  $("#qtyMinus").addEventListener("click", () => { st.qty = Math.max(1, st.qty - 1); qtyOut.textContent = st.qty; });
  $("#qtyPlus").addEventListener("click", () => { st.qty = Math.min(20, st.qty + 1); qtyOut.textContent = st.qty; });

  /* cart (localStorage) */
  const readCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } };
  const writeCart = c => { try { localStorage.setItem(CART_KEY, JSON.stringify(c)); } catch {} renderCart(); };

  function currentLine() {
    if (!st.size) { $("#buyNote").textContent = "Please choose a size."; return null; }
    return { id: product.id, colour: product.colours[st.colour].name, size: st.size, qty: st.qty };
  }
  function addLine(line) {
    const cart = readCart();
    const same = cart.find(l => l.id === line.id && l.colour === line.colour && l.size === line.size);
    if (same) same.qty += line.qty; else cart.push(line);
    writeCart(cart);
  }

  const drawer = $("#drawer"), scrim = $("#scrim");
  function openDrawer() { scrim.hidden = false; drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); $("#drawerClose").focus(); }
  function closeDrawer() { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; $("#cartBtn").focus(); }

  function renderCart() {
    const cart = readCart();
    $("#cartCount").textContent = cart.reduce((n, l) => n + l.qty, 0);
    const list = $("#drawerItems");
    if (!cart.length) { list.innerHTML = `<li class="drawer-empty" style="display:block">Your cart is empty.</li>`; $("#drawerTotal").textContent = money(0, st.currency); return; }
    let total = 0;
    list.innerHTML = cart.map((l, i) => {
      const p = PRODUCTS.find(x => x.id === l.id); if (!p) return "";
      const c = p.colours.find(x => x.name === l.colour) || p.colours[0];
      total += p.price * l.qty;
      return `<li><div class="thumb">${pictureHTML(imgSrc(c, "front"), { alt: "" })}</div>
        <div><div class="t">${titleCase(p.title)}</div><div class="m">${titleCase(l.colour)} · ${l.size} · ${money(p.price, st.currency)}</div>
          <div class="q"><button type="button" data-a="dec" data-i="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button type="button" data-a="inc" data-i="${i}" aria-label="Increase">+</button></div></div>
        <button type="button" class="rm" data-a="rm" data-i="${i}">Remove</button></li>`;
    }).join("");
    $("#drawerTotal").textContent = money(total, st.currency);
  }
  $("#drawerItems").addEventListener("click", e => {
    const b = e.target.closest("button[data-a]"); if (!b) return;
    const cart = readCart(), i = +b.dataset.i;
    if (b.dataset.a === "inc") cart[i].qty++;
    if (b.dataset.a === "dec") cart[i].qty = Math.max(1, cart[i].qty - 1);
    if (b.dataset.a === "rm") cart.splice(i, 1);
    writeCart(cart);
  });

  function checkout(lines) {
    if (BRAND.checkout === "store") { window.open(BRAND.storeBaseUrl, "_blank", "noopener"); return; }
    let total = 0;
    const rows = lines.map(l => {
      const p = PRODUCTS.find(x => x.id === l.id); if (!p) return "";
      total += p.price * l.qty;
      return `• ${titleCase(p.title)} — ${titleCase(l.colour)}, size ${l.size}, qty ${l.qty} (${money(p.price * l.qty, st.currency)})`;
    }).filter(Boolean);
    const msg = `Hi ${BRAND.name}, I'd like to order:\n${rows.join("\n")}\nTotal: ${money(total, st.currency)}`;
    window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }

  $("#addCart").addEventListener("click", () => { const l = currentLine(); if (l) { addLine(l); openDrawer(); } });
  $("#buyNow").addEventListener("click", () => { const l = currentLine(); if (l) checkout([l]); });
  $("#checkout").addEventListener("click", () => { const c = readCart(); if (c.length) checkout(c); });
  $("#cartBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    if (drawer.classList.contains("is-open")) closeDrawer();
    else if (!searchBar.hidden) { searchBar.hidden = true; searchBtn.setAttribute("aria-expanded", "false"); searchBtn.focus(); }
  });
  renderCart();

  let rT;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(buildTicker, 120); });
}


/* ==========================================================================
   Boot
   ========================================================================== */
// page type: from <body data-page>, or detected when the body tag is not ours
if (!document.body.dataset.page) document.body.dataset.page = document.getElementById("rack") ? "showcase" : (document.getElementById("gallery") ? "store" : "");
applyTheme();
buildTicker();
if (document.body.dataset.page === "showcase") initShowcase();
if (document.body.dataset.page === "store") initStore();
document.fonts?.ready.then(buildTicker);
