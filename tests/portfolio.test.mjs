import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { projects, site } from '../src/data.js'
import { pages } from '../src/pages.js'

const html = path => readFileSync('dist' + (path === '/' ? '/index' : path) + '.html', 'utf8')
const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const live = {
  'kantin-online': 'https://kantin-online-clay.cgk.apps.skalo.cloud/',
  'website-desa': 'https://websitedesa.cgk.apps.skalo.cloud/',
  'starsaa-studio': 'https://starsaa-studio-six.vercel.app/',
  'toko-kue': 'https://toko-kue-eta.vercel.app/',
}

test('Both language versions have static HTML, metadata and matching alternate URLs', () => {
  assert.equal(pages.size, 30)
  assert.equal(pages.get('/').language, 'en')
  assert.equal(pages.get('/id').language, 'id')
  for (const [path, page] of pages) {
    const content = html(path)
    assert.equal((content.match(/<h1>/g) || []).length, 1, path)
    assert.ok(content.includes('<html lang="' + page.language + '">'), path)
    assert.ok(content.includes('rel="canonical" href="' + site + path + '"'))
    assert.ok(content.includes('href="' + page.alternate + '"'))
    assert.ok(content.includes('property="og:image" content="' + site + '/portfolio-' + page.language + '.jpg"'))
    assert.ok(sitemap.includes('<loc>' + site + path + '</loc>'))
    assert.equal(pages.get(page.alternate).alternate, path)
    assert.notEqual(pages.get(page.alternate).language, page.language)
    for (const href of content.matchAll(/href="(\/[^"#?]*)"/g)) {
      if (pages.has(href[1]) && href[1] !== page.alternate) {
        assert.equal(pages.get(href[1]).language, page.language, path + ' → ' + href[1])
      }
    }
  }
})

for (const lang of ['en', 'id']) {
  const { urls, catalog } = pages.get(lang === 'en' ? '/' : '/id')
  const home = html(urls.home)
  const gallery = html(urls.projects)

  test(lang + ' – biography comes before the live projects', () => {
    assert.ok(home.includes('src="/reyhan.jpeg"'))
    const intro = home.match(/<p class="summary">([^<]+)<\/p>/)?.[1]
    assert.ok(intro)
    assert.doesNotMatch(intro, /laravel|flutter/i)
    assert.ok(home.includes('Reyhan Yoga Pratama'))
    assert.ok(home.includes('Diskominfo Kota Batu'))
    assert.ok(home.indexOf('Diskominfo Kota Batu') < home.indexOf('id="proyek"'))
    assert.ok(home.includes('href="' + urls.projects + '"'))
    assert.ok(html(urls.experience).includes('Diskominfo Kota Batu'))
    assert.ok(html(urls.about).includes('HMIF'))
    assert.equal((home.match(/class="card"/g) || []).length, 4)
  })

  test(lang + ' – gallery, all detail pages and direct links', () => {
    assert.equal((gallery.match(/class="card"/g) || []).length, 9)
    for (const project of catalog) {
      const detail = html(project.url)
      assert.ok(gallery.includes('href="' + project.url + '"'))
      assert.ok(detail.includes('<h1>' + project.title + '</h1>'))
      assert.ok(detail.includes(project.contribution))
      assert.ok(detail.includes('href="/cv-reyhan.pdf"'))
      assert.equal(detail.includes('class="button demo"'), Boolean(live[project.slug]))
      if (project.repoUrl) assert.ok(detail.includes(project.repoUrl))
      if (live[project.slug]) {
        for (const page of [home, gallery, detail]) {
          assert.ok(page.includes('href="' + live[project.slug] + '" class="button demo" target="_blank" rel="noopener noreferrer"'))
        }
      }
    }
  })
}

test('Categories, featured order, CV and 404', () => {
  assert.deepEqual(projects.slice(0, 3).map(p => p.slug), ['mvbt-umm', 'portal-wisata', 'manajemen-stok'])
  for (const [name, count] of Object.entries({ Web: 6, Mobile: 1, IoT: 1, Keamanan: 1 })) {
    assert.equal(projects.filter(p => p.category === name).length, count)
  }
  assert.equal(readFileSync('dist/cv-reyhan.pdf').subarray(0, 5).toString(), '%PDF-')
  assert.ok(html('/404').includes('href="/projects"'))
  assert.ok(html('/404').includes('noindex'))
})
