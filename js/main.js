/* ==========================================================
   BodyCulture Tattoo Studio, site script (home + gallery)
   ----------------------------------------------------------
   EDIT THESE TWO NUMBERS once the owner confirms them.
   Digits only, with country code, no "+" or spaces.
   ========================================================== */
const STUDIO = {
  whatsapp: "91XXXXXXXXXX", // e.g. "919876543210"
  phone:    "91XXXXXXXXXX",
  greeting: "Hi BodyCulture! I found you on your website and I'd like to plan a tattoo.",
};

/* ----------------------------------------------------------
   WELCOME OFFER POPUP: confirm the offer with the owner.
   Set enabled: false to switch the popup off completely.
   ---------------------------------------------------------- */
const OFFER = {
  enabled: true,
  label:    "Welcome offer",
  big:      "10% OFF",                      // ← confirm the % with the owner
  title:    "your first tattoo",
  text:     "Plus a free design consultation. Book through the website and mention this offer.",
  fine:     "For first-time clients. Can't be combined with other offers.",
  button:   "Claim on WhatsApp",
  message:  "Hi BodyCulture! I'd like to claim the website offer: 10% off my first tattoo + a free consultation.",
  showAgainAfterDays: 7,                    // how long before a visitor sees it again
};

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const hasNumber = (n) => /^\d{11,13}$/.test(n);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Theme (light / dark) ---------- */
const root = document.documentElement;
const themeBtn = $(".theme-toggle");
const metaTheme = $('meta[name="theme-color"]');
function setTheme(t, save) {
  root.dataset.theme = t;
  if (metaTheme) metaTheme.content = t === "dark" ? "#2b2926" : "#e7e3dc";
  if (themeBtn) themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
  if (save) try { localStorage.setItem("bc-theme", t); } catch (e) {}
}
setTheme(root.dataset.theme || "light", false);
themeBtn?.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));
// Follow the device setting live, unless the visitor picked a theme themselves
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", (e) => {
  let saved; try { saved = localStorage.getItem("bc-theme"); } catch (err) {}
  if (!saved) setTheme(e.matches ? "dark" : "light", false);
});

/* ---------- WhatsApp + phone links ---------- */
const waUrl = (text) => `https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent(text)}`;
if (hasNumber(STUDIO.whatsapp)) {
  $$("[data-wa]").forEach((a) => { a.href = waUrl(STUDIO.greeting); a.target = "_blank"; a.rel = "noopener"; });
}
if (hasNumber(STUDIO.phone)) {
  $$("[data-tel]").forEach((a) => {
    const n = STUDIO.phone.replace(/^91/, "");
    a.href = `tel:+${STUDIO.phone}`;
    a.textContent = `+91 ${n.slice(0, 5)} ${n.slice(5)}`;
  });
}

/* ---------- Photo placeholders ----------
   Any <img data-ph="file · note"> whose file is missing becomes a labelled box
   saying which file to add. Drop the photo in, refresh, done. */
function toPlaceholder(img) {
  if (img.dataset.swapped) return;
  img.dataset.swapped = "1";
  const box = document.createElement("div");
  box.className = "ph";
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", img.alt);
  const [file, note] = img.dataset.ph.split(" · ");
  box.innerHTML = `<b>${esc(file)}</b><span>${esc(note || "")}</span>`;
  img.replaceWith(box);
}
function watchPlaceholders(scope = document) {
  $$("img[data-ph]", scope).forEach((img) => {
    if (img.complete && img.naturalWidth === 0) toPlaceholder(img);
    else img.addEventListener("error", () => toPlaceholder(img), { once: true });
  });
}

/* ---------- Tattoo cards ---------- */
const list = typeof TATTOOS !== "undefined" ? TATTOOS : [];
const styles = typeof STYLES !== "undefined" ? STYLES : {};

function cardHTML(t, i) {
  const label = styles[t.style] || t.style;
  return `
    <a class="tattoo-card" href="images/work/${esc(t.file)}" data-i="${i}" data-style="${esc(t.style)}">
      <img src="images/work/${esc(t.file)}" alt="${esc(t.title)} tattoo, ${esc(label)}, ${esc(t.placement)}" loading="lazy" decoding="async" data-ph="${esc(t.file)} · ${esc(label)}">
      <span class="tc-view" aria-hidden="true">↗</span>${t.video ? '<span class="tc-video"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg>Video</span>' : ""}
      <span class="tc-info">
        <span class="tc-tag">${esc(label)}</span>
        <span class="tc-title">${esc(t.title)}</span>
        <span class="tc-meta">${esc(t.placement)}</span>
      </span>
    </a>`;
}

