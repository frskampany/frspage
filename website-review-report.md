# FRS KAMPANY Website Review

**Updated:** 18 November 2026  
**Scope:** Source review and implementation follow-up for this React/Vite company website. This is not a live deployment, performance, or device-lab audit.

## Current rating: 8/10

The site now has a more cohesive dark visual system, tighter section spacing, a branded animated intro, clearer project presentation, and better keyboard support for the mobile menu. Project routes are prepared for build-time metadata. The remaining score gap is mainly due to the contact form still depending on the visitor's email app, limited portfolio depth, and unverified business/SEO claims.

| Area | Rating | Summary |
|---|---:|---|
| Visual design | 8.5/10 | Consistent dark palette with one gold accent, refined project card, and branded intro. |
| Navigation and usability | 8/10 | Clear anchors, visible contact actions, keyboard-aware mobile menu, and a 404 view. |
| Content and trust | 7/10 | Company description is clearer; only one project is shown and more proof would help. |
| Mobile and accessibility | 8/10 | Responsive layout, reduced-motion handling, labeled fields, focus styling, and menu focus management are present. Needs device and assistive-technology review. |
| Technical and SEO readiness | 8/10 | Route metadata generation and a branded share card are implemented. Build output and live crawler previews still need verification. |

## Implemented from the previous review

- Replaced the previous mixed palette with a coordinated dark navy/charcoal system and the logo's gold accent. Reduced oversized section gaps and made the hero height account for the fixed navigation.
- Added a full-screen first-load intro: the brand mark rotates, then the site content appears. Reduced-motion preferences shorten and disable the animation.
- Improved the project list with a real project screenshot, clearer tag chips, and tighter card spacing.
- Added keyboard focus entry and a focus loop for the mobile menu; Escape closes it and returns focus to the menu button.
- Added a branded social preview graphic and absolute social image URL to the site metadata.
- Added a build-time prerender script that creates `/projects/` and project detail HTML with route-specific title, description, canonical, and social metadata.
- Updated the app-specific NextBus privacy page to match the site's dark theme, clarify that it applies to that app only, and link to the current company domain. The company website does not link to this app policy.
- Added staggered scroll reveals, a gentle animated hero ornament and vision glow, refined hover transitions on service cards and project imagery, subtle CTA motion, and a staggered mobile menu reveal. Reduced-motion preferences turn off these effects.
- Added a pointer-following glow on desktop and a tap-position glow/ripple on touch devices. The effect is non-interactive, so it does not block clicks.
- Added a clear email fallback below the contact form and a branded not-found page.
- Updated the company overview to describe the business more directly.

## Remaining recommendations

1. **Contact delivery still depends on the visitor's email app.** The form opens a prefilled email and now explains this with a direct email fallback, but the website does not receive or submit enquiries itself. A real submission flow needs a configured server endpoint or form provider, plus a verified destination and spam protection.
2. **Add more portfolio proof.** The site lists one project while marketing four service areas. Add another relevant project or clearly identify services that are available but not yet represented in the portfolio.
3. **Verify case-study claims.** Check the current sitemap count, Google indexing, database fallback behavior, and other reported outcomes before presenting them as current facts.
4. **Check share cards with actual crawlers.** The new branded graphic is SVG. Some sharing platforms have limited SVG support; if previews fail, provide a PNG/JPEG card at the same absolute URL and confirm title/image previews on the target platforms.
5. **Review the deployed site.** Confirm the build generates the nested project HTML pages, direct project links survive refresh, and keyboard navigation, screen-reader labels, contrast, and mobile layouts work at real viewport sizes.

## Review limitations

No tests or production build were run in this follow-up. The repository's deployment configuration, enquiry handling destination, live search indexing, and current accuracy of project outcome claims were not independently confirmed.
