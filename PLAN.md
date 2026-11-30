# Compact Portfolio Plan

## Temporary Construction Home (2026-11-30)

An explicit user request asks for a funky under-construction page with a cool animation. This is a temporary brand exception on `/` and `/de/` only; the Lab and 404 keep the compact portfolio system.

### Information Architecture

1. **Masthead:** mark/name, Home, Lab, Email, GitHub, EN/DE; no links to removed portfolio anchors.
2. **First viewport:** localized eyebrow, one H1 (“Under construction.” / “Im Aufbau.”), one lede, primary Lab action, email link, 99% rebuild meter, and a decorative construction scene.
3. **Scene:** hazard tape, wobbling sign, swinging wrecking ball, blinking cone, pointer parallax, and pointerdown canvas sparks. One localized `role="img"` label; canvas and ticker are `aria-hidden`.
4. **Status band:** three short localized rows behind the tape; no cards.
5. **Ticker:** decorative, duplicated marquee announcement.

### Tokens and Components

- Add `body.construction-page` tokens for stage, raised stage, hazard yellow, signal pink, electric cyan, and chalk text.
- Keep global tokens for every other route. Extend the existing button/link/menu/footer primitives rather than creating a parallel system.
- Motion roles: tape slide, sign wobble, beacon blink, crane swing, ticker run, pointer parallax, click sparks. Add them last after layout and states are readable.
- Localized JSON owns all construction copy and alt text; no text is baked into JS or CSS except CSS-generated decorative tape.

### States and Responsive Behavior

- Above 900px: copy and scene in two columns. Below 900px: copy first, scene below. At 320px: no horizontal scroll, H1 wraps intentionally, actions stay ≥44px.
- Hover moves the primary button 2px and changes its hard shadow; focus stays visible with a chalk outline on dark surfaces; menu keeps existing open/close/Escape/focus-return behavior.
- Reduced motion removes all autoplay, parallax, and sparks; the static sign, meter, and status list still carry the full message.
- Animated scene is decorative; keyboard users never need it, and screen readers get one scene label plus real headings/links.

### Implementation Sequence

1. Update `DESIGN.md` exception (done) and this plan.
2. Replace home copy in both locale JSON files with `construction` content; update nav labels and social-image alt text.
3. Rename the home renderer to `renderConstruction`, simplify nav to real routes, add construction schema, and update build/check contracts.
4. Add scoped CSS tokens and layout first, then motion.
5. Add progressive-enhancement JS for parallax and canvas sparks.
6. Run syntax/build/check, capture desktop and narrow-mobile rendered evidence if browser tooling is available, then review.

### Verification

- `npm test` must pass with updated SEO expectations for both home routes.
- Verify `/`, `/de/`, `/lab/`, `/de/lab/`, `robots.txt`, and `sitemap.xml` still build; no anchor points to removed sections.
- Inspect at 1440px, 390px, and 320px for overflow, overlap, readable hierarchy, visible focus, and reduced-motion fallback.
- Confirm no inline styles/scripts and no remote resources under the existing CSP.

## Brand Mark Refresh (2026-11-30)

Replace the generic boxed H with a finished, distinctive load-path H.

- **Concept:** no enclosing plate; two chamfered chalk uprights joined by one ascending ice-teal route with a single hazard-yellow square node, all held by an ink keyline. The route makes the mark ownable: Hipo and infrastructure movement in one silhouette.
- **System fit:** same SVG serves masthead, favicon, and manifest. It must survive a 16px favicon and a 40px header on both light Lab and dark construction surfaces.
- **Constraints:** no gradient, shadow, text inside the graphic, extra glyphs, or rounded-square container. Keep the geometry precise and the detail count low.
- **Verification:** rebuild, run repo checks and the design-tell scanner, then capture the header/favicon crop on light and dark routes to confirm contrast and legibility.

## Direction

Turn the existing long-form “operator’s field journal” into an operations brief: bold headline, little copy, no decorative proof machinery. The finished page should communicate the offer and provide credible proof in a short scroll.

## Information Architecture

1. **Masthead:** identity, Work, Building, Lab, Contact, and EN/DE.
2. **Hero:** the role and location as the H1, “Infrastructure should be boring” in the supporting sentence, email action, GitHub path, portrait, and one compact expertise line.
3. **Work:** four numbered rows for platforms, delivery, operations, and private AI infrastructure.
4. **Open source:** one dark Skill Mania band with one verifiable description and repository link.
5. **Method:** one line — understand, simplify, document — instead of three process panels.
6. **Contact:** direct email-led close plus LinkedIn and GitHub.

The Lab (`/lab/`, `/de/lab/`) is a later addition: a single curated long-form page for AI experiments, linked from the masthead, with `Article` structured data and no feed or per-post routes.

The fit strip, proof grid, portrait biography, long method section, Notes preview, blog, posts, feeds, and blog-specific routes are removed.

## Implementation

- Reduce localized JSON to copy used by the remaining home and 404 surfaces.
- Simplify shared templates and navigation; remove blog/post renderers and structured-data variants.
- Simplify the static build to emit `/`, `/de/`, `404.html`, sitemap, robots, manifest, assets, and publishing files only.
- Remove Markdown sources and blog/feed validation from the repository checks.
- Replace the CSS with the flatter operations-brief layout while preserving tokens, focus, menu behavior, localization, and 320px resilience.
- Update documentation to match the smaller architecture and publishing contract.

## Responsive and Interaction States

- Desktop uses a two-column hero; mobile keeps copy before portrait.
- Work rows move from a compact multi-column grid to one reading column without changing DOM order.
- Long German words, email, and repository paths wrap safely.
- Navigation closes on Escape, outside click, link selection, and desktop resize; focus returns to the menu button.
- Hover, focus-visible, current-language, menu-open, and reduced-motion states remain visible.

## Verification

1. Run syntax, build, repository checks, and the design-tell scanner.
2. Capture English and German home routes at 1440px, 390px, and 320px.
3. Inspect full-page hierarchy, portrait crop, horizontal overflow, console errors, failed requests, mobile menu, touch target height, Escape behavior, and focus return.
4. Confirm removed blog/post/feed routes and source files are absent from the build and repository.
5. Perform a final design-review gate against `DESIGN.md`; only close on `PASS`.