function renderGrid(grid) {
  const limit = Number(grid.dataset.limit) || list.length;
  grid.innerHTML = list.slice(0, limit).map(cardHTML).join("");
  watchPlaceholders(grid);
}
$$(".tattoo-grid").forEach(renderGrid);

// Homepage "Recent work" strip: the set is drawn twice so it can loop
// right-to-left without a jump. The copy is hidden from screen readers and keyboard.
const track = $("#recent-track");
if (track) {
  const recent = list.slice(0, Number(track.dataset.limit) || 8);
  const set = recent.map(cardHTML).join("");
  track.innerHTML = set + set;
  $$(".tattoo-card", track).forEach((c, n) => {
    if (n >= recent.length) {
      c.dataset.clone = "1";
      c.setAttribute("aria-hidden", "true");
      c.tabIndex = -1;
    }
  });
  track.style.setProperty("--strip-time", `${recent.length * 5}s`);
  watchPlaceholders(track);
}

// Homepage: style shortcuts (with how many tattoos each) + total count
const styleCounts = list.reduce((m, t) => ((m[t.style] = (m[t.style] || 0) + 1), m), {});
const styleLinks = $("#style-links");
if (styleLinks) {
  styleLinks.innerHTML = Object.entries(styles)
    .map(([key, label]) => `<a href="gallery.html?style=${esc(key)}">${esc(label)}<span class="count">${styleCounts[key] || 0}</span></a>`)
    .join("");
}
const totalCount = $("#total-count");
if (totalCount) totalCount.textContent = String(list.length);

/* ---------- Blog cards ----------
   Homepage preview, the blog page and "Keep reading" under each post are all
   made from js/posts.js. data-limit = how many, data-skip = the post you're on. */
const posts = (typeof POSTS !== "undefined" ? POSTS : []).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
const postDate = (d) => new Date(`${d}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const postCardHTML = (p) => `
  <a class="post-card" href="blog-${esc(p.slug)}.html">
    <span class="post-card-media"><img src="${esc(p.cover || `images/blog/${p.slug}.jpg`)}" alt="" loading="lazy" decoding="async" data-ph="${esc((p.cover || `blog/${p.slug}.jpg`).replace(/^images\//, ""))} · cover photo"></span>
    <span class="post-card-body">
      <span class="post-meta"><span class="post-topic">${esc(p.topic)}</span><time datetime="${esc(p.date)}">${postDate(p.date)}</time><span>${p.mins} min read</span></span>
      <h3 class="post-card-title">${esc(p.title)}</h3>
      <span class="post-card-excerpt">${esc(p.excerpt)}</span>
    </span>
  </a>`;
$$("[data-posts]").forEach((box) => {
  const pick = posts.filter((p) => p.slug !== box.dataset.skip).slice(0, Number(box.dataset.limit) || posts.length);
  box.innerHTML = pick.map(postCardHTML).join("");
  watchPlaceholders(box);
});

/* ---------- Gallery page filters ---------- */
const filterWrap = $("#filters");
const galleryGrid = $("#gallery-grid");
if (filterWrap && galleryGrid) {
  const opts = [["all", "All", list.length], ...Object.entries(styles).map(([k, l]) => [k, l, styleCounts[k] || 0])];
  filterWrap.innerHTML = opts
    .map(([k, l, c]) => `<button class="chip" type="button" data-filter="${k}" aria-pressed="false">${esc(l)} <span class="count">${c}</span></button>`)
    .join("");

  const resultCount = $("#result-count");
  const apply = (key, push) => {
    if (key !== "all" && !styles[key]) key = "all";
    $$(".chip", filterWrap).forEach((c) => {
      const on = c.dataset.filter === key;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    let shown = 0;
    $$(".tattoo-card", galleryGrid).forEach((card) => {
      const hide = key !== "all" && card.dataset.style !== key;
      card.classList.toggle("is-hidden", hide);
      if (!hide) shown++;
    });
    if (resultCount) resultCount.textContent = `${shown} ${shown === 1 ? "tattoo" : "tattoos"}`;
    if (push) {
      const url = new URL(location);
      key === "all" ? url.searchParams.delete("style") : url.searchParams.set("style", key);
      history.replaceState(null, "", url);
    }
  };
  filterWrap.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (b) apply(b.dataset.filter, true);
  });
  apply(new URLSearchParams(location.search).get("style") || "all", false);

  // Desktop: the bar slides away once the last photo has scrolled past it (CSS limits it to desktop)
  const bar = filterWrap.closest(".filter-bar");
  if (bar) {
    let ticking = false;
    const check = () => {
      ticking = false;
      const cards = $$(".tattoo-card:not(.is-hidden)", galleryGrid);
      const last = cards[cards.length - 1];
      const r = last ? last.getBoundingClientRect() : galleryGrid.getBoundingClientRect();
      const end = last ? r.bottom - r.height * 0.35 : r.top; // most of the last row has gone under the bar
      // measured where the bar sits when stuck, not where it is mid-slide, so it never flickers
      const stuckBottom = (parseFloat(getComputedStyle(bar).top) || 0) + bar.offsetHeight;
      bar.classList.toggle("is-past", end < stuckBottom);
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(check); } }, { passive: true });
    filterWrap.addEventListener("click", () => requestAnimationFrame(check));
    check();
  }
}

/* ---------- Lightbox (prev / next through visible cards) ---------- */
const lb = $("#lightbox");
if (lb) {
  const fig = $(".lb-figure", lb);
  const cap = $(".lb-cap", lb);
  const counter = $(".lb-count", lb);
  let visible = [];
  let pos = 0;

  const photoOf = (card) => {
    const m = card.querySelector("img, .ph").cloneNode(true);
    m.removeAttribute("loading");
    return m;
  };
  const show = () => {
    const card = visible[pos];
    const t = list[Number(card.dataset.i)];
    let media = photoOf(card);
    if (t.video) {
      // Tattoos with a video play it (muted, looping) instead of the photo.
      // If the video file is missing, the photo shows instead.
      const v = document.createElement("video");
      v.src = `videos/work/${t.video}`;
      v.poster = `images/work/${t.file}`;
      v.controls = v.muted = v.loop = v.autoplay = v.playsInline = true;
      v.addEventListener("error", () => { if (v.isConnected) v.replaceWith(photoOf(card)); }, { once: true });
      media = v;
    }
    fig.replaceChild(media, fig.firstElementChild);
    $("strong", cap).textContent = t.title;
    $("span", cap).textContent = `${styles[t.style] || t.style} · ${t.placement}`;
    counter.textContent = `${pos + 1} / ${visible.length}`;
  };
  const step = (d) => { pos = (pos + d + visible.length) % visible.length; show(); };

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".tattoo-card");
    if (!card) return;
    e.preventDefault();
    visible = $$(".tattoo-card", card.parentElement).filter((c) => !c.classList.contains("is-hidden") && !c.dataset.clone);
    pos = visible.findIndex((c) => c.dataset.i === card.dataset.i);
    show();
    lb.showModal();
  });
  $(".lb-close", lb).addEventListener("click", () => lb.close());
  lb.addEventListener("close", () => $$("video", lb).forEach((v) => v.pause()));
  $(".lb-prev", lb).addEventListener("click", () => step(-1));
  $(".lb-next", lb).addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
  // Swipe on phones
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

/* ---------- Other photos on the page ---------- */
watchPlaceholders();

/* ---------- Videos ----------
   Hero: a silent loop fades in over the photo once it's playing. Skipped when the
   visitor prefers less motion or has data saver on; the photo stays as the fallback.
   .vid tiles: play by themselves (see below). A missing file becomes a labelled box saying which file to add. */
const lessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const heroVideo = $(".hero-video");
if (heroVideo) {
  const saveData = navigator.connection && navigator.connection.saveData;
  const pauseBtn = $(".hero-pause");
  if (lessMotion || saveData) {
    heroVideo.remove();
  } else {
    heroVideo.addEventListener("error", () => heroVideo.remove(), { once: true });
    heroVideo.addEventListener("playing", () => {
      heroVideo.classList.add("is-playing");
      if (pauseBtn) pauseBtn.hidden = false;
    }, { once: true });
    heroVideo.src = heroVideo.dataset.src;
    const p = heroVideo.play();
    if (p) p.catch(() => {});
    if (pauseBtn) pauseBtn.addEventListener("click", () => {
      const pause = !heroVideo.paused;
      pause ? heroVideo.pause() : heroVideo.play();
      pauseBtn.classList.toggle("is-paused", pause);
      pauseBtn.setAttribute("aria-label", pause ? "Play background video" : "Pause background video");
    });
  }
}

// .vid tiles play by themselves, silent and looping, while they're on screen,
// and pause when scrolled away (saves data and battery). The speaker button turns
// sound on for that clip and mutes any other. Visitors who prefer less motion,
// or have data saver on, get normal video controls instead and press play themselves.
const vidAuto = !lessMotion && !(navigator.connection && navigator.connection.saveData);
const startVideo = (v) => { const p = v.play(); if (p) p.catch(() => {}); };
const vidSeen = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) startVideo(e.target);
      else e.target.pause();
    }), { threshold: 0.25 })
  : null;
$$(".vid").forEach((box) => {
  const v = $("video", box);
  if (!v) return;
  const sound = $(".vid-sound", box);
  const missing = () => {
    if (box.classList.contains("is-missing")) return;
    box.classList.add("is-missing");
    if (vidSeen) vidSeen.unobserve(v);
    const [file, note] = (box.dataset.ph || "").split(" · ");
    const ph = document.createElement("div");
    ph.className = "ph";
    ph.setAttribute("role", "img");
    ph.setAttribute("aria-label", `Video coming soon: ${v.getAttribute("aria-label") || file}`);
    ph.innerHTML = `<span class="ph-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg></span><b>${esc(file)}</b><span>${esc(note || "")}</span>`;
    v.replaceWith(ph);
  };
  if (v.error) return missing();
  v.addEventListener("error", missing, { once: true });
  v.muted = true;
  if (!vidAuto) {
    v.controls = true;
    box.classList.add("has-controls");
    return;
  }
  if (vidSeen) vidSeen.observe(v);
  else startVideo(v);
  if (sound) sound.addEventListener("click", () => {
    const turnOn = v.muted;
    $$(".vid video").forEach((o) => { if (o !== v) o.muted = true; });
    $$(".vid-sound").forEach((b) => { b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", "Turn sound on"); });
    v.muted = !turnOn;
    if (turnOn) { v.currentTime = 0; startVideo(v); }
    sound.setAttribute("aria-pressed", String(turnOn));
    sound.setAttribute("aria-label", turnOn ? "Turn sound off" : "Turn sound on");
  });
});

