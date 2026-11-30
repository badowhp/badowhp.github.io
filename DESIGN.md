# Design System: Hipolit Badowski

## 1. Overview

- **Creative north star:** The operations brief — sparse, blunt, and credible. The page should feel like a senior engineer wrote down only what a technical lead needs to know before starting a conversation. The real portrait is the only decorative asset; everything else earns its place through hierarchy or proof.
- **Register:** Brand / portfolio, with a route-level split. The home routes (`/`, `/de/`) are temporarily an expressive construction-site brand surface; the German route is an equal localized version. The Lab (`/lab/`, `/de/lab/`) and 404 keep the restrained portfolio/system register.
- **Audience and primary job:** Engineering leaders, CTOs, and senior developers responsible for live cloud systems. On the construction home, they should immediately see that the site is being rebuilt, know it is still usable, and have one clear path into the Lab and one into contact. The dormant portfolio hero still serves the original job described below.
- **Tone and density:** Confident, concise, practical, and lightly irreverent. The construction exception is louder and playful; everything else prefers short assertions over consulting language. The construction first viewport names the rebuild, shows one joke with motion, and offers two real actions.
- **Provisional assumptions:** The main audience is based in Vienna or works with remote European teams. The desired inquiry concerns cloud platforms, delivery, infrastructure as code, or production operations. English is the default language and German is a complete alternate.
- **Technology:** A dependency-free Node static build renders localized JSON into HTML. CSS and small progressive-enhancement JavaScript are hand-authored. No third-party fonts, client frameworks, analytics, blog engine, feeds, Markdown, or runtime content requests. GitHub Actions builds and deploys the `_site/` artifact to GitHub Pages.
- **Source of truth:** `src/data/site.en.json` and `src/data/site.de.json` for localized copy; `src/templates.mjs` and `scripts/build.mjs` for rendering; `assets/css/main.css` for tokens/components; `assets/js/main.js` for enhancement; `assets/img/ich.jpg` and `assets/logo-hipo.svg` for brand media; `README.md` and `.github/workflows/deploy-pages.yml` for publishing.
- **Reference direction:** editorial engineering portfolios with the restraint of a printed technical brief. Borrow strong type, evidence, and direct contact paths—not terminal styling, fabricated metrics, or a résumé timeline. **Anti-references:** neon hacker aesthetics, fake dashboards, logo/tool walls, generic agency gradients, card grids, padded case studies, and unsupported scale claims.
- **Freshness:** Revised 2026-11-30 for an explicit user request to replace the generic boxed logo with a structural, outside-the-box brand mark; earlier on 2026-11-30 for the funky under-construction homepage and animation; 2026-07-18 for the warmed Lab voice (passion-project tone), trimmed Lab meta descriptions, and an inline `skill-mania` link; 2026-07-17 for the hook-first meta description, the "Building" nav label, the added `SoftwareSourceCode` / `knowsLanguage` structured data, and the new bilingual Lab surface; 2026-07-16 for the cleaned portrait asset (`ich.jpg`) and hero eyebrow wrap rule; 2026-07-13 for the compact portfolio direction.
- **Brand mark (2026-11-30):** `assets/logo-hipo.svg` is a **load-path H**, not a letter in a box: two chamfered uprights joined by an ascending route and one square node. The route is the single expressive detail; it reads as an H for Hipo and as a path through infrastructure, which is the honest metaphor for the work. The user asked to replace the previous generic rounded-square monogram and then asked for a finished-agency level of distinctiveness; the reason is identity quality, not decoration. The mark stays transparent so it works on the light Lab header, the dark construction header, and the favicon/manifest without a plate or backdrop.
- **Temporary exception, `/` and `/de/` only:** The user asked for a funky under-construction page, so the home routes deliberately leave the operations-brief register. They become an expressive construction-site brand surface with hazard tape, a wobbling sign, a swinging wrecking ball, a blinking cone, a 99% rebuild meter, and pointer-reactive sparks. The Lab and 404 keep the restrained system. Reason: the user-facing request is for a temporary, playful "being rebuilt" signal, not a permanent portfolio redesign. Restore the portfolio home by reverting this exception.

## 2. Colors

