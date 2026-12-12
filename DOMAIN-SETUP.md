# Putting the site on its own domain (www.bodyculturetattoo.in)

The site is hosted free on GitHub Pages. A domain only changes the address people type;
the hosting stays free and HTTPS (the padlock) is free too.

Bought on 12 Dec 2026 at **Hostinger**: `bodyculturetattoo.in` (registered until Dec 2029).
It uses Hostinger's own DNS (nameservers `*.dns-parking.com`), so every DNS change below is
made in Hostinger. Vinod's Instagram bio still says `www.bodyculture.in`: change it to
`www.bodyculturetattoo.in`. (`bodyculture.in` itself was still unregistered that day.)

## 1. Buy the domain ✅ done (Hostinger)

- Any registrar works: GoDaddy, Hostinger, BigRock or Namecheap. Search `bodyculture.in`.
- Check the **renewal price** (what you pay from year 2), not only the first-year offer.
- Buy **only the domain**. Untick hosting, website builder, business email and SSL:
  GitHub already hosts the site and gives free HTTPS.
- Put it in the **studio owner's name and email**, so the studio owns its address.
- Turn on **auto-renew**. If it lapses, someone else can take it.

## 2. Point the domain at GitHub (Hostinger DNS)

hPanel → **Domains** → `bodyculturetattoo.in` → **Manage** → **DNS / Nameservers** →
**DNS records**. Delete Hostinger's default records for the site: the **A** record for `@`
(the parking page), any **AAAA** for `@`, and the **CNAME** for `www`. Leave anything else
(MX, TXT) alone. Then add these (leave TTL as it is):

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
   `bodyculturetattoo.in`. GitHub shows a **TXT** record; add it in Hostinger's DNS records
   the same way (Type TXT, Name and Value as GitHub shows), then press **Verify**.
2. The repository **bodyculturetattoo** → **Settings** → **Pages** → **Custom domain** →
   type `www.bodyculturetattoo.in` → **Save**. GitHub checks the DNS (it can take from a few
   minutes to a few hours after step 2).
3. When the check is green, tick **Enforce HTTPS** (the box appears once the certificate
   is ready, sometimes after an hour).

No `CNAME` file is needed in the code: the site is published by a GitHub Actions
workflow, and for those the domain is set in Settings only.

After this:
- `www.bodyculturetattoo.in` shows the site, and `bodyculturetattoo.in` sends people there.
- The old `chrollo1754.github.io/bodyculturetattoo/` address sends people to the new one.
- Update Vinod's Instagram bio (and Google Business profile website) to `www.bodyculturetattoo.in`.

## 4. Code changes (ask Claude, or do these by hand)

Once the domain loads the site:
- `admin/config.yml`: set `site_url` and `display_url` to `https://www.bodyculturetattoo.in/`.
- `POSTING-GUIDE.md`: the posting page becomes `https://www.bodyculturetattoo.in/admin/`.
- Add canonical and share-preview addresses (`og:url`, a full `og:image` link) to the pages,
  so WhatsApp and Google show the new address.

Already done: the tidy address bar (`/gallery` instead of `/gallery.html`) works on any
live address, so it carries over to the new domain by itself.
