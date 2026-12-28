# oioioi.works

The OIOIOI.WORKS website: plain HTML and CSS with no build step, hosted free on GitHub Pages.

## What's where

| Path | Page |
|---|---|
| `index.html` | Home: hero, Projects list, About, footer (new design) |
| `resources/` | Plate files, firmware and parts (files in `assets/files/`) |
| `magnolia/` | Magnolia page in the Instagram promo style: beige, serif headings, and a swipe banner that slides sideways as you scroll (`data-swipe`) |
| `fearless/` | Fearless product page (original design; not on sale, Buy buttons removed) |
| `kohi/` | Kohi **template**, not linked yet |
| `projects/`, `about/` | Forward to the Projects and About sections of the home page |
| `404.html` | Not-found page |
| `assets/css/v2.css` | Styles for the new design: home, Magnolia and the menu |
| `assets/css/site.css` | Styles for the original-design pages (Fearless, shop, Kohi, 404) |
| `assets/js/site.js` | Menu, hover previews, scroll reveals, parallax, progress bar |
| `assets/img/` | Images, in one folder per project |
| `assets/fonts/` | Archivo (stand-in for Pragmatica Extended) and Newsreader (stand-in for the Magnolia promo serif), both SIL Open Font License |

Links between pages are relative (`../magnolia/`), so the site works both at the temporary
`joymooo.github.io/oioioi.works/` address and at `oioioi.works`.

## The new design, in short

- **No navbar.** The OIOIOI. logo sits top left and a **Menu** button top right. The menu is a
  full-screen list: each row is a project banner. Hovering one fades the others back and shows a
  photo that follows the cursor.
- The menu's markup is repeated at the bottom of each new-design page (`<div class="menu" id="menu">`).
  To add a project, add a row there on every page and in the home Projects list. A row with
  `data-preview="name"` shows the preview image with `data-for="name"`.
- **Scroll reveals:** add `data-reveal="fade"`, `"lines"` (headlines, with each line in
  `<span class="ln"><span>…</span></span>`) or `"wipe"` (a frame around a photo) to any element.
  Only things below the first screen animate. Everything shows immediately for anyone set to
  reduce motion.
- A parked 3D model viewer for project pages is described in the project docs
  (`3d-viewer-parked.md`).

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

## Finishing the Kohi template

- Change `--accent` in the `<style>` line at the top of the page to the project's colour.
- Replace the grey placeholder text, fill the image slots, then delete the yellow
  `template-note` line and the `placeholder-text` classes.
- Remove `<meta name="robots" content="noindex">` once the page is ready to show up in search engines.
- To launch it, turn the Kohi row into a link (`<a class="row" href="kohi/" …>`) in the home
  Projects list and in the menu on each new-design page. Better still, rebuild it in the new design
  by copying `magnolia/index.html`.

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