- **Page surface:** frost `#edf3f5` / `--paper`; **primary surface:** `#f8fbfc` / `--surface`; **quiet structure:** steel mist `#dfe9ed` / `--surface-cool`.
- **Primary text / inverse field:** midnight `#071521` / `--ink`; **body text:** `#263e4d` / `--text`; **muted text:** `#5f7480` / `--text-soft`.
- **Primary action and link:** deep teal `#105e68` / `--teal-dark`; **hover:** `#0b4c55`; **signal:** ice teal `#7ad7cf` / `--signal`. Focus is a visible 3px deep-teal outline on light surfaces and ice-teal on dark surfaces.
- **Borders:** `#cad8de` / `--line` and `#8ea6b1` / `--line-strong`. Use rules for structure; do not use shadow as a substitute for hierarchy.
- **Construction palette (exception, scoped to `body.construction-page`):** midnight stage `#070a13` / `--construct-ink`, raised stage `#101522` / `--construct-paper`, hazard yellow `#ffe14d` / `--construct-yellow`, signal pink `#ff4d9d` / `--construct-pink`, electric cyan `#36f1df` / `--construct-cyan`, chalk text `#f7f4e8` / `--construct-chalk`. The contrast is intentional: caution-tape yellow carries action and tape, pink and cyan carry depth and interaction, and chalk text stays readable on the dark stage.
- **Brand mark colors:** ink `#071521` keyline, chalk `#f7f4e8` uprights, ice teal `#7ad7cf` route, and one hazard-yellow `#ffe14d` square node. The keyline keeps the chalk uprights legible on light surfaces; the chalk, teal, and yellow carry the mark on dark surfaces. No gradient, shadow, or enclosing plate.

## 3. Typography

- **Body and headings:** local system sans (`--font-sans`), 16px base, body line-height 1.55. No remote fonts.
- **Hero:** heavy, tight, and sentence case. Desktop H1 is 5.5–6.6rem with a 0.88–0.94 line-height; narrow mobile is 3.25rem. The role-and-location H1 stays below six words. Headings use short lines and no ornamental emphasis.
- **Technical labels:** local monospace (`--font-mono`), uppercase, 0.7–0.76rem, used only for section labels, numbers, and compact metadata.
- **Content limits:** body copy stays below 60ch; the hero heading stays below 32 characters and six words; hero lede stays below 52ch. Controls are at least 44px high. German expansion, email addresses, and repository paths wrap safely.
- **Construction typography (exception):** the same system sans is used at `clamp(3.5rem, 8.5vw, 8rem)`, weight 780, line-height 0.86, tight tracking, and a 9ch line limit for the H1; body copy stays under 46ch. Monospace is reserved for the eyebrow, sign text, meter, ticker, and status numbers. The single expressive move is display scale plus offset hard-shadow color; body copy remains disciplined.

## 4. Elevation

- **Layout:** one 1180px max-width container with fluid 20–48px gutters. Use generous section space and few components instead of many small gaps.
- **Depth:** flat surfaces divided by 1px rules. The portrait has a narrow border and small radius. The open-source band and closing contact area are the only inverse surfaces. No cards, nested panels, or decorative shadows.
- **Radius:** 4px for controls and portrait. Avoid pills.
- **Motion:** 160ms color, opacity, and small arrow movement only. No scroll reveals, background animation, or hover lift. `prefers-reduced-motion` removes smooth scrolling and transitions.
- **Construction elevation (exception):** hard offset shadows only — 5px pink under the primary button, 12px pink under the sign, and a soft radial cyan glow behind the scene. No soft card shadows or blurred UI panels. Radius stays 4–6px.
- **Construction motion tokens (exception):** hazard tape slides at 1.4s linear; the sign wobbles at 4.2s with `cubic-bezier(.45,.05,.55,.95)`; the beacon blinks at 1.1s steps; the wrecking ball swings at 3.6s; the ticker runs at 18s linear; pointer parallax settles in 180ms with `cubic-bezier(.2,.9,.2,1)`; canvas sparks respond to pointerdown. Every moving element has a role: tape marks the boundary, sign and crane carry the joke, beacon signals activity, ticker carries status, parallax and sparks reward interaction. The page reads and works with all motion removed; reduced motion removes autoplay, parallax, and sparks.
- **Media:** show `assets/img/ich.jpg` (cropped clean of source letterbox bars, optimized JPEG) without filters, coordinate overlays, or résumé caption cards. Keep the face visible at every breakpoint and reserve dimensions to prevent layout shift.

## 5. Components

