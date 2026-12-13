/* ==========================================================
   BodyCulture Tattoo Studio, site script (home + gallery)
   ----------------------------------------------------------
   The studio's numbers (calls and WhatsApp use the same number).
   Digits only, with country code, no "+" or spaces.
   ========================================================== */
const STUDIO = {
  whatsapp: "919619442261",
  phone:    "919619442261",
  greeting: "Hi BodyCulture! I found you on your website and I'd like to plan a tattoo.",
};

/* ----------------------------------------------------------
   WELCOME OFFER POPUP: confirm the offer with the owner.
   Set enabled: false to switch the popup off completely.
   ---------------------------------------------------------- */
const OFFER = {
  enabled: true,
  label:    "Welcome offer",
  big:      "15% OFF",                      // confirmed with the owner (Dec 2026)
  title:    "your first tattoo",
  text:     "Plus a free design consultation. Book through the website and mention this offer.",
  fine:     "For first-time clients. Can't be combined with other offers.",
  button:   "Claim on WhatsApp",
  message:  "Hi BodyCulture! I'd like to claim the website offer: 15% off my first tattoo + a free consultation.",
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
      <img src="images/work/sm/${esc(t.file)}" alt="${esc(t.title)} tattoo, ${esc(label)}, ${esc(t.placement)}" loading="lazy" decoding="async" data-ph="${esc(t.file)} · ${esc(label)}">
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

/* ---------- Lightbox (prev / next through visible cards) ----------
   Opens from the tattoo cards and from the studio photos and video (figure.zoom). */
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
    if (m.tagName === "IMG") m.src = card.getAttribute("href"); // the card shows the small copy; the viewer gets full size
    return m;
  };
  // Studio photo or video: shown big with its title. The video plays silent and looping.
  const showStudio = (box) => {
    const v0 = box.querySelector("video");
    let media;
    if (v0) {
      media = document.createElement("video");
      media.src = v0.currentSrc || v0.src;
      media.muted = media.loop = media.autoplay = media.playsInline = true;
      media.setAttribute("aria-label", v0.getAttribute("aria-label") || "");
      if (box.hasAttribute("data-sound")) {
        // The review video has sound: in the viewer it gets normal player buttons
        // (play, sound, full screen) and keeps the sound setting from the tile.
        media.muted = v0.muted;
        media.controls = true;
        $$("[data-sound] video").forEach((o) => { if (o !== v0) o.muted = true; }); // no other review talking behind it
        v0.pause();
        lb.tileVideo = v0;
      }
      if (v0.currentTime) media.currentTime = v0.currentTime; // carry on from where the tile was
      // Captions (a talking review) come along too, shown since there's never sound
      v0.querySelectorAll("track").forEach((t) => {
        const c = t.cloneNode();
        c.default = true;
        media.appendChild(c);
        c.addEventListener("load", () => { c.track.mode = "showing"; });
      });
    } else {
      media = box.querySelector("img").cloneNode(true);
      media.removeAttribute("loading");
      // Blog photos show a small copy on the page; the viewer gets a fresh full-size one
      if (box.dataset.full) { media = new Image(); media.alt = box.dataset.title || ""; media.src = box.dataset.full; }
    }
    fig.replaceChild(media, fig.firstElementChild);
    $("strong", cap).textContent = box.dataset.title || "";
    $("span", cap).textContent = box.dataset.sub || "BodyCulture, CBD Belapur";
    counter.textContent = `${pos + 1} / ${visible.length}`;
    lb.setAttribute("aria-label", box.dataset.title || "Studio");
  };
  const show = () => {
    const card = visible[pos];
    // One picture on its own (the featured piece): no arrows or "1 / 1"
    [counter, $(".lb-prev", lb), $(".lb-next", lb)].forEach((el) => { el.hidden = visible.length < 2; });
    if (card.matches(".zoom, [data-viewer]")) return showStudio(card);
    lb.setAttribute("aria-label", "Tattoo photo");
    const t = list[Number(card.dataset.i)];
    let media = photoOf(card);
    if (t.video) {
      // Tattoos with a video play it (muted, looping) instead of the photo.
      // If the video file is missing, the photo shows instead.
      const v = document.createElement("video");
      v.src = `videos/work/${t.video}`;
      v.poster = `images/work/${t.file}`;
      v.muted = v.loop = v.autoplay = v.playsInline = true; // silent, no player buttons
      v.addEventListener("error", () => { if (v.isConnected) v.replaceWith(photoOf(card)); }, { once: true });
      media = v;
    }
    fig.replaceChild(media, fig.firstElementChild);
    $("strong", cap).textContent = t.title;
    $("span", cap).textContent = `${styles[t.style] || t.style} · ${t.placement}`;
    counter.textContent = `${pos + 1} / ${visible.length}`;
  };
  const step = (d) => { if (visible.length < 2) return; pos = (pos + d + visible.length) % visible.length; show(); };

  // Only studio tiles that have their file (a missing one is a "file to add" box).
  // A video showing its own player buttons (reduced motion, data saver) stays as it is.
  const zoomable = (box) => box.querySelector("img") || (box.querySelector("video") && !box.classList.contains("is-missing") && !box.classList.contains("has-controls"));
  const openZoom = (box) => {
    if (!zoomable(box)) return;
    // Arrows step through the photos around it: the studio row, or every photo in a blog post
    visible = box.hasAttribute("data-viewer") ? [box] // a tile with its own buttons opens on its own
      : $$(".zoom", box.closest("[data-zoom-group]") || box.parentElement).filter(zoomable);
    pos = visible.indexOf(box);
    show();
    lb.showModal();
  };
  $$(".zoom").forEach((box) => {
    box.addEventListener("click", () => openZoom(box));
    box.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openZoom(box); }
    });
  });
  // Tiles with their own buttons (the review video): the enlarge button, or a tap
  // on the video itself, opens the viewer. The sound button is handled further down.
  $$("[data-viewer]").forEach((box) => {
    box.addEventListener("click", (e) => { if (!e.target.closest("[data-sound-toggle]")) openZoom(box); });
  });
  // Mark which studio tiles can open (and make them reachable by keyboard)
  const markZoom = () => $$(".zoom").forEach((box) => {
    const on = !!zoomable(box);
    box.classList.toggle("can-zoom", on);
    if (on) { box.tabIndex = 0; box.setAttribute("role", "button"); box.setAttribute("aria-label", `Enlarge: ${box.dataset.title}`); }
    else { box.removeAttribute("tabindex"); box.removeAttribute("role"); box.removeAttribute("aria-label"); }
  });
  markZoom();
  // A missing photo or video only turns into its "file to add" box once the browser
  // tries to load it (photos load lazily), so check again whenever a tile changes.
  const zoomWatch = new MutationObserver(markZoom);
  $$(".zoom").forEach((box) => zoomWatch.observe(box, { childList: true, attributes: true, attributeFilter: ["class"] }));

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
  lb.addEventListener("close", () => {
    $$("video", lb).forEach((v) => v.pause());
    // The review tile was paused while the viewer played it: carry on from where
    // the viewer stopped, with the sound setting chosen there
    const tile = lb.tileVideo, big = $(".lb-figure video", lb);
    if (tile) {
      if (big) { tile.currentTime = big.currentTime; tile.muted = big.muted; }
      const p = tile.play(); if (p) p.catch(() => {});
      lb.tileVideo = null;
    }
  });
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
// and pause when scrolled away (saves data and battery). Only the client review
// has sound, behind its own sound button (see below); every other video is silent. Visitors who prefer less motion,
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
});

