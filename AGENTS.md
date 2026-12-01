# Project rules

- Geometry section lives under `/geometria/*`: pages in `src/pages/geometria/`, shared SVG diagrams and the quiz in `src/components/geometria/`. Why: keeps it separate from the trigonometry pages, which must stay untouched.
- Quiz questions are data in `src/data/`, scoring rules in `src/lib/quizScore.ts` (tested in `quizScore.test.ts`). Why: content and rules can change without touching the UI.
- Diagrams are inline SVG coloured with semantic tokens (`hsl(var(--primary))` etc.), with `role="img"` and a Portuguese `aria-label`. Why: crisp, themeable, accessible.
- Main nav shows the full bar only from `xl`; below that it is the hamburger menu. Why: 12 items do not fit narrower screens.
- Tests: Vitest 3 (`bunx vitest run`); Vitest 4+ needs Vite 6+, this project is on Vite 5.
- Every new educational page: `<SEO>` with title `[Page Name] | TriMundo`, Article + FAQPage JSON-LD, and an entry in `public/sitemap.xml`.
- GitHub Pages deep links use `public/404.html` to encode the full route into a root-page query and an early `index.html` script to restore it before React starts; keep this root-domain fallback independent of Lovable's built-in SPA routing.
- GitHub Pages deploys via `.github/workflows/deploy.yml` (`npm ci && npm run build`, publishes `dist`). After any dependency change made with bun, also refresh `package-lock.json` (`npm install --package-lock-only --ignore-scripts`) and keep peer ranges npm-resolvable. Why: `npm ci` fails on a stale or conflicting lockfile.
