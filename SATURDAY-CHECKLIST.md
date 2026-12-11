# BodyCulture: Saturday studio visit

Everything the site still needs is listed here. The site shows a labelled grey box for every
missing photo, and a dashed red highlight on every bit of text that still needs real info.
Search `todo` in `index.html` to find all the text.

---

## 1. Photos and videos: 38 photos + 5 videos

> **Use [PHOTO-SHOT-LIST.xlsx](PHOTO-SHOT-LIST.xlsx) during the shoot.** It has every photo and video as a row you can
> tick off, what each should look like, and a "How to shoot" tab. The summary below is the same list.

| What | How many | Where it shows |
|---|---|---|
| Tattoo photos | **32** (Spiritual 7, Mandala 7, the other three styles 6 each) | Newest 8 on the homepage ("Recent work"), all 32 on the "All work" page |
| Studio & people | **5** | Hero, featured piece, artist, 2 studio shots |
| Share preview | **1** | Shown when the link is sent on WhatsApp/Instagram (a crop of the hero works) |
| Videos | **5** | Hero loop, studio hygiene clip, process time-lapse, client review, tattoo turnarounds |

**Bare minimum to launch:** 20 tattoos (4 per style) + the 5 studio/people shots + the studio hygiene video.
You can add more tattoos any time (see "Adding tattoos" below); there's no upper limit.

Shoot in **natural light** where possible, phone on **highest quality**, lens wiped clean.
Take 3–5 of each; pick the best later. Rename files exactly as below and drop them in.

### Studio & people (5 + 1)
| File name | Folder | What to shoot | Shape |
|---|---|---|---|
| `hero.jpg` | `images/` | **Full-width background of the homepage.** The artist mid-session (gloves, machine, focus), standing in the **right third** of the frame. Keep the **left half plain**, because the headline sits there. Phone sideways, take 10+ versions. | **Landscape 16:9** |
| `featured.jpg` | `images/` | **The signature tattoo** he wants highlighted. Clean background, skin lightly moisturised (not shiny), no wrap. | Portrait 4:5 |
| `artist.jpg` | `images/` | Portrait of the artist at his station. Relaxed, not stiff. | Portrait 4:5 |
| `studio-01.jpg` | `images/studio/` | Wide shot of the room. | Landscape / tall |
| `studio-02.jpg` | `images/studio/` | The tattoo station / chair. | Portrait 4:5 |
| `og-image.jpg` | `images/` | Any strong photo, cropped wide. | Landscape 1200×630 |

### Videos (5 → `videos/`)
Film these the same day. Phone **fixed on a tripod, clamp or shelf** (no handheld shake), **1080p 30 fps** (not 4K),
no zoom, 2–3 takes each, a bit longer than needed. Keep the originals: they get trimmed and compressed before going
on the site (hero loop under 3 MB, others under ~8 MB). Anyone recognisable must agree to be on the website.

| File name | Folder | What to film | Where it shows | Shape |
|---|---|---|---|---|
| `studio-clean.mp4` | `videos/` | **Must-have.** 15–20 s, hands only: sealed needle pack opened, gloves on, chair and machine wrapped. | Studio section, plays by itself (silent loop) | Landscape 16:9 |
| `hero-loop.mp4` | `videos/` | 6–10 s silent loop of the artist working, **same framing as hero.jpg** (artist in the right third, left half plain). Film ~30 s. | Homepage top, plays silently over the photo | Landscape 16:9 |
| `process-timelapse.mp4` | `videos/` | One full session in Time-lapse mode: stencil, outline, shading, finished. Phone fixed the whole time. | "From idea to healed", plays by itself (silent loop) | Landscape 16:9 |
| `review-client.mp4` | `videos/` | 15–30 s of a happy client talking about their tattoo, showing it at the end. Quiet room; sound matters. | Reviews section, plays by itself; speaker button turns sound on | Vertical 9:16 or 4:5 |
| `work-03.mp4` etc. | `videos/work/` | Slow turn around 3–5 healed tattoos, 5–8 s each. Name each after its photo. | Tattoo pop-up viewer | Portrait 4:5 |

To show a tattoo's video in the viewer, add `video: "work-03.mp4"` to that tattoo's line in `js/tattoos.js`.
If there's no client review video, delete the `review-film` block in `index.html` (it's marked with a comment).

### Tattoos (32 → `images/work/work-01.jpg` … `work-32.jpg`)
Get his originals from his phone rather than Instagram screenshots (those are compressed).
Shoot or crop them **portrait (4:5)**; that's the card shape on the site.

| Style | How many | Ideas (from his Instagram highlights) |
|---|---|---|
| Spiritual | 7 | Krishna, Shiva, Om, trishul, Ganesha, Mahadev |
| Mandala & lotus | 7 | Lotus mandala, dotwork, ornamental |
| Animals | 6 | Wolf, elephant, lion |
| Script & memorial | 6 | Names, birth dates, 444, family pieces |
| Fine line | 6 | Small, minimal, delicate work |

For each one, write down **title · style · placement** (e.g. *Krishna · spiritual · forearm*).

### Adding tattoos
All tattoos live in one list: `js/tattoos.js`. Each line looks like:
```js
{ file: "work-01.jpg", title: "Krishna", style: "spiritual", placement: "Forearm" },
```
- **Newest goes at the top.** The first 8 lines automatically become "Recent work" on the homepage.
- To add one: copy a line, change the four values, drop the photo in `images/work/`.
- `style` must be one of: `spiritual`, `mandala`, `animals`, `script`, `fineline`.
  To add a new style (e.g. cover-ups), add it to `STYLES` at the top of the same file;
  the filter buttons update by themselves.

---

## 2. Info to get from the owner

**Must-have before going live**
- [ ] Artist's full name (and any other artists working there)
- [ ] Exact address: shop no., building, sector, area, PIN
- [ ] Phone number for calls
- [ ] WhatsApp number for bookings (set both in `js/main.js` → `STUDIO`)
- [ ] Opening hours, and which day is closed
- [ ] Is the consultation actually free? (The site says so in 3 places)

**For the Featured piece section**
- [ ] Name / title of the piece
- [ ] The story behind it (2–3 sentences)
- [ ] Style, placement, number of sessions and hours

**For the Artist section**
- [ ] Years tattooing, how he started
- [ ] One line in his own words about why he tattoos
- [ ] Favourite styles to do

**Pricing and policies**
- [ ] Starting prices: small / medium / large (or is he OK showing "Quote on request"?)
- [ ] Advance amount, and how long it stays valid
- [ ] Rescheduling / cancellation rule
- [ ] Ink brands used
- [ ] Confirm the hygiene points: single-use needles, sterilised/wrapped setup
- [ ] Does he do cover-ups? Piercing? (Add piercing to the site if yes)
- [ ] **Welcome offer popup**: the site currently says "10% off your first tattoo + free consultation".
      Confirm the exact offer (or a different one) and edit `OFFER` at the top of `js/main.js`.
      To switch the popup off, set `enabled: false` there.

**Reviews**
- [ ] Google rating and review count (open his Google Maps listing)
- [ ] 3 favourite real reviews, with reviewer first names

**Brand**
- [ ] Show him the new Pirata One logo (in the site header, footer and tab icon; files in `images/brand/`). If he already has a logo he prefers, swap those files.
- [ ] His Instagram bio links to `www.bodyculture.in`, but that domain currently doesn't
      load (DNS fails). Ask if he still owns it. It's the natural home for this site.
