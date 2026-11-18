import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PROJECTS } from '../src/projects.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const template = await readFile(resolve(root, 'dist/index.html'), 'utf8')
const origin = 'https://frskampany.com'
const shareImage = `${origin}/assets/social-card.svg`

function esc(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function pageHtml({ title, description, canonical }) {
  let html = template
  const tags = [
    [/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`],
    [/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(description)}" />`],
    [/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${esc(canonical)}" />`],
    [/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${esc(title)}" />`],
    [/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(description)}" />`],
    [/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${esc(canonical)}" />`],
    [/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${shareImage}" />`],
    [/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${esc(title)}" />`],
    [/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${esc(description)}" />`],
    [/<meta name="twitter:image" content="[^"]*"\s*\/>/, `<meta name="twitter:image" content="${shareImage}" />`],
  ]
  for (const [pattern, replacement] of tags) html = html.replace(pattern, replacement)
  if (!html.includes('property="og:url"')) html = html.replace('</head>', `    <meta property="og:url" content="${esc(canonical)}" />\n  </head>`)
  return html
}

async function writeRoute(route, metadata) {
  const target = resolve(root, 'dist', route, 'index.html')
  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, pageHtml(metadata))
}

const projectListing = `${origin}/projects`
await writeRoute('projects', {
  title: 'Projects | FRS KAMPANY',
  description: 'Selected digital projects by FRS KAMPANY, including websites, apps and practical business tools.',
  canonical: projectListing,
})

for (const project of PROJECTS.filter((item) => item.slug && item.details)) {
  const canonical = `${origin}/projects/${encodeURIComponent(project.slug)}`
  await writeRoute(`projects/${project.slug}`, {
    title: `${project.name} | FRS KAMPANY`,
    description: project.details.overview || project.description,
    canonical,
  })
}

console.log(`Generated metadata pages for ${PROJECTS.filter((item) => item.slug && item.details).length} projects.`)
