Update the About page display name to "The Journey" while keeping the `/about` URL.

Changes:
1. **Meta titles** (`src/routes/about.tsx`):
   - `<title>`: "About - Samresh Kumar" → "The Journey - Samresh Kumar"
   - `og:title`: same update

2. **Page eyebrow** (`src/routes/about.tsx`):
   - Hero section eyebrow: "PortFolio" → "The Journey"

3. **Navigation label** (`src/components/SiteNav.tsx`):
   - Link label for `/about`: "About" → "The Journey"

4. **Footer link** (`src/components/SiteFooter.tsx`):
   - Link label for `/about`: "About" → "The Journey"

The route file name and URL (`/about`) remain unchanged. The visible `<h1>` on the page stays "Samresh Kumar".