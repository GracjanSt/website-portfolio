# website-portfolio
Website about me :)

## Structure and maintenance

- Static HTML: the home page, five portfolio subpages and three standalone project demos.
- The shared visual system, per-page background images, colour accents and responsive
  layouts live in `styling/style.css`. The site uses no CSS or JavaScript frameworks.
- `scripts/navigation.js` enhances static links with a mobile menu below 860 px.
  The menu supports Escape, outside-click dismissal, keyboard focus and viewport
  changes. Without JavaScript, all links remain visible. Active links use `aria-current`.
- Google Fonts supplies Source Sans 3; system fonts are the fallback. Heading
  accents use an upright 400 weight rather than a decorative script.
- Lower project previews use native lazy loading; the first row loads eagerly.
- `images/*-preview.jpg` contains current browser captures of the portfolio home
  page and the three demos, resized to 800 px wide. Refresh these after changing
  the displayed pages; capture with fonts and images loaded, then crop to the
  relevant content and compress. The Python code preview is maintained separately.
- The home page uses `images/avatar.jpg`, an 80-pixel-wide thumbnail. The original
  `images/my photo.jpg` is retained as the source image, not downloaded by pages.
- The contact form posts to Formspree. Keep its `action` configured; failed requests
  show an error and do not clear the message. Duplicate submissions are blocked
  while a request is pending. `scripts/contact.js` handles accessible validation,
  a sending state and a native confirmation dialog. Without JavaScript, HTML
  validation and the standard Formspree POST remain available.
- Layouts are mobile-first friendly, with visible focus outlines, skip links and
  reduced-motion support. The three demos share the visual theme but keep their
  project content; the Mondrian composition retains its colours and grid.
- The visual details use original steel/gold corner markings and restrained
  technical labels, inspired by dark science fiction rather than official 40k
  artwork or logos. The About page puts Warhammer 40,000 lore first and uses
  amethyst accents, corner markings and a subtle violet panel tint to distinguish
  it from the home page's gold.

## Interactive QA features

- `scripts/testers-view.js` adds an optional inspection toggle to the six portfolio
  pages. It displays page-specific test ideas from `data-test-label` and
  `data-test-note`, and outlines the relevant components. It starts off on each
  page and does not store a preference or claim to run an audit.
- `scripts/bug-lab.js` powers the home page's collapsible **Find the bug** challenge.
  Its checkout deliberately has three defects: a fixed total, acceptance of invalid
  email, and a Remove action that increases quantity. These behaviours must stay
  confined to the exercise; never reuse them in the real contact form.
- Six areas have identical report controls: three defective areas and three
  correctly working areas (product details, unit price and quantity controls).
  Reporting a correct area awards no points and uses the same feedback as an
  unreproduced defect, without labelling it as a decoy.
- Reports score only reproduced defects, and repeat reports do not increase the
  score. Hints reveal explanations without awarding points; Reset clears all state.
  The quantity range is 1–9. All inputs stay local: no requests, storage or analytics.
- With JavaScript unavailable, inspection controls and the sandbox stay hidden;
  the portfolio links and native contact-form submission still work.

Open `index.html` in a browser or serve the repository with any static web server.
Internet access is needed for web fonts, the birthday demo image and real
contact submissions. No package installation or build step is required.

When changing layout, check all nine pages at mobile and desktop widths, mobile
navigation (including keyboard, short screens and no-JavaScript behaviour), and
contact validation/success/failure paths.
Use mocked requests for submission tests to avoid sending real messages.
Also check inspection on/off, correct-area reports before and after reproducing
defects, unsuccessful and duplicate bug reports, hint toggling,
all three reproductions, quantity boundaries and Reset without sending real data.
