# BodyCulture: Saturday studio visit

Everything the site still needs is listed here. The site shows a labelled grey box for every
missing photo, and a dashed red highlight on every bit of text that still needs real info.
Search `todo` in `index.html` to find all the text.

---

## 1. Photos and videos

> **Use [PHOTO-SHOT-LIST.xlsx](PHOTO-SHOT-LIST.xlsx) during the shoot.** It has every photo and video as a row you can
> tick off, what each should look like, and a "How to shoot" tab. The summary below is the same list.

| What | How many | Where it shows |
|---|---|---|
| Tattoo photos | ✅ **47 done** (7 styles) | 8 on the homepage ("Recent work"), all 47 on the "All work" page |
| Studio & people | **5** | Hero, featured piece, artist, 2 studio shots |
| Share preview | **1** | Shown when the link is sent on WhatsApp/Instagram (a crop of the hero works) |
| Videos | **5** | Hero loop, studio hygiene clip, process time-lapse, client review, tattoo turnarounds |

**Bare minimum to launch:** the studio/people shots + the studio hygiene video (the tattoos are in).
You can add more tattoos any time (see "Adding tattoos" below); there's no upper limit.

Shoot in **natural light** where possible, phone on **highest quality**, lens wiped clean.
Take 3–5 of each; pick the best later. Rename files exactly as below and drop them in.

### Studio & people (5 + 1)
| File name | Folder | What to shoot | Shape |
|---|---|---|---|
| `hero.jpg` | `images/` | ✅ Done: close-up of linework being tattooed (a still from the hero loop). Swap in a wider shot of the artist later if you like. | **Landscape 16:9** |
| `featured.jpg` | `images/` | ✅ Done: the lion back piece (18 hours, Goa tattoo convention). | Portrait 4:5 |
| `artist.jpg` | `images/` | ✅ Done: Vinod in the studio beside a client's thigh tattoo. | Portrait 4:5 |
| `studio-01.jpg` | `images/studio/` | Wide shot of the room. | Landscape / tall |
| `studio-02.jpg` | `images/studio/` | ✅ Done: the station under warm light, artist at work. | Landscape / tall |
| `og-image.jpg` | `images/` | Any strong photo, cropped wide. | Landscape 1200×630 |

### Videos (5 → `videos/`)
Film these the same day. Phone **fixed on a tripod, clamp or shelf** (no handheld shake), **1080p 30 fps** (not 4K),
no zoom, 2–3 takes each, a bit longer than needed. Keep the originals: they get trimmed and compressed before going
on the site (hero loop under 3 MB, others under ~8 MB). Anyone recognisable must agree to be on the website.

| File name | Folder | What to film | Where it shows | Shape |
|---|---|---|---|---|
| `studio-clean.mp4` | `videos/` | **Must-have.** 15–20 s, hands only: sealed needle pack opened, gloves on, chair and machine wrapped. | Studio section, plays by itself (silent loop) | Landscape 16:9 |
| `hero-loop.mp4` | `videos/` | ✅ Done: 8 s close-up of linework, no sound, 0.9 MB. | Homepage top, plays silently over the photo | Landscape 16:9 |
| `process-timelapse.mp4` | `videos/` | One full session in Time-lapse mode: stencil, outline, shading, finished. Phone fixed the whole time. | "From idea to healed", plays by itself (silent loop) | Landscape 16:9 |
| `review-client.mp4` | `videos/` | ✅ Done: Yashraj's review (45 s), with sound (Tap for sound) and captions from `review-client.vtt`. | Reviews section, plays by itself with captions | Vertical |
| `review-client-2.mp4` | `videos/` | ✅ Done: second review (42 s, in Hindi) with English subtitles from `review-client-2.vtt`. **Ask his name**; it's captioned "Back for his fourth tattoo" for now. | Reviews section, beside Yashraj's (side by side on phones too) | Vertical |
| `work-03.mp4` etc. | `videos/work/` | Slow turn around 3–5 healed tattoos, 5–8 s each. Name each after its photo. | Tattoo pop-up viewer | Portrait 4:5 |

