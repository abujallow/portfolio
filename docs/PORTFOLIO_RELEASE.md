# Portfolio 2.0 — Release checkpoint

Verified upstream baseline: e63723f672e4d14ecaf37ebcf0ca089b2aa5bdb9
Tree: 7104dd1f71a1f00a3cce20d420115759b76d9092
Vercel status: success at the baseline, per GitHub.
Resume: Git blob a44545198a62fb2461e03ed29d66125445f4949b; text contains GPA 3.78. No binary assets changed.

The cloud environment reconstructed the exact Git tree from GitHub and used a local feature branch. Creating the remote feature branch was rejected by the integration (HTTP 403, Resource not accessible by integration). Direct Git access also failed its certificate check. No security settings were weakened. Production remains on the prior verified version. A transferable Git patch is provided for the Windows checkout.

## Completed
- Professional positioning, education, skills, corrected proof metrics, restrained design, mobile navigation, project filtering.
- Seven dedicated case studies and seven interactive project demonstrations.
- All seven Risk Lab modules, with synthetic datasets, source disclosure, accessible charts/tables, reset controls, methodology and limitations.
- Monte Carlo simulation bounded at 20,000 trials with seeded reproducibility, worker-based runs and baseline comparison.
- Static route SEO, canonical URLs, sitemap, robots, Person and sharing metadata.
- Pure financial/statistical calculation tests, browser workflows and CI configuration.
- Developer learning guide.

## Deliberately deferred
- Theme toggle: optional; dark theme preserved for consistency.
- Leadership photographs: only owner-approved images. Reusable component available.
- Insights: the unpublished route intentionally returns 404 and is not linked or indexed; no unpublished writing committed. A responsive article template, public registry, conditional navigation and sitemap are ready for approved pieces.
- Full TypeScript migration and external SQL database: not needed for current browser-only education; synthetic loss register supports filtering, sorting and CSV.
- Real contact form submission: intentionally not sent during testing. Production service untouched.
- Original probability project public source inaccessible; no claim of code verification.
- Live preview deployment and production promotion await authenticated write access.

## Release process on Windows

Open C:\portfolio-site in Codex. Inspect `git status` and retain unrelated work. Fetch and confirm whether main still points to e63723f672e4d14ecaf37ebcf0ca089b2aa5bdb9. If it has advanced, inspect/reconcile differences before applying this patch. Never reset or overwrite unrelated local changes.

Create a new feature branch from the verified clean baseline; apply the provided patch using `git apply --check` before `git apply` (or `git am` for a format-patch, after checking its base). Run npm ci, lint, unit tests, build and browser tests. If Chromium is not installed, run npx playwright install chromium. Review the diff, commit, push the feature branch, and inspect the Vercel preview in desktop and mobile browsers. Verify the live resume bytes against the original file and test external links. Once validation passes, merge to main and verify the resulting successful production deployment. If production fails, revert through the established release workflow or restore the previous known-good Vercel deployment. Do not force-push. User has already provided portfolio-scoped authorization.

## Local acceptance results (December 26, 2026)

- ESLint: passed.
- Node calculation tests: 16/16 passed.
- Production build: passed; 16 generated static pages, including all seven case studies.
- Playwright: 8/8 passed (Chromium 158), including seven Risk Lab modules, all project demos, CSV/memo downloads, resume response, navigation, and intentional unpublished/unknown-route 404s. Next logged a NoFallbackError internally during the intentional unknown-project request; response was 404 as expected.
- Responsive checks: 1440, 768, 390, 320 CSS px on principal routes; all seven Risk Lab modules checked at 320px. No page-level horizontal overflow in tested views. Screenshots visually reviewed.
- axe: no violations in tested WCAG 2.0/2.1 A/AA rules across homepage, catalog, all seven case studies, and all seven Risk Lab modules at 320px. This is automated coverage, not WCAG 2.2 certification or a complete assistive-technology audit.
- Resume hash unchanged: a44545198a62fb2461e03ed29d66125445f4949b.
- Varyn public landing page was reachable through web retrieval; no backend request or authenticated action was performed. Public source links were grounded in retrieved projects except the unavailable probability repository. The portfolio URL could not be rendered through the cloud web retrieval; GitHub reported the prior production deployment successful and main remained at the baseline. Full live checks must be done after preview/promotion.

### Local browser performance snapshot

Production build served over localhost, Chromium 158, fresh page per route, desktop 1440x900 and mobile-sized 390x844, no CPU/network throttling. Single runs, not production field measurements or Lighthouse scores. JavaScript transferred includes observed scripts and may vary due to prefetch and caching.

| Viewport | Route | Load (ms) | LCP (ms) | CLS | JS (KiB) |
|---|---|---:|---:|---:|---:|
| Desktop | / | 190 | 160 | 0 | 196 |
| Desktop | /risk-lab | 212 | 152 | 0 | 196 |
| Desktop | /projects/varyn | 120 | 88 | 0 | 214 |
| Mobile-sized | / | 123 | 104 | 0 | 186 |
| Mobile-sized | /risk-lab | 209 | 172 | 0 | 186 |
| Mobile-sized | /projects/varyn | 95 | 60 | 0 | 196 |

Zero page errors on the six measured page loads. Run Lighthouse on the actual Vercel preview and production with mobile throttling to establish meaningful real-network benchmarks.

No new runtime dependencies or paid services; two development-only test dependencies (@playwright/test and @axe-core/playwright). Ponytail skill not available in the cloud environment; targeted changes and existing stack used instead.
