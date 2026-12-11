# Posting on the BodyCulture blog

Write a post from your phone or laptop. It goes live on the website's Blog page and homepage by itself.

**Posting page:** https://chrollo1754.github.io/bodyculturetattoo/admin/

---

## For the artist: writing a post

1. Open the posting page link above. Save it to your phone's home screen so it's one tap next time.
2. The first time only, tap **Sign In Using Access Token** and paste the key you were given. Your phone remembers it.
3. Tap **Blog posts**, then **New Blog post**.
4. Fill it in:
   - **Title**, for example "A lotus mandala on the forearm".
   - **Topic**: "New work" for a tattoo you just did.
   - **Short intro**: one or two sentences. This shows on the cards.
   - **Cover photo**: the main photo. Wide photos look best.
   - **Tattoo details** (optional): the style, where on the body, and how long it took.
   - **More photos** (optional): healed shots, close-ups, the stencil.
   - **Story**: write it the way you'd tell a client.
5. Tap **Save**. The post is on the website about 2 minutes later.

**Fixing or removing a post:** open it from the list, change it and save. To take it down, switch off **Show on the website**, or delete it.

**Photos:** phone photos are fine. Ask the client before posting a photo that shows their face.

---

## For the site owner: one-time setup

### 1. Let GitHub publish the site
On GitHub, open the repository, then go to **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**. That's it. From then on, every post, and every change to the site, goes live by itself.

### 2. Make the artist's key
The key lets someone change this one website and nothing else in your GitHub account.

1. On GitHub, open **Settings** (your profile picture) → **Developer settings** → **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
2. **Name:** BodyCulture posting page. **Expiration:** the longest offered.
3. **Repository access:** Only select repositories → **bodyculturetattoo**.
4. **Permissions:** Repository permissions → **Contents: Read and write**.
5. Generate it, copy it and send it to the artist privately. He pastes it once on the posting page.

When the key expires, GitHub emails you. Make a new one the same way. To shut off access at any time, delete the key on that same page.

---

## How it works (for whoever looks after the site)

- Each post is a text file in `content/blog/`. Photos go in `images/blog/`.
- On every change, GitHub runs `.github/workflows/deploy.yml`. It runs `tools/build-blog.js`, which turns each post into its own page (`blog-<name>.html`) and updates `js/posts.js` (the cards), then publishes the site.
- To build on your own computer: `npm install`, then `npm run build`.
- The posting page is Sveltia CMS (free, open source). Its form is set up in `admin/config.yml`.