// Sound button on each review video. It starts muted (browsers only autoplay silent
// video); turning sound on starts the review from the beginning so nothing is missed.
$$("[data-sound-toggle]").forEach((btn) => {
  const v = btn.closest(".vid").querySelector("video");
  const text = $(".vid-btn-text", btn);
  const set = (on) => {
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
    if (text) text.textContent = on ? "Sound on" : "Tap for sound";
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!v) return;
    const on = v.muted;
    v.muted = !on;
    if (on) {
      // Only one review talks at a time: the others go quiet (their buttons follow)
      $$("[data-sound] video").forEach((o) => { if (o !== v) o.muted = true; });
      v.currentTime = 0; startVideo(v);
    }
    set(on);
  });
  if (v) v.addEventListener("volumechange", () => set(!v.muted));
});

// Happy clients: the first photos show straight away, "Show all" opens the rest.
// The viewer always steps through every photo, shown or not.
const clients = $(".clients");
const clientsMore = $(".clients-more");
if (clients && clientsMore && $(".is-extra", clients)) {
  clients.classList.add("is-short");
  clientsMore.hidden = false;
  clientsMore.addEventListener("click", () => {
    const open = clients.classList.toggle("is-short") === false;
    clientsMore.setAttribute("aria-expanded", String(open));
    clientsMore.textContent = open ? "Show fewer photos" : `Show all ${$$(".clients-grid figure").length} photos`;
    if (!open) clients.scrollIntoView({ block: "start" });
  });
}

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

