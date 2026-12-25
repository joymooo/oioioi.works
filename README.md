# oioioi.works

The OIOIOI.WORKS website: plain HTML and CSS with no build step, hosted free on GitHub Pages.

## What's where

| Path | Page |
|---|---|
| `index.html` | Home |
| `projects/` | Project list (banners) |
| `about/` | About |
| `fearless/` | Fearless product page |
| `shop-fearless/` | Fearless shop page (orders closed) |
| `magnolia/`, `kohi/` | **Templates** with placeholder text and image boxes |
| `404.html` | Not-found page |
| `assets/css/site.css` | All styles. Colours and sizes are at the top in `:root`. |
| `assets/img/` | Images, in one folder per project |
| `assets/fonts/` | Archivo, a free stand-in for Pragmatica Extended (SIL Open Font License) |

Links between pages are relative (`../about/`), so the site works both at the temporary
`joymooo.github.io/oioioi.works/` address and at `oioioi.works`.

## Adding an image

Dashed boxes are empty image slots. Each one looks like this:

```html
<div class="slot" data-label="Signature render (signature-edit.png)"></div>
```

1. Put the image in that project's folder, e.g. `assets/img/fearless/signature-edit.png`.
2. Put an `<img>` inside the slot, with **no spaces or line breaks** around it:

```html
<div class="slot" data-label="Signature render (signature-edit.png)"><img src="../assets/img/fearless/signature-edit.png" alt="Fearless keyboard, signature view"></div>
```

The dashed placeholder disappears once the slot has an image in it. Full-width panel images
fill a 4:3 box (3:4 on phones). Large renders should be exported at about 2400px wide and
compressed (for example with squoosh.app).

## Selling something (Stripe)

1. Create a Payment Link in Stripe for the product.
2. On the project or shop page, replace the Buy button's `href` with that link. The spots are
   marked with HTML comments.

## Finishing a template (Magnolia, Kohi)

- Change `--accent` in the `<style>` line at the top of the page to the project's colour.
- Replace the grey placeholder text, fill the image slots, then delete the yellow
  `template-note` line and the `placeholder-text` classes.
- Remove `<meta name="robots" content="noindex">` once the page is ready to show up in search engines.
- For Kohi, also turn its banner into a link on `projects/index.html` (see the comment there).

## Switching to the real font later

Archivo is used as a free stand-in. To use Pragmatica Extended through Adobe Fonts instead, add
your Adobe kit's `<link>` to each page's `<head>` and change `--font` in `site.css` to
`"pragmatica-extended", sans-serif`. Font sizes may need small tweaks.

## Custom domain (oioioi.works)

Do this once the domain has moved to Namecheap:

1. Add these records in Namecheap's Advanced DNS:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `joymooo.github.io`
   - Your email records (MX + SPF TXT). Keep only the email service you actually use.
2. In this repository, go to Settings → Pages → Custom domain, enter `oioioi.works`, and save.
   GitHub adds a `CNAME` file to the repository.
3. Once the certificate is ready, tick **Enforce HTTPS**.

Don't add the custom domain until the DNS records point to GitHub. Before that, the
temporary address would redirect to the old Squarespace site.
