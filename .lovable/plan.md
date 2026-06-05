## Home page (`/`) redesign

Scope: `src/routes/index.tsx` only. Pre-launch page and rest of site untouched.

### 1. Hero — light background + author-first

Replace the current dark `[var(--ink)]` hero with a cream/off-white hero (`bg-[var(--cream)]`) so text is easy to read. Crimson accents stay.

New hero layout (left/right on desktop, stacked on mobile):
- **Left:** Eyebrow "Business Builder · CEO · Investor · Author", H1 "Samresh Kumar", italic tagline "Author of *9 Principles — To Live a Life From the Inside Out*", short 2-line intro pulled from the executive profile (e.g. "Passionate business builder, CEO and astute private equity investor. 20+ years across Vietnam, India, SE Asia, UK and USA."), and two CTAs: "Read my story" (→ #author) and "Discover the book" (→ #book).
- **Right:** Author photo (`samresh-headshot-formal.jpg`) in a portrait frame with a subtle crimson glow. Photo is **dynamic**: slow continuous Ken Burns–style zoom in/out using a new `@keyframes ken-burns` utility in `src/styles.css` (scale 1 → 1.08 → 1, 12s ease-in-out infinite). Image wrapped in `overflow-hidden` so only the scale moves.

### 2. New "About the Author" section (replaces current mini-about position; comes BEFORE the book)

Section id `#author`, light cream background, two-column on desktop:
- **Left:** Second author photo (use `bdfc045d-...jpg` swapped, or keep headshot — will pick the most editorial one available).
- **Right:** Professional authority bio composed from the executive profile 1-pager. Structured as:
  - Eyebrow: "The Author"
  - H2: "Samresh Kumar"
  - Lead paragraph (from profile): business builder / CEO / PE investor framing.
  - Track-record stat row (3 stat cards): **>300 transactions** structured, **>USD 2.0 Bn** invested, **>USD 1.5 Bn** capital raised.
  - Second paragraph: current role (Founder & CEO, Mega Energy — JV with August Energy, Vietnam) and prior (Founder/Chairman/CEO SkyX Solar; MD VinaCapital; EVP Masan Group; SUN Group; Accenture).
  - Credentials line: "MBA, IIM Calcutta · B.Tech, IIT Delhi · Independent Director (Vietnam)"
  - Awards line: "Solar CEO of the Year · Master Entrepreneur Award"
  - **LinkedIn link directly under the bio** — icon + "Connect on LinkedIn" → `https://www.linkedin.com/in/samresh` (target=_blank, rel=noopener). This is the requested in-context LinkedIn link, placed next to the profile so readers click here, not on the Contact page.

### 3. Reorder the page

New order:
1. Hero (light, author-forward, dynamic photo)
2. About the Author (#author) — establishes authority FIRST
3. Book Intro (#book) — "Now, his first book…" transition line
4. The Nine Principles grid (unchanged)
5. Book gallery (unchanged)
6. Who is this for (unchanged)
7. CTA banner (unchanged)
8. Remove the old bottom "mini about" section (its content is now the dedicated About section above).

### 4. Technical notes

- Add `ken-burns` keyframes + utility class to `src/styles.css` under `@layer utilities`.
- All new text uses existing design tokens (`--ink`, `--cream`, `--crimson`, font-display, font-condensed) — no hardcoded colors.
- Keep existing SEO/meta as-is.
- Hero retains existing "Get the book" link to `/pre-launch`.
- LinkedIn URL: `https://www.linkedin.com/in/samresh`.

No changes to `/about`, `/contact`, `/blog`, `/pre-launch`, nav, or footer.