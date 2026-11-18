# FRS KAMPANY Website Review

**Updated:** 18 November 2026  
**Scope:** Source review and design pass for the React/Vite company website. The local production build succeeds; rendered browser review could not be completed because the preview browser could not connect to the local server.

## Current estimate: 8.8/10

The page now explains the offer more clearly, leads with a real project preview, and uses a more editorial layout for services and values. This is a source-based estimate, not a visual score from the live deployment. One showcased project and the email-app-only contact flow still limit trust and conversion.

| Dimension | Estimate | Evidence / next step |
|---|---:|---|
| Product fit | 9/10 | Hero names the company’s web, mobile, and digital product work. |
| Hierarchy | 9/10 | Hero has one main CTA, a secondary work link, and a real case-study image. |
| Clarity | 9/10 | The offer and the project entry point are explicit. Add more portfolio proof. |
| Typography | 8.5/10 | Compact display scale and readable supporting copy; inspect actual wraps at narrow widths. |
| Layout and spacing | 9/10 | Hero uses a text/visual split and services are grouped as a scan-friendly list. |
| Color and components | 9/10 | Dark surfaces and brand gold remain consistent; no extra gradients or cards were added without a content role. |
| Interaction | 8.5/10 | CTAs, responsive navigation, hover feedback and touch glow exist; contact submission still opens an email app. |
| Responsive design | 8.5/10 | Layout reflows into a single-column mobile hero and service list; browser/device review remains. |
| Accessibility | 8.5/10 | Focus styles, menu keyboard handling, labels, and reduced-motion preferences are present; screen-reader and contrast review remain. |
| Craft | 8.5/10 | Logo intro now runs once per tab session; check image loading, route refresh, and browser console on deployment. |

## Changes in this pass

- Rewrote the hero to explain the business benefit and services, and made “Start a project” the primary action.
- Added the actual KOBE INTERNATIONAL site screenshot as a featured case-study preview in the first viewport.
- Replaced equal service cards with a numbered editorial list and concise descriptions.
- Refined the company section into one short explanation plus three working principles.
- Removed the generic vision block so the page moves from selected work straight to contact.
- Made the logo intro a first-visit-per-tab moment and shortened it; subsequent refreshes open directly to the site.
- Changed pointer-glow positioning to direct element updates, avoiding a React render for every pointer movement.

## Remaining work toward 10/10

1. Add more real projects, screenshots, and verifiable outcomes so the portfolio supports all four advertised capabilities.
2. Replace or supplement the `mailto:` form with a configured submission service and clear success/error states.
3. Confirm whether `frskampany.com` or `frskampany.pages.dev` is the canonical production domain, then redirect the other host consistently.
4. Inspect the deployed site at desktop, tablet, and narrow mobile widths; test navigation, touch feedback, contrast, reduced motion, keyboard use, and project-route refresh.
5. Verify the share-card image with the social platforms you use; provide a PNG/JPEG fallback if their crawlers do not display SVG previews.

## Verification limits

`npm run build` completed successfully and generated metadata pages for the project routes. The local browser preview timed out, so this pass does not claim rendered visual QA, live-site parity, or device verification. The form delivery destination and current Google indexing/case-study claims were not independently checked.