/* ==========================================================
   Placement planner (homepage, under the hero)
   Tap a spot on the body: the panel shows how it feels, which
   styles suit it and the starting price.
   ----------------------------------------------------------
   PLACES: what the planner says about each spot. Pain is 1 (easy)
   to 5 (intense). "suits" uses the style keys from js/tattoos.js.
   ========================================================== */
const PLACES = {
  neck:      { label: "Neck", pain: 4, suits: ["fineline", "blackwork", "spiritual"],
               note: "Thin skin over the spine and throat makes the neck one of the sharper spots. Small lettering and fine line pieces sit well behind the ear or at the nape." },
  chest:     { label: "Chest", pain: 3, suits: ["realism", "spiritual", "animals"],
               note: "Comfortable over the muscle, sharper over the sternum and collarbones. A strong canvas for symmetrical and portrait work." },
  ribs:      { label: "Ribs and stomach", pain: 5, suits: ["fineline", "illustrative"],
               note: "Thin skin right over bone that moves with every breath. One of the most intense spots, but fine line and lettering look beautiful here." },
  upperback: { label: "Upper back", pain: 2, suits: ["blackwork", "spiritual", "illustrative"],
               note: "Thick skin and few nerve endings make the upper back one of the most comfortable places for a large piece." },
  lowerback: { label: "Lower back", pain: 3, suits: ["blackwork", "fineline"],
               note: "Easy on the sides, a little sharper close to the spine. Works well for wide, symmetrical designs." },
  upperarm:  { label: "Shoulder and upper arm", pain: 2, suits: ["spiritual", "realism", "animals"],
               note: "The outer arm and shoulder are among the easiest places to get tattooed, while the inner arm is more tender. A classic spot for half sleeves." },
  forearm:   { label: "Forearm", pain: 2, suits: ["realism", "illustrative", "fineline"],
               note: "Easy on the outer forearm, more tender on the inner side and near the wrist. Always on show, which makes it a popular first tattoo." },
  hand:      { label: "Hand and wrist", pain: 4, suits: ["fineline", "blackwork"],
               note: "Lots of bone and nerve endings. Hand tattoos also fade faster because the skin works hard, so plan for a touch-up." },
  thigh:     { label: "Thigh and hip", pain: 2, suits: ["fineline", "animals", "realism"],
               note: "Plenty of cushion and easy to cover. A great spot for larger, detailed pieces." },
  calf:      { label: "Calf and shin", pain: 3, suits: ["realism", "dark", "animals"],
               note: "The calf is easy, the shin bone is sharper. Good for tall designs that follow the shape of the leg." },
  foot:      { label: "Ankle and foot", pain: 4, suits: ["fineline"],
               note: "Thin skin over bone. Shoes rub while it heals, so small designs and a touch-up are normal here." },
};

