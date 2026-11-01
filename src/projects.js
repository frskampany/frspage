// Add new projects at the top of this list.
// Home page shows the first 3; if there are more, "Load more" opens /projects.
// If a project has `details` + `slug`, a "View details" button opens /projects/<slug>.
// Screenshot: put the image in public/assets/projects/ and set `screenshot` (hidden automatically if the file is missing).
export const PROJECTS = [
  {
    slug: 'kobe-international',
    name: 'KOBE INTERNATIONAL',
    type: 'Product catalogue website',
    description:
      'A power-tools catalogue and WhatsApp-enquiry website for a hardware store in Mananthavady, Wayanad. Products are managed through a private admin panel, and the site is built to be found on Google.',
    tags: ['Firebase', 'Admin panel', 'SEO'],
    link: 'https://kobeinternational.net/',
    screenshot: '/assets/projects/kobe-home.webp',
    details: {
      client: 'KOBE INTERNATIONAL',
      location: 'Mananthavady, Wayanad, Kerala',
      role: 'Development & SEO',
      overview:
        'KOBE INTERNATIONAL sells power tools from a store in Mananthavady. The website lets customers browse the catalogue by category, open a page for every product and send an enquiry on WhatsApp. Prices are intentionally not shown, so every customer enquires directly with the store.',
      challenge:
        'Products load from the database in the browser, and Google’s crawler could not finish that connection while rendering the page. Google therefore saw an empty catalogue, which meant the products could not be found in search.',
      solution: [
        'Snapshot-first rendering: the page renders instantly from a saved copy of the catalogue, then checks the live database in the background.',
        'If the live catalogue is different, it is cached and the page reloads once (at most once every 30 seconds, so there are no reload loops).',
        'A scheduled GitHub workflow refreshes the snapshot and the sitemap every day at 02:00 IST, and can also be run on demand after products are changed.',
        'Customers always see live data. The snapshot exists for Google and for a fast first paint.',
      ],
      features: [
        'Category-based catalogue with a separate page for every product',
        'WhatsApp enquiry on products, with prices intentionally hidden',
        'Login-protected admin panel to add, edit and hide products and categories',
        'Customer enquiries stored in the database',
        'Product data managed in Firestore with public read and admin-only write rules',
      ],
      seo: [
        'robots.txt, sitemap with last-modified dates, canonical URLs and Open Graph tags',
        'Structured data: HardwareStore on the home page and Product on every product page',
        'Keyword-focused main heading, plus telephone, map and Instagram details in the schema',
        'Google Search Console verified, sitemap submitted and the home page indexed',
      ],
      outcomes: [
        '51 products and 21 categories published, with 52 URLs in the automatically generated sitemap',
        'With the database blocked, the home page still renders 24 product cards with crawlable links',
        'Product pages get their own title, canonical URL and structured data',
      ],
      stack: ['HTML', 'CSS', 'JavaScript', 'Firebase Firestore', 'Firebase Auth', 'GitHub Actions', 'SEO',],
    },
  },
]