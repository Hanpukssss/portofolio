import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vercel from './vercel.json'
import { categories, profile, projects, site, skills } from './src/data.js'
import { pages, notFound } from './src/pages.js'
import { projectCopy } from './src/english.js'

function metadata(html, path) {
  const page = pages.get(path)
  const { title, description, language, alternate } = page || notFound
  const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  const canonical = page ? '<link rel="canonical" href="' + site + path + '" />' : '<meta name="robots" content="noindex" />'
  const enPath = language === 'en' ? path : alternate
  const idPath = language === 'id' ? path : alternate
  const translations = page ? `
    <link rel="alternate" hreflang="en" href="${site}${enPath}" />
    <link rel="alternate" hreflang="id" href="${site}${idPath}" />
    <link rel="alternate" hreflang="x-default" href="${site}${enPath}" />` : ''
  return html.replace('lang="en"', 'lang="' + language + '"').replace('<!-- metadata -->', `
    <title>${escape(title)}</title>
    <meta name="description" content="${escape(description)}" />
    ${canonical}${translations}
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${language === 'en' ? 'en_US' : 'id_ID'}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${site}${page ? path : '/404'}" />
    <meta property="og:image" content="${site}/portfolio-${language}.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`)
}

function validate() {
  const files = [profile.cvUrl, '/reyhan.jpeg', '/portfolio-en.jpg', '/portfolio-id.jpg', '/favicon.svg']
  if (new Set(projects.map(p => p.slug)).size !== projects.length) throw Error('Slug proyek duplikat')
  for (const p of projects) {
    if (!projectCopy[p.slug]?.summary) throw Error('Terjemahan belum tersedia ' + p.slug)
    if (!/^[a-z0-9-]+$/.test(p.slug) || !categories.slice(1).includes(p.category)) throw Error(p.slug)
    files.push(...['.webp', '-small.webp', '-portrait.webp', '-wide.webp', '-mobile.webp'].map(ext => p.cover + ext))
    for (const url of [p.demoUrl, p.repoUrl].filter(Boolean)) {
      if (new URL(url).protocol !== 'https:') throw Error('URL harus HTTPS ' + url)
    }
  }
  for (const group of skills) {
    for (const [, link] of group.links) {
      if (link !== profile.github && !pages.has('/proyek/' + link)) throw Error('Proyek tidak ditemukan ' + link)
    }
  }
  if (new Set(files).size !== files.length) throw Error('Berkas proyek duplikat')
  for (const file of files) if (!existsSync('public' + file)) throw Error('Berkas tidak ditemukan ' + file)
}

const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + Array.from(pages.keys(), path => '<url><loc>' + site + path + '</loc></url>').join('\n') + '\n</urlset>'
const robots = 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n'

// Match the static clean URLs served by Vercel, including a real HTTP 404.
function routes(server, dev) {
  server.middlewares.use(async (req, res, next) => {
    const path = req.url.split('?')[0].replace(/\/$/, '') || '/'
    if (path === '/sitemap.xml' || path === '/robots.txt') {
      res.setHeader('Content-Type', path === '/robots.txt' ? 'text/plain' : 'application/xml')
      return res.end(path === '/robots.txt' ? robots : sitemap)
    }
    if (!pages.has(path) && !/^\/(projects|proyek)\//.test(path) &&
      (!req.headers.accept?.includes('text/html') || /\.[^/]+$/.test(path))) return next()
    try {
      const file = !pages.has(path) ? '/404' : path === '/' ? '/index' : path
      const html = dev
        ? await server.transformIndexHtml('/index.html', metadata(readFileSync('index.html', 'utf8'), path))
        : readFileSync('dist' + file + '.html', 'utf8')
      res.statusCode = pages.has(path) ? 200 : 404
      if (!dev) {
        for (const { key, value } of vercel.headers[0].headers) res.setHeader(key, value)
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8')
      res.end(html)
    } catch (error) { next(error) }
  })
}

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), {
    name: 'portfolio-pages',
    configureServer(server) { routes(server, true) },
    configurePreviewServer(server) { routes(server, false) },
    buildStart() { validate() },
    async writeBundle({ dir }) {
      const template = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const category of ['proyek', 'projects']) mkdirSync(join(dir, category), { recursive: true })
      const renderer = await createServer({
        configFile: false,
        plugins: [react()],
        server: { middlewareMode: true, hmr: false, watch: null },
        ssr: { noExternal: ['lucide-react'] },
        optimizeDeps: { noDiscovery: true },
      })
      try {
        const { render } = await renderer.ssrLoadModule('/src/render.jsx')
        for (const path of [...pages.keys(), '/404']) {
          const html = metadata(template, path).replace('<div id="root"></div>', () => '<div id="root">' + render(path) + '</div>')
          writeFileSync(join(dir, path === '/' ? 'index.html' : path + '.html'), html)
        }
      } finally {
        await renderer.close()
      }
      writeFileSync(join(dir, 'sitemap.xml'), sitemap)
      writeFileSync(join(dir, 'robots.txt'), robots)
    },
  }],
})