const planner = $("#planner");
if (planner) {
  const SVGNS = "http://www.w3.org/2000/svg";
  const PAIN_WORDS = ["", "Easy", "Mild", "Moderate", "Sharp", "Intense"];
  // Sizes match the price list rows and the booking form's "Approx. size" options, in the same order
  const priceRows = $$("#pricing .price-list li");
  const sizeOptions = $$("#f-size option").slice(1);
  const SIZES = ["Small", "Medium", "Large", "Cover-up"].map((label, n) => ({ label, row: priceRows[n], option: sizeOptions[n] }));
  const state = { place: "forearm", size: 1 };

  // A rounded limb between two points (x1,y1) → (x2,y2) with radius r
  const capsule = (x1, y1, x2, y2, r) => {
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * r, ny = (dx / len) * r, f = (n) => n.toFixed(2);
    return `M${f(x1 + nx)},${f(y1 + ny)} L${f(x2 + nx)},${f(y2 + ny)} A${r},${r} 0 0 0 ${f(x2 - nx)},${f(y2 - ny)} L${f(x1 - nx)},${f(y1 - ny)} A${r},${r} 0 0 0 ${f(x1 + nx)},${f(y1 + ny)} Z`;
  };
  const LIMBS = [
    ["upperarm", 60, 88, 50, 166, 10], ["upperarm", 140, 88, 150, 166, 10],
    ["forearm", 49, 174, 42, 248, 8.5], ["forearm", 151, 174, 158, 248, 8.5],
    ["hand", 41, 258, 39, 280, 7], ["hand", 159, 258, 161, 280, 7],
    ["thigh", 86, 262, 85, 342, 14], ["thigh", 114, 262, 115, 342, 14],
    ["calf", 85, 354, 85, 428, 10.5], ["calf", 115, 354, 115, 428, 10.5],
    ["foot", 85, 440, 81, 454, 7], ["foot", 115, 440, 119, 454, 7],
  ];
  const SMALL = ["hand", "foot", "neck"];
  const buildFigure = (svg, view) => {
    const shapes = [
      // [spot, outline]
      ["neck", "M91,58 L109,58 L110,76 L90,76 Z"],
      [view === "front" ? "chest" : "upperback", "M64,80 Q100,72 136,80 L134,148 Q100,154 66,148 Z"],
      [view === "front" ? "ribs" : "lowerback", "M67,152 Q100,158 133,152 L130,220 Q100,228 70,220 Z"],
      ["thigh", "M71,224 Q100,232 129,224 L131,248 Q100,258 69,248 Z"],
      ...LIMBS.map(([k, x1, y1, x2, y2, r]) => [k, capsule(x1, y1, x2, y2, r)]),
    ];
    const head = document.createElementNS(SVGNS, "ellipse");
    Object.entries({ cx: 100, cy: 32, rx: 19, ry: 24, class: "body-head" }).forEach(([a, v]) => head.setAttribute(a, v));
    svg.appendChild(head);
    const groups = {};
    shapes.forEach(([key, d]) => {
      if (!groups[key]) {
        const g = (groups[key] = document.createElementNS(SVGNS, "g"));
        g.setAttribute("class", "part");
        g.setAttribute("data-place", key);
        g.setAttribute("tabindex", "0");
        g.setAttribute("role", "button");
        g.setAttribute("aria-label", `${PLACES[key].label} (${view})`);
        g.setAttribute("aria-pressed", "false");
        svg.appendChild(g);
      }
      const p = document.createElementNS(SVGNS, "path");
      p.setAttribute("d", d);
      groups[key].appendChild(p);
      // Hands, feet and neck are small on a phone: an invisible wider edge makes them easier to tap
      if (SMALL.includes(key)) {
        const hit = p.cloneNode();
        hit.setAttribute("class", "hit");
        groups[key].appendChild(hit);
      }
    });
  };
  buildFigure($("#fig-front"), "front");
  buildFigure($("#fig-back"), "back");

  $$(".part", planner).forEach((g) => {
    g.addEventListener("click", () => select(g.dataset.place, true));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(g.dataset.place, false); }
    });
  });


  const sizeChips = $("#size-chips");
  sizeChips.innerHTML = SIZES.map((s, n) => `<button class="chip" type="button" data-size="${n}" aria-pressed="false">${esc(s.label)}</button>`).join("");
  sizeChips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-size]");
    if (!b) return;
    state.size = Number(b.dataset.size);
    showSize();
  });
  const press = (box, attr, val) => $$(".chip", box).forEach((c) => {
    const on = c.dataset[attr] === String(val);
    c.classList.toggle("is-active", on);
    c.setAttribute("aria-pressed", String(on));
  });

  // Price: copied from the price list row, so there is only one place to fill it in
  const showSize = () => {
    press(sizeChips, "size", state.size);
    const s = SIZES[state.size];
    const out = $("#p-price");
    out.innerHTML = s.row ? $(".pl-price", s.row).innerHTML : "";
    const hint = s.row && $(".pl-what p", s.row);
    if (hint) out.insertAdjacentHTML("beforeend", `<span class="place-price-hint">${esc(hint.textContent)}</span>`);
  };

  const panel = $("#place-panel");
  function select(key, fromTap) {
    const P = PLACES[key];
    if (!P) return;
    state.place = key;
    $$(".part", planner).forEach((g) => g.setAttribute("aria-pressed", String(g.dataset.place === key)));
    $("#p-name").textContent = P.label;
    $$("#p-segs span").forEach((s, n) => s.classList.toggle("on", n < P.pain));
    $("#p-pain").textContent = `${PAIN_WORDS[P.pain]}, ${P.pain} out of 5. Everyone feels it differently.`;
    $("#p-note").textContent = P.note;
    $("#p-styles").innerHTML = P.suits.filter((s) => styles[s])
      .map((s) => `<a class="chip" href="gallery.html?style=${esc(s)}">${esc(styles[s])}</a>`).join("");
    $("#plan-btn").textContent = `Plan ${/^[aeiou]/i.test(P.label) ? "an" : "a"} ${P.label.toLowerCase()} tattoo`;
    // Phones: bring the panel up if it's far below the figure that was tapped
    if (fromTap && innerWidth <= 880) {
      const r = panel.getBoundingClientRect();
      if (r.top > innerHeight * 0.6) panel.scrollIntoView({ behavior: lessMotion ? "auto" : "smooth", block: "start" });
    }
  }
  select(state.place, false);
  showSize();

  // "Plan a … tattoo": fill placement and size in the booking form, then go there
  $("#plan-btn").addEventListener("click", () => {
    const f = $("#book-form");
    if (!f) return;
    const filled = [];
    if (f.placement) { f.placement.value = PLACES[state.place].label; filled.push(f.placement); }
    const opt = SIZES[state.size].option;
    if (f.size && opt) { f.size.value = opt.value; filled.push(f.size); }
    $("#book").scrollIntoView({ behavior: lessMotion ? "auto" : "smooth", block: "start" });
    filled.forEach((el) => { el.classList.remove("is-filled"); void el.offsetWidth; el.classList.add("is-filled"); });
    setTimeout(() => f.idea && f.idea.focus({ preventScroll: true }), lessMotion ? 0 : 700);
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
   done on the live site (github.io or the studio's own domain): GitHub Pages opens
   /gallery fine on refresh, the local preview server would not. ?style= (a chosen
   gallery filter) is kept. */
const isLive = !/^(localhost|127\.|192\.168\.|10\.|\[?::1)/.test(location.hostname) && location.protocol === "https:";
function cleanAddress() {
  let path = location.pathname.replace(/\/index\.html$/, "/");
  if (isLive) path = path.replace(/\.html$/, "");
  if (path !== location.pathname || location.hash) history.replaceState(history.state, "", path + location.search);
}
if (location.hash) addEventListener("load", () => setTimeout(cleanAddress, 300), { once: true });
else cleanAddress();
addEventListener("hashchange", cleanAddress);

/* The page shows at once on a refresh or first visit (no intro animation), so the
   theme tip and offer popup are simply timed from here. */
startWelcome();
