/* ==========================================================
   Blog builder
   Turns every post in content/blog/*.md into its own page
   (blog-<name>.html) and writes js/posts.js, which the cards
   on the homepage, blog.html and "Keep reading" are made from.

   Runs by itself on GitHub every time something is published
   (see .github/workflows/deploy.yml), so a post written on the
   /admin page goes live without anyone touching code.
   To run it on this computer:  npm install  then  npm run build

   Header and footer are copied from gallery.html, so change
   them there and every post page follows.
   ========================================================== */
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { marked } = require("marked");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "content", "blog");
const GENERATED = "<!-- Made by tools/build-blog.js from content/blog. Edit the post there (or on the /admin page), not here. -->";

// Version numbers for the stylesheet and scripts, read from index.html so post pages match it
const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const ver = (file) => (indexHtml.match(new RegExp(file.replace(".", "\\.") + "\\?v=(\\d+)")) || [, "1"])[1];

// Same names as STYLES in js/tattoos.js (mandala and script kept for any older post)
const STYLE_LABELS = { spiritual: "Spiritual", fineline: "Fine line & script", realism: "Realism & portraits", animals: "Animals & pets", blackwork: "Blackwork & tribal", illustrative: "Illustrative & surreal", dark: "Dark art & skulls", mandala: "Mandala & lotus", script: "Script & memorial" };

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const isoDate = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d || "").slice(0, 10));
const niceDate = (d) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
// Photos uploaded on /admin may come back as "/images/blog/x.jpg" or a full URL to this site.
// Pages live at the top of the site, so keep them as "images/blog/x.jpg".
const local = (src) => String(src || "").trim()
  .replace(/^https?:\/\/[^/]+\/bodyculturetattoo\//, "")
  .replace(/^\/bodyculturetattoo\//, "")
  .replace(/^\.?\//, "");

// ---------- Read the posts ----------
const posts = fs.existsSync(SRC) ? fs.readdirSync(SRC).filter((f) => f.endsWith(".md")).map((file) => {
  const raw = fs.readFileSync(path.join(SRC, file), "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  const data = m ? yaml.load(m[1]) || {} : {};
  const body = (m ? m[2] : raw) || data.body || "";
  const slug = file.replace(/\.md$/, "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "");
  const words = (body.match(/\S+/g) || []).length;
  return {
    slug, file,
    title: data.title || slug,
    date: isoDate(data.date) || new Date().toISOString().slice(0, 10),
    topic: data.topic || "Blog",
    excerpt: data.excerpt || "",
    cover: local(data.cover) || `images/blog/${slug}.jpg`,
    coverNote: data.cover_note || "cover photo",
    tattoo: data.tattoo || {},
    photos: (data.photos || []).map((p) => local(typeof p === "string" ? p : p && (p.photo || p.src))).filter(Boolean),
    published: data.published !== false,
    mins: Math.max(1, Math.round(words / 200)),
    body,
  };
}).filter((p) => p.published).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title))) : [];

// ---------- Shared page parts ----------
const gallery = fs.readFileSync(path.join(ROOT, "gallery.html"), "utf8");
const cut = (s, a, b) => s.slice(s.indexOf(a), s.indexOf(b) + b.length);
const header = cut(gallery, '<header class="site-header"', "</header>")
  .replace('<a href="gallery.html" aria-current="page">Work</a>', '<a href="gallery.html">Work</a>')
  .replace('<a href="blog.html">Blog</a>', '<a href="blog.html" aria-current="page">Blog</a>');
const footer = cut(gallery, '<footer class="site-footer">', "</footer>");

marked.use({
  gfm: true,
  renderer: {
    // Photos inside the story: local paths, lazy loading, missing files show a labelled box.
    // Tattoo photos from images/work/ become tappable tiles: the half-size copy (images/work/sm/)
    // on the page, full size in the viewer. Put 2–4 of them on one line in the post and they
    // sit side by side as a row (see .prose p:has(> .post-pic) in css/style.css).
    image(href, title, text) {
      const src = local(href);
      const work = src.match(/^images\/work\/([^/]+\.jpg)$/i);
      if (work) {
        const sm = `images/work/sm/${work[1]}`;
        return `<span class="post-pic zoom" data-title="${esc(text)}" data-full="${esc(src)}">` +
          `<img src="${esc(sm)}" srcset="${esc(sm)} 540w, ${esc(src)} 1080w" sizes="(max-width: 760px) 46vw, 340px" alt="${esc(text)}" width="1080" height="1350" loading="lazy" decoding="async" data-ph="${esc(work[1])} · ${esc(text || "photo")}">` +
          `<span class="zoom-badge" aria-hidden="true">↗</span></span>`;
      }
      return `<img src="${esc(src)}" alt="${esc(text)}" loading="lazy" decoding="async" data-ph="${esc(src.split("/").pop())} · ${esc(text || "photo")}">`;
    },
  },
});

const indent = (html, n) => html.trim().split("\n").map((l) => (l ? " ".repeat(n) + l : "")).join("\n");

function postPage(p) {
  const t = p.tattoo || {};
  const details = [
    t.style && ["Style", STYLE_LABELS[t.style] || t.style],
    t.placement && ["Placement", t.placement],
    t.hours && ["Session", t.hours],
  ].filter(Boolean);
  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    headline: p.title, description: p.excerpt, datePublished: p.date, image: p.cover,
    author: { "@type": "Organization", name: "BodyCulture Tattoo Studio" },
    publisher: { "@type": "Organization", name: "BodyCulture Tattoo Studio" },
  };
  return `<!DOCTYPE html>
${GENERATED}
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} | BodyCulture Tattoo Studio</title>
  <meta name="description" content="${esc(p.excerpt)}">
  <meta name="theme-color" content="#e7e3dc">
  <script>
    (function () {
      var t; try { t = localStorage.getItem("bc-theme"); } catch (e) {}
      if (!t) t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      document.documentElement.dataset.theme = t;
      // Soft fade-in only when arriving from another page of this site, never on a refresh
      // or a first visit (then the page simply shows). See "page-enter" in css/style.css.
      try {
        var nav = performance.getEntriesByType("navigation")[0], ref = document.referrer && new URL(document.referrer);
        if (nav && nav.type !== "reload" && ref && ref.origin === location.origin && ref.pathname !== location.pathname)
          document.documentElement.classList.add("page-enter");
      } catch (e) {}
    })();
  </script>
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(p.title)}">
  <meta property="og:description" content="${esc(p.excerpt)}">
  <meta property="og:image" content="${esc(p.cover)}">
  <link rel="icon" type="image/png" sizes="64x64" href="images/brand/bc-icon-64.png">
  <link rel="icon" type="image/png" sizes="192x192" href="images/brand/bc-icon-192.png">
  <link rel="apple-touch-icon" href="images/brand/apple-touch-icon.png">
  <link rel="preload" href="fonts/Poppins-SemiBold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/Poppins-Regular.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/style.css?v=${ver("style.css")}">
  <script type="application/ld+json">
  ${JSON.stringify(ld)}
  </script>
</head>
<body class="post-page">
  <a class="skip" href="#main">Skip to content</a>

  ${header}

  <main id="main">
    <article class="post">
      <header class="post-head">
        <a class="back" href="blog.html">← All posts</a>
        <p class="post-meta"><span class="post-topic">${esc(p.topic)}</span><time datetime="${p.date}">${niceDate(p.date)}</time><span>${p.mins} min read</span></p>
        <h1 class="post-title">${esc(p.title)}</h1>
        ${p.excerpt ? `<p class="lede">${esc(p.excerpt)}</p>` : ""}${details.length ? `
        <dl class="post-details">${details.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      </header>

      <figure class="post-cover">
        <img src="${esc(p.cover)}" alt="" data-ph="${esc(p.cover.replace(/^images\//, ""))} · ${esc(p.coverNote)}" width="1600" height="900">
      </figure>

      <div class="prose" data-zoom-group>
${indent(marked.parse(p.body), 8)}
      </div>${p.photos.length ? `

      <div class="post-photos${p.photos.length === 1 ? " is-single" : ""}">
${p.photos.map((src, i) => `        <a class="post-photo" href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="Photo ${i + 1} of ${esc(p.title)}" loading="lazy" decoding="async" data-ph="${esc(src.split("/").pop())} · photo"></a>`).join("\n")}
      </div>` : ""}
    </article>

    <section class="section post-more" aria-labelledby="more-title">
      <div class="wrap">
        <div class="section-head">
          <h2 class="h2" id="more-title">Keep reading</h2>
          <a class="text-link" href="blog.html">All posts</a>
        </div>
        <div class="post-grid post-grid-more" data-posts data-limit="3" data-skip="${esc(p.slug)}"></div>
      </div>
    </section>

    <section class="cta-band ink">
      <div class="wrap">
        <h2 class="h2">Planning a tattoo?</h2>
        <a class="btn btn-accent" href="./#book">Book a free consultation</a>
      </div>
    </section>
  </main>

  ${footer}

  <!-- Tap a photo in the post to see it big -->
  <dialog class="lightbox" id="lightbox" aria-label="Tattoo photo">
    <span class="lb-count"></span>
    <button class="lb-btn lb-close" type="button" aria-label="Close">×</button>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous">←</button>
    <button class="lb-btn lb-next" type="button" aria-label="Next">→</button>
    <figure class="lb-figure"><img alt=""><figcaption class="lb-cap"><strong></strong><span></span></figcaption></figure>
  </dialog>

  <script src="js/posts.js?v=${ver("posts.js")}" defer></script>
  <script src="js/main.js?v=${ver("main.js")}" defer></script>
  <script src="js/assistant.js?v=${ver("assistant.js")}" defer></script>
</body>
</html>
`;
}

// ---------- Write ----------
// Remove pages made earlier for posts that were deleted or hidden
for (const f of fs.readdirSync(ROOT)) {
  if (/^blog-.+\.html$/.test(f) && fs.readFileSync(path.join(ROOT, f), "utf8").includes(GENERATED)) fs.unlinkSync(path.join(ROOT, f));
}
for (const p of posts) fs.writeFileSync(path.join(ROOT, `blog-${p.slug}.html`), postPage(p));

const list = posts.map(({ slug, title, topic, date, mins, excerpt, cover }) => ({ slug, title, topic, date, mins, excerpt, cover }));
const postsJs = `/* Made by tools/build-blog.js from content/blog. Don't edit: write posts on the /admin page.
   The cards on the homepage (newest 4), blog.html and "Keep reading" are made from this list. */
const POSTS = ${JSON.stringify(list, null, 2)};
`;
fs.writeFileSync(path.join(ROOT, "js", "posts.js"), postsJs);

// New ?v= for js/posts.js whenever the list changes, so visitors' browsers fetch the new one
const hash = require("crypto").createHash("sha1").update(postsJs).digest("hex").slice(0, 8);
for (const f of fs.readdirSync(ROOT).filter((f) => f.endsWith(".html"))) {
  const file = path.join(ROOT, f);
  const html = fs.readFileSync(file, "utf8");
  const next = html.replace(/js\/posts\.js\?v=[\w-]+/g, `js/posts.js?v=${hash}`);
  if (next !== html) fs.writeFileSync(file, next);
}
console.log(`Blog: ${posts.length} post${posts.length === 1 ? "" : "s"} built`);
