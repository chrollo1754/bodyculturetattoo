# Putting the site on its own domain (www.bodyculture.in)

The site is hosted free on GitHub Pages. A domain only changes the address people type;
the hosting stays free and HTTPS (the padlock) is free too.

`bodyculture.in` was **not registered** on 12 Dec 2026, and it's the address already in
Vinod's Instagram bio, so buy that one. Domains get taken, so don't wait long.

## 1. Buy the domain (about 10 minutes)

- Any registrar works: GoDaddy, Hostinger, BigRock or Namecheap. Search `bodyculture.in`.
- Check the **renewal price** (what you pay from year 2), not only the first-year offer.
- Buy **only the domain**. Untick hosting, website builder, business email and SSL:
  GitHub already hosts the site and gives free HTTPS.
- Put it in the **studio owner's name and email**, so the studio owns its address.
- Turn on **auto-renew**. If it lapses, someone else can take it.

## 2. Point the domain at GitHub (in the registrar's DNS settings)

Open the domain → **DNS** / **Manage DNS**. Delete any default "parked" A or CNAME
records for `@` and `www`, then add:

| Type  | Name / Host | Value / Points to        |
|-------|-------------|--------------------------|
| A     | @           | 185.199.108.153          |
| A     | @           | 185.199.109.153          |
| A     | @           | 185.199.110.153          |
| A     | @           | 185.199.111.153          |
| AAAA  | @           | 2606:50c0:8000::153      |
| AAAA  | @           | 2606:50c0:8001::153      |
| AAAA  | @           | 2606:50c0:8002::153      |
| AAAA  | @           | 2606:50c0:8003::153      |
| CNAME | www         | chrollo1754.github.io    |

The CNAME value is just `chrollo1754.github.io`, without `/bodyculturetattoo`.
The AAAA rows are optional; skip them if the registrar won't take them.

## 3. Tell GitHub about it

1. **Verify the domain** (stops anyone else from using it on GitHub):
   your GitHub profile picture → **Settings** → **Pages** → **Add a domain** → type
   `bodyculture.in`. GitHub shows a **TXT** record; add it in the registrar's DNS the
   same way, then press **Verify**.
2. The repository **bodyculturetattoo** → **Settings** → **Pages** → **Custom domain** →
   type `www.bodyculture.in` → **Save**. GitHub checks the DNS (it can take from a few
   minutes to a few hours after step 2).
3. When the check is green, tick **Enforce HTTPS** (the box appears once the certificate
   is ready, sometimes after an hour).

No `CNAME` file is needed in the code: the site is published by a GitHub Actions
workflow, and for those the domain is set in Settings only.

After this:
- `www.bodyculture.in` shows the site, and `bodyculture.in` sends people there.
- The old `chrollo1754.github.io/bodyculturetattoo/` address sends people to the new one.
- Vinod's Instagram link starts working with no change.

## 4. Code changes (ask Claude, or do these by hand)

Once the domain loads the site:
- `admin/config.yml`: set `site_url` and `display_url` to `https://www.bodyculture.in/`.
- `POSTING-GUIDE.md`: the posting page becomes `https://www.bodyculture.in/admin/`.
- Add canonical and share-preview addresses (`og:url`, a full `og:image` link) to the pages,
  so WhatsApp and Google show the new address.

Already done: the tidy address bar (`/gallery` instead of `/gallery.html`) works on any
live address, so it carries over to the new domain by itself.