/* ---------- Menu ----------
   Phones always use the menu button. On larger screens the links sit in the header
   until the visitor scrolls down; then they fold into the menu button and only the
   logo, theme switch, Book a consult and the menu button stay. */
const toggle = $(".menu-toggle");
const nav = $("#nav");
const siteHeader = $(".site-header");
if (toggle && nav) {
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  };
  $$("a", nav).forEach((a, i) => a.style.setProperty("--i", i)); // menu links arrive in order
  const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
  toggle.addEventListener("click", () => setMenu(!isOpen()));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("click", (e) => { if (isOpen() && !e.target.closest(".site-header")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) { setMenu(false); toggle.focus(); } });

  if (siteHeader) {
    // Two thresholds so the header doesn't flicker when stopping near the top.
    // Folding runs in two steps (see the .is-folding / .is-compact notes in style.css).
    const links = $$("a:not(.nav-book)", nav);
    links.forEach((a, i) => a.style.setProperty("--r", links.length - 1 - i)); // closest to the button first
    const desktop = matchMedia("(min-width: 881px)");
    const FOLD_MS = 380 + (links.length - 1) * 45;
    const ENTER_MS = 120 + 500 + (links.length - 1) * 50;
    let compact = false, ticking = false, first = true, timer;
    const cls = siteHeader.classList;
    const update = () => {
      ticking = false;
      const next = compact ? scrollY > 40 : scrollY > 120;
      if (next === compact) { first = false; return; }
      compact = next;
      clearTimeout(timer);
      cls.remove("is-folding", "nav-enter", "menu-anim");
      const animate = !first && desktop.matches && !lessMotion;
      first = false;
      if (compact) {
        const fold = () => {
          cls.remove("is-folding");
          cls.add("is-compact");
          timer = setTimeout(() => cls.add("menu-anim"), 80);
        };
        if (animate) { cls.add("is-folding"); timer = setTimeout(fold, FOLD_MS); }
        else fold();
      } else {
        if (isOpen()) setMenu(false);
        cls.remove("is-compact");
        if (animate) { cls.add("nav-enter"); timer = setTimeout(() => cls.remove("nav-enter"), ENTER_MS); }
      }
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }
}

/* ---------- Process drawings sketch themselves in when scrolled into view ---------- */
const steps = $(".steps");
if (steps && !lessMotion && "IntersectionObserver" in window) {
  steps.classList.add("draw-ready");
  const seen = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { steps.classList.add("is-drawn"); seen.disconnect(); }
  }, { threshold: .3 });
  seen.observe(steps);
}

/* ---------- Gentle scroll for links to a section on the same page ----------
   The browser's own smooth scroll is quick; this one eases in and out and takes
   longer for longer distances. Touching the wheel, screen or keyboard stops it. */
if (!lessMotion) {
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let glide = 0;
  const stop = () => { cancelAnimationFrame(glide); glide = 0; };
  ["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stop, { passive: true }));
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href*='#']");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || url.search !== location.search || url.hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    stop();
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const from = scrollY;
    const to = Math.min(target.getBoundingClientRect().top + from - offset, document.documentElement.scrollHeight - innerHeight);
    const dist = Math.abs(to - from);
    const dur = Math.min(1400, Math.max(700, dist * .45));
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      scrollTo({ top: from + (to - from) * ease(t), behavior: "instant" });
      glide = t < 1 ? requestAnimationFrame(step) : 0;
    };
    glide = requestAnimationFrame(step);
    // No "#studio" added to the address bar: it stays clean (see cleanAddress below)
  });
}

/* ---------- Booking form → WhatsApp ---------- */
const form = $("#book-form");
if (form) {
  const err = $(".form-error", form);
  const fail = (msg) => { err.textContent = msg; err.hidden = false; };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !d.idea.trim()) {
      fail("Please add your name and a line about your idea.");
      (d.name.trim() ? form.idea : form.name).focus();
      return;
    }
    if (!hasNumber(STUDIO.whatsapp)) return fail("WhatsApp number not set yet (edit STUDIO.whatsapp in js/main.js).");
    err.hidden = true;
    const lines = [
      `Hi BodyCulture! I'm ${d.name.trim()}.`,
      ``,
      `Idea: ${d.idea.trim()}`,
      d.placement.trim() ? `Placement: ${d.placement.trim()}` : null,
      d.size ? `Size: ${d.size}` : null,
      d.when.trim() ? `Timing: ${d.when.trim()}` : null,
      ``,
      `(Sent from the BodyCulture website)`,
    ].filter((l) => l !== null);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  });
}

/* ---------- Footer year ---------- */
$$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

/* ==========================================================
   First-visit popups
   1) A small hint pointing at the theme button
   2) Then the big welcome-offer popup in the middle
   Each is remembered, so returning visitors aren't nagged.
   To see them again while testing, run in the browser console:
     localStorage.removeItem("bc-tip-seen"); localStorage.removeItem("bc-offer-seen")
   ========================================================== */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
};
const bookHref = $("#book") ? "#book" : "./#book";

function showThemeTip(done) {
  const tip = document.createElement("div");
  tip.className = "theme-tip";
  tip.setAttribute("role", "status");
  tip.innerHTML = `
    <span class="tt-arrow" aria-hidden="true"></span>
    <p><strong>Light or dark?</strong> Tap here to switch the look of the site anytime.</p>
    <button type="button" class="tt-ok">Got it</button>`;
  document.body.appendChild(tip);

  const place = () => {
    const r = themeBtn.getBoundingClientRect();
    const right = Math.max(12, innerWidth - r.right - 8);
    tip.style.top = `${r.bottom + 14}px`;
    tip.style.right = `${right}px`;
    tip.style.setProperty("--arrow-right", `${innerWidth - right - (r.left + r.width / 2) - 7}px`);
  };
  place();
  addEventListener("resize", place);
  themeBtn.classList.add("is-hinting");
  requestAnimationFrame(() => tip.classList.add("is-in"));

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    store.set("bc-tip-seen", "1");
    themeBtn.classList.remove("is-hinting");
    tip.classList.remove("is-in");
    removeEventListener("resize", place);
    themeBtn.removeEventListener("click", close);
    document.removeEventListener("keydown", onKey);
    setTimeout(() => tip.remove(), 300);
    setTimeout(done, 700);
  };
  const onKey = (e) => { if (e.key === "Escape") close(); };
  $(".tt-ok", tip).addEventListener("click", close);
  themeBtn.addEventListener("click", close);
  document.addEventListener("keydown", onKey);
  setTimeout(close, 8000); // closes by itself if ignored
}

function showOffer() {
  if (!OFFER.enabled) return;
  const last = Number(store.get("bc-offer-seen"));
  if (last && Date.now() - last < OFFER.showAgainAfterDays * 864e5) return;
  if ($("#lightbox")?.open) return;

  const wa = hasNumber(STUDIO.whatsapp);
  const dlg = document.createElement("dialog");
  dlg.className = "offer";
  dlg.setAttribute("aria-label", `${OFFER.label}: ${OFFER.big} ${OFFER.title}`);
  dlg.innerHTML = `
    <button type="button" class="offer-close" aria-label="Close">×</button>
    <div class="offer-top">
      <span class="offer-label">${esc(OFFER.label)}</span>
      <p class="offer-big">${esc(OFFER.big)}</p>
      <p class="offer-title">${esc(OFFER.title)}</p>
    </div>
    <div class="offer-body">
      <p class="offer-text">${esc(OFFER.text)}</p>
      <a class="btn btn-accent btn-block offer-claim" href="${wa ? waUrl(OFFER.message) : bookHref}"${wa ? ' target="_blank" rel="noopener"' : ""}>${esc(OFFER.button)}</a>
      <button type="button" class="offer-later">Maybe later</button>
      <p class="offer-fine">${esc(OFFER.fine)}</p>
    </div>`;
  document.body.appendChild(dlg);

  const close = () => { dlg.classList.add("is-closing"); setTimeout(() => { dlg.close(); dlg.remove(); }, 200); };
  $(".offer-close", dlg).addEventListener("click", close);
  $(".offer-later", dlg).addEventListener("click", close);
  $(".offer-claim", dlg).addEventListener("click", () => setTimeout(close, 50));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); }); // click outside the card
  dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); }); // Esc key

  dlg.showModal();
  store.set("bc-offer-seen", String(Date.now()));
}

function startWelcome() {
  const canTip = themeBtn && themeBtn.offsetParent !== null && !store.get("bc-tip-seen");
  if (canTip) setTimeout(() => showThemeTip(showOffer), 1200);
  else setTimeout(showOffer, 2500);
}

/* ---------- Clean address bar ----------
   Shows .../bodyculturetattoo/ instead of .../index.html#studio, and .../gallery
   instead of .../gallery.html. Only the address bar changes, the page doesn't move.
   "#section" is removed once the browser has jumped there. Dropping ".html" is only
   done on the live site: GitHub Pages opens /gallery fine on refresh, the local
   preview server would not. ?style= (a chosen gallery filter) is kept. */
function cleanAddress() {
  let path = location.pathname.replace(/\/index\.html$/, "/");
  if (location.hostname.endsWith("github.io")) path = path.replace(/\.html$/, "");
  if (path !== location.pathname || location.hash) history.replaceState(history.state, "", path + location.search);
}
if (location.hash) addEventListener("load", () => setTimeout(cleanAddress, 300), { once: true });
else cleanAddress();
addEventListener("hashchange", cleanAddress);

/* ---------- Hero text intro ----------
   On a first visit the browser is busy for a moment: laying out the whole page,
   then laying it out again when the Poppins font arrives. If the text rose during
   that, it stuttered. So it waits for the font (at most 1.5 s) and two calm frames,
   then rises. The popups are timed from that moment so they don't overlap it. */
(function startIntro() {
  const html = document.documentElement;
  if (!html.classList.contains("intro-wait")) { startWelcome(); return; }
  const font = document.fonts ? document.fonts.load('600 1em "Poppins"').catch(() => {}) : Promise.resolve();
  const cap = new Promise((r) => setTimeout(r, 1500));
  Promise.race([font, cap]).then(() => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      html.classList.remove("intro-wait");
      setTimeout(() => html.classList.add("intro-done"), 1700);
      startWelcome();
    }));
  });
})();
