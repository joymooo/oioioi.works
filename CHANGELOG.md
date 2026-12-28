# Changelog

## v0.1 — Off Squarespace, new design

The first version of OIOIOI.WORKS as its own site, replacing the Squarespace site. These notes compare it with the old site, not change by change.

### Hosting
- The site is now plain HTML, CSS and a small script, hosted free on GitHub Pages. No website builder and nothing to pay for hosting.
- The domain oioioi.works is moving from Squarespace to Namecheap. Until it finishes, the site lives at joymooo.github.io/oioioi.works.

### Look and feel
- New design language: big extended type, a stone, beige and green palette, and small animations throughout.
- The top navigation bar is gone. A round menu button in the top right opens a full-screen menu that grows out of the button in its colour.
- The menu lists the projects as their wordmark banners. The one you point at grows slightly.
- No logo in the corner of the pages; the logo sits inside the menu on project pages.
- Text and images fade and slide in as you scroll. Links to sections on the same page jump there with a short eased scroll.
- A thin reading bar along the top shows how far down the page you are, in each page's own colour. The side scrollbar is hidden.
- Laid out for phones, foldables like the iPhone Duo, phones held sideways, and desktops. People who set their device to reduce motion get the site without the animations.

### Homepage
- Opens on "OIOIOI.WORKS" with a short intro, links to Projects and About, and the latest project.
- Projects are listed as wordmark banners, Magnolia first, then Fearless.
- A repeating "OIOIOI" band runs between sections.
- About now sits on the homepage. It reads as a third-year law student based in Los Angeles, CA and Seoul, South Korea, with the business inquiries email and a link to the Discord.
- No footer; the copyright line closes the page.
- Link previews (Messages, Discord, search results) read "Making beautiful things for your desk."

### Magnolia (new page)
- Built in the style of the Instagram promo: beige, with serif headings.
- The underside render drifts with the scroll under the "Magnolia." heading.
- A banner slides sideways as you scroll, like swiping the carousel, and ends on "A layout with all you need, and nothing you don't." with the keyboard centred.
- "Available soon." with a button that opens the OIOIOI Discord.

### Fearless
- Same content as before, with the new menu in the page's green.
- Marked "Sold out in 2026." The Buy buttons are gone.
- Adds the product photos and the bottom render that were missing.

### Resources (brought over)
- The old Resources page in the new style: Sohi and Fearless plate files, firmware and feet, each row marked with its file type, plus the "Looking for something else?" contact line. No footer.
- The plate files now live with the site, so they keep working after Squarespace is cancelled.

### Removed
- The separate Projects and About pages; their old addresses now lead to those sections of the homepage.
- The Fearless shop page.
- Kohi is off the menu and homepage for now; its page and images stay in the repo.
- The footer menu and the footer email.

### Under the hood
- Fonts are hosted with the site, with free stand-ins: Archivo for Pragmatica Extended and Newsreader for the Magnolia serif.
- Images are served as WebP in two sizes, so phones download smaller files.
- Style and script files are stamped with a version, so a new version of the site never mixes with an old one left in a browser's cache.
