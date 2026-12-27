# Portfolio 2.0 — Developer learning guide

## Architecture and how to run

Use Node 22+ and npm. From the repository root:

```sh
npm ci
npm run lint
npm test
npm run build
npm run dev
```

For end-to-end tests: `npx playwright install chromium` followed by `npm run build` and `npm run test:e2e`. The CI workflow runs the same checks with Node 22. A local Chromium can be specified with PLAYWRIGHT_CHROMIUM_EXECUTABLE if needed.

This remains a Next.js App Router site. The homepage, original headshot, employer logos, contact form and resume are retained. `src/app/data.js` contains established professional content. The shared SiteNav handles the main routes and responsive navigation. `src/app/lib/case-studies.js` combines existing project metadata with source-documentation-based case studies. `src/app/projects/[slug]/page.js` statically generates the seven study pages. `ProjectDemo.js` supplies the educational browser examples.

The Risk Lab is a statically rendered route whose interactive components run in the visitor's browser. React state stores input choices; changing them recomputes derived metrics. Shared Range, Select, Metric, Panel, LinePlot and BarPlot components keep controls and presentation consistent. Tables expose chart values for keyboard and assistive-technology users.

The analytical code is kept in pure ES modules (rather than imposing a TypeScript migration on the existing JavaScript project). This means the same calculations run in the UI, the Web Worker and Node's standard test runner. The Monte Carlo worker moves expensive sampling off the main thread, and its results are explicitly tied to the assumptions last submitted. All data used in the demos is synthetic or illustrative; only the original, unchanged contact mechanism sends visitor information to a third party.

## Core methods

| Concept | Implementation |
|---|---|
| Heat map | Integer ratings 1–5 multiply into scores 1–25. Categories: 1–5 Low, 6–11 Moderate, 12–19 High, 20–25 Critical. Appetite is a chosen score cap. |
| RCSA | Subtract explicit control assumptions from likelihood/impact, flooring both at one, then rescore. This is ordinal, not a financial-loss probability. |
| KRI | For higher-worse metrics, red >= red threshold, otherwise amber >= amber threshold. Reverse comparisons for lower-worse indicators. In both cases red takes precedence. |
| Compound loss | Draw annual N from Poisson(λ), then N independent lognormal losses with arithmetic mean m and CV c. σ² = ln(1+c²); μ = ln(m) − σ²/2. The theoretical mean is λm. |
| Tail risk | Empirical VaR is the inverse empirical CDF. Expected shortfall is the mean of exactly the worst (1−confidence) sample mass, using fractional boundary weights. |
| Event analytics | Net loss = gross − recovery; the filtered records feed all aggregates and exports. |
| Scenarios | Direct response hours × hourly cost plus unrecovered transactions × assumed loss. Adverse/severe stress duration and recovery independently. |
| Controls | Exception rate = count/sample size. Example thresholds use explicit design ratings and sample exceptions. These are demonstration rules, not formal audit assurance. |
| Credit demo | Reproduces the original credit project’s synthetic logit-generating rule, not trained coefficients. Fixed-rate payment uses standard amortization; the displayed probability is not calibrated to real borrowers. |
| Market demo | Pct returns, sample daily volatility, ten-return rolling volatility, and peak-to-current drawdown. |
| Card simulation | Five unique cards per hand; exact at-least-one-ace probability is 1 − C(48,5)/C(52,5). |

The Three Lines explanation is based on [The IIA’s Three Lines Model](https://www.theiia.org/globalassets/documents/about-us/about-internal-audit/three-lines-model-updated.pdf). All modules are educational and contain explicit limitations.

## Why the changes were made

- Removed repeating typewriter/count-up/scrolling effects on the homepage in favor of readable initial content, lightweight entrance animation, and reduced-motion support.
- Used existing images/assets, Next/Image and static routes to minimize loading and infrastructure impact.
- Chose browser-side synthetic data over paid APIs, databases, or services. The Risk Lab never requires login or a user's private information.
- Preserved the verified resume and contact form, and avoided exposing private Varyn infrastructure.
- A development branch and preview should precede merging. CI checks lint, Node tests, production build and browser tests. Tests cannot prove perfect accessibility, so review manually too.

## Exercises

1. Add a new KRI to `lab-data.mjs` with six fictional observations and a direction. Test amber/red equality and threshold ordering.
2. Change the heat map's category boundaries, update the explanatory text and test all 25 cells.
3. Derive lognormal μ and σ from an arithmetic severity mean and CV. Compare simulated mean against λm across different seeds and trial counts.
4. Add a new scenario in `scenarioExamples` and explain its direct and secondary costs. Write a unit test for zero duration or 100% recovery.
5. Add a new case study only after reviewing source documentation. Ensure its slug, static metadata and sitemap resolve correctly.
6. Add owner-approved leadership photos with meaningful alt text via LeadershipGallery. Keep the component hidden until pictures are approved and supplied.
7. Add an approved insights article to the publishedArticles registry in lib/insights.js; the route, article layout, navigation and sitemap are automatically enabled. Keep unapproved article content outside public source/builds.
8. Add a browser test for an input boundary. Try mobile navigation with keyboard and reduced motion enabled.

## For interviews

Be ready to explain why a fabricated probability is not a trained model, why ordinal risk multiplication is a prioritization heuristic, how Poisson and lognormal parameters are derived, why VaR and expected shortfall answer different questions, and how the first, second and third lines differ. Discuss the limitations and what additional data and governance a real financial institution would need.

## Source boundaries

Case studies use existing public portfolio claims and project READMEs/source. The probability repository returned 404 from the connected GitHub integration, so its original source is not linked until access is verified. The new simulation is independent. Varyn's release evidence comes from the documented operational handover; this portfolio does not modify or invoke its backend. No performance metrics of the underlying original projects were invented.