- **Navigation (all current routes):** compact masthead with mark/name, four destinations — Home, Lab, Email, GitHub — and the EN/DE switch; no anchor points to removed portfolio sections. Mobile uses a labelled button with `aria-expanded` and `aria-controls`; Escape, outside click, link selection, and desktop resize close it; focus returns to the trigger. Targets are at least 44px.
- **Portfolio components (inactive during the construction exception, retained for restore):** the old hero eyebrow, “DevOps Engineer in Vienna.” / “DevOps Engineer in Wien.” H1, “Infrastructure should be boring.” lede, email action, GitHub link, portrait, four flat Work rows, one dark Skill Mania band, one method line, and one direct contact close. Do not render them until the exception is reverted.
- **Language control:** route-preserving links show `EN` and `DE`, native names in accessible text, `hreflang`, and a current state. Product and personal names are not translated.
- **Lab:** a single curated long-form page at `/lab/` (and `/de/lab/`), reached from the masthead. One page H1, dated entries as `article` blocks with `h2` titles, monospace date, tag chips, and `h3` subheads inside a ≤64ch reading column on the light surface. Each entry carries `Article` structured data authored by the site Person. No feed, RSS, per-entry routes, comments, or pagination. Entries stay first-hand and specific; claims about the book, game, or 3D work must be true and unembellished.
- **Removed surfaces:** no feed/RSS, per-post routes, Markdown content, adjacent-post controls, home post-preview, or blog engine. The Lab is a single hand-authored page, not a reintroduced blog; old public post URLs may still return the branded 404.
- **System states:** visible hover, focus, open-menu, current-language, and reduced-motion states are required. Loading, empty, validation, selected, error, and permission states do not apply to the static portfolio.
- **Responsive behavior:** hero is two-column above 900px and one column below it. At mobile widths, copy appears before the portrait, actions remain easy to tap, work rows collapse to one column, and contact links become full-width rows. Prevent horizontal scroll at 320px.
- **Construction home (exception):** one H1, one lede, one primary Lab action, one email link, a 99% meter, and a decorative scene. The scene is one `role="img"` with localized alt text; its CSS parts and the spark canvas are `aria-hidden`. The ticker is decorative and `aria-hidden`. The status band is a three-row list, not a card grid. All construction routes use the same compact nav: Home, Lab, Email, GitHub, and the EN/DE switch; no anchor points to removed home sections.
- **Construction states (exception):** hover moves the primary button by 2px and swaps its shadow color; focus keeps the global 3px outline, recolored to chalk on the dark stage; mobile menu uses the existing button, Escape, outside-click, link-close, and focus-return behavior; reduced motion is a static, readable construction sign.
- **Brand mark usage:** the same load-path H SVG is the 40px masthead mark, favicon, and manifest icon. It has no background, no text inside the graphic, and no motion; the adjacent wordmark supplies the name. Keep the geometry legible at 16px by preserving the thick keyline, the broad route, and the single square node.

## 6. Do's And Don'ts

- Do use semantic tokens, the real portrait/logo, short concrete copy, one visible H1, useful alt text, and visible focus.
- Do make the first viewport say what the site stands for before it lists technologies.
- Do keep tooling subordinate to outcomes and claims verifiable from the public repository or professional scope.
- Do preserve canonical metadata, localized alternates, semantic landmarks, resilient wrapping, and reduced-motion behavior.
- Do not use gradients, gradient text, icon tiles, fake screenshots, terminal chrome, emoji UI, pills, card grids, side-accent panels, or generic “transform your business” language.
- Do not repeat reliability, ownership, rollback, or operational-context claims in multiple sections.
- Do not reintroduce a blog, content feed, form, résumé timeline, testimonial, tool wall, or framework without a user-facing need.
- Any exception must state the user-facing reason in this document.
- Do keep construction colors, shadows, and motion scoped to `body.construction-page`; the Lab and 404 stay in the operations-brief register.
- Do keep the construction scene decorative and labeled once, with a real H1 and real links outside it; do not let canvas or ticker text become the only source of information.
- Do not use inline styles or executable inline scripts for the animation; keep all motion in `main.css` and `main.js` so the CSP stays strict.
- Do not let animation hide content, trap focus, or run under `prefers-reduced-motion`; the static sign, meter, and status list must carry the message alone.
- Do not put the load-path H back into a rounded square, badge, gradient, or shadow; the no-box silhouette is the point.
- Do not add extra letters, tags, or decorative pixels to the mark; the two chamfered uprights, one ascending route, and one square node are the complete identity.