To show a tattoo's video in the viewer, add `video: "work-03.mp4"` to that tattoo's line in `js/tattoos.js`.
If there's no client review video, delete the `review-film` block in `index.html` (it's marked with a comment).

### Tattoos ✅ 47 on the site
In `images/work/` (full size) and `images/work/sm/` (half size for the cards), listed in `js/tattoos.js`.

| Style | How many |
|---|---|
| Spiritual | 9 |
| Fine line & script | 8 |
| Realism & portraits | 6 |
| Animals & pets | 6 |
| Blackwork & tribal | 6 |
| Illustrative & surreal | 5 |
| Dark art & skulls | 3 |

Titles and placements were written from the photos: have him check them.

### Adding tattoos
All tattoos live in one list: `js/tattoos.js`. Each line looks like:
```js
{ file: "work-01.jpg", title: "Lord Krishna", style: "spiritual", placement: "Forearm" },
```
- **Newest goes at the top.** The first 8 lines automatically become "Recent work" on the homepage.
- To add one: copy a line, change the four values, drop the photo in `images/work/`.
- Each photo needs two copies with the same name: full size (1080 × 1350) in `images/work/`, half size (540 × 675) in `images/work/sm/`.
- `style` must be one of: `spiritual`, `fineline`, `realism`, `animals`, `blackwork`, `illustrative`, `dark`.
  To add a new style (e.g. cover-ups), add it to `STYLES` at the top of the same file;
  the filter buttons update by themselves.

---

## 2. Info to get from the owner

**Must-have before going live**
- [ ] Artist's full name (and any other artists working there)
- [x] Address: BodyCulture Tattoo, 103 A, Hilton Centre, Plot No. 66, Sector 11, CBD Belapur, Navi Mumbai 400614
- [x] Phone: +91 96194 42261
- [x] WhatsApp: same number as calls, +91 96194 42261 (confirmed)
- [x] Hours: 10 am to 9 pm (check: open every day, or is one day closed?)
- [ ] Is the consultation actually free? (The site says so in 3 places)

**For the Featured piece section** (filled in: Lion back piece, blackwork, full back, 18 hours at the Goa tattoo convention)
- [ ] Check the name "Lion back piece" is right

**For the Artist section**
- [x] Name, years tattooing, photo (Vinod Jitiya, 10 years, Navi Mumbai)
- [ ] Check the bio and quote on the site read right to him
- [ ] One line in his own words about why he tattoos
- [ ] Favourite styles to do

**Pricing and policies**
- [x] Prices: small ₹1,000–3,000 · medium ₹5,000–10,000 · large ₹10,000–60,000 (on the site and in the assistant)
- [ ] Advance amount, and how long it stays valid
- [ ] Rescheduling / cancellation rule
- [x] Inks: Quantum and Allegory
- [ ] Confirm the hygiene points: single-use needles, sterilised/wrapped setup
- [ ] Does he do cover-ups? Piercing? (Add piercing to the site if yes)
- [x] **Welcome offer popup**: "15% off your first tattoo + free consultation".
      Confirm the exact offer (or a different one) and edit `OFFER` at the top of `js/main.js`.
      To switch the popup off, set `enabled: false` there.

**Reviews**
- [ ] Google rating and review count (open his Google Maps listing)
- [ ] 3 favourite real reviews, with reviewer first names

**Brand**
- [ ] Show him the new Pirata One logo (in the site header, footer and tab icon; files in `images/brand/`). If he already has a logo he prefers, swap those files.
- [ ] Domain bought: `bodyculturetattoo.in` (Hostinger, see DOMAIN-SETUP.md). Change his Instagram bio from `www.bodyculture.in` (which doesn't
      load) to `www.bodyculturetattoo.in` once it shows the site.
