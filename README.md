# Susatwik Manuri — Portfolio

Premium, responsive portfolio for **Susatwik Manuri**, a full-stack and AI developer completing B.Tech Computer Science and Engineering at SASI Institute of Technology and Engineering in May 2027.

**Canonical domain:** https://susatwikmanuri.vercel.app/

## Technology

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4. Existing portfolio interactions are progressively simplified for accessibility and performance. Project content is centralized in `src/lib/portfolio-projects.ts`.

## Local development

Requires Node.js 22 and npm.

```bash
git clone https://github.com/susatwik/susatwik-portfolio.git
cd susatwik-portfolio
git checkout feat/premium-portfolio-2027
npm ci
npm run dev
```

Open http://localhost:3000. Never paste secrets into the repository. The public site does not need credentials to render. The contact form uses FormSubmit and should be **mocked in tests**; its real delivery must be verified only with explicit consent.

## Verification

```bash
npm run lint
npm run build
npm run start
```

The production build is a required gate; no result should be labeled passing without an actual run. CI runs Chromium-based responsive tests at 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px, and saves screenshots as workflow artifacts. The test workflow installs its test-only browser dependencies on the runner. Actual Safari/Firefox device checks and Chrome DevTools/Lighthouse verification must be reported separately.

## SEO

- Homepage and project archive expose distinct metadata, canonical links, and crawlable server-rendered content.
- `public/robots.txt` and `public/sitemap.xml` use the canonical production hostname.
- The root layout provides Person and WebSite structured data, social sharing metadata and accessibility skip navigation.
- Google Search Console: add the URL-prefix property `https://susatwikmanuri.vercel.app/`, verify using an authorized DNS / HTML / metadata method, submit `/sitemap.xml`, and inspect `/` and `/projects`.
- Bing Webmaster Tools: add the same property, verify ownership (or import an already verified Google property), submit the XML sitemap and review crawl status.
- **Do not claim either search engine has indexed the portfolio until its console confirms.** Canonical URLs on alternate deployments do not automatically redirect them.

## Portfolio content integrity

The project source of truth currently documents **five selected projects**, in priority order: iMentor, RecoveryMate, Stateful AI Interview Platform, Certify and SASI AICTE IDEA Lab CMS. This count is **not** a claim about the total number of repositories or projects ever created. GoldFlow is intentionally omitted from recruiter-facing portfolio content, without changing historical repositories. Do not introduce sample testimonials, unverified certificates, fictional user counts, or unsupported effectiveness percentages.

Where a project has no authorized public demo, repository, or genuine screenshot, its button or image is intentionally omitted rather than linked to `#` or a stock photo.

## Release safeguards

- Keep `main` and the existing production Vercel deployment unchanged until approval.
- Open a draft pull request from `feat/premium-portfolio-2027` and review its diff and CI.
- Verify the Vercel project maps to **this exact repository and branch** before generating a preview deployment.
- Validate the preview on keyboard/mobile/desktop, inspect broken links, and capture Lighthouse and real-user metrics separately.
- Merge/deploy only after explicit approval.

## Known follow-up items

- Confirm live Vercel project-to-repository mapping and functioning external demo links.
- Review the committed PDF résumé for current CGPA, experience and featured-project priority before public deployment.
- Obtain actual iMentor, RecoveryMate, Certify and Lab CMS screenshots where authorized.
- Run independently measured Lighthouse audits and on-device Safari/Firefox checks.
- Verify consent, deliverability, bot protection and privacy notice for the third-party contact form.
