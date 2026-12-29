# Gracjan Staszak | QA portfolio

[Visit the portfolio](https://gracjanst.github.io/website-portfolio/) | [Try Find the bug](https://gracjanst.github.io/website-portfolio/#qa-lab) | [Explore the Playwright tests](https://github.com/GracjanSt/website---playwright-testing)

[![Playwright Tests](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml)

I built this site to show how I approach software quality. You can explore the risks I look for, reproduce three deliberate checkout defects and inspect the tests I run after publishing changes.

## Explore the work

- **Tester's view:** Switch it on to see what I would check on each page, from keyboard navigation to form validation.
- **Find the bug:** Investigate a simulated checkout. Each finding unlocks a sample bug report with reproduction steps, expected and actual results, and severity.
- **[Contact form regression](https://github.com/GracjanSt/website---playwright-testing/blob/main/tests/contact.spec.ts):** See how I simulate a slow response and check that a second submission does not send another request.

## After each deployment

On a push to `main`, the [deployment trigger](./.github/workflows/trigger-playwright.yml) checks the GitHub Pages deployment for that commit. Once it succeeds, the trigger starts the [Playwright workflow](https://github.com/GracjanSt/website---playwright-testing/actions/workflows/playwright.yml) in the separate test repository.

The suite runs 35 scenarios in Chromium, Firefox and WebKit (105 executions). It checks the **live site after publication**, so a failed test flags a regression but does not block or roll back the deployment. The badge above shows the latest test workflow result on `main`, not the deployment status.

To maintain this integration, configure `PLAYWRIGHT_TRIGGER_TOKEN` as an Actions secret in this repository with **Actions: Read and write** access limited to the test repository. To check the connection without publishing, run **Trigger Playwright After Deployment** manually. This skips the deployment check.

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
  score. The hero link opens the challenge without resetting progress. Hints suggest
  checks without awarding points. Each discovery unlocks a sample report with
  reproduction steps, expected and actual results and severity. Reset clears all state.
  The quantity range is 1–9. All inputs stay local: no requests, storage or analytics.
- With JavaScript unavailable, inspection controls and the sandbox stay hidden;
  the portfolio links and native contact-form submission still work.

## Publishing

Subpage filenames are lowercase with hyphens. GitHub Pages serves `404.html`
for missing paths. Its script redirects the five original subpage URLs, keeping
queries and fragments. Other missing paths show links home, to projects and to
the contact form. Keep the base path and redirect paths in sync with deployment.
The home footer's "Untested feature" link intentionally requests the missing
`you-were-warned` path on GitHub Pages. Local previews use `404.html?you-were-warned`
to show the same example report without needing a custom HTTP error handler.

The six main pages use static canonical and Open Graph URLs under
`https://gracjanst.github.io/website-portfolio/`. Update these, the home page
Person data, sitemap and robots file together if the deployment address changes.
Twitter cards use the Open Graph title, description and image as fallbacks.
Submit `sitemap.xml` directly in Search Console. Crawlers only consult
`robots.txt` at the host root, not in the GitHub Pages project directory.
