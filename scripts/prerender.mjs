import fs from 'node:fs'
import path from 'node:path'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const publicDir = path.join(rootDir, 'public')
const dataPath = path.join(rootDir, 'src', 'data', 'seo-pages.json')

const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'))
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
const siteUrl = data.siteUrl.replace(/\/+$/, '')
const today = '2026-12-14'

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function replaceMeta(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html
}

function buildPageHtml({ title, description, canonical, ogImage, ogImageAlt, jsonLd, rootInnerHtml }) {
  let out = baseHtml

  out = replaceMeta(out, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  out = replaceMeta(
    out,
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="title" content="${escapeHtml(title)}" />`
  )
  out = replaceMeta(
    out,
    /<meta\s+name="description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  )
  out = replaceMeta(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  )
  out = replaceMeta(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  )
  out = replaceMeta(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  )
  out = replaceMeta(
    out,
    /<meta\s+property="og:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  )
  out = replaceMeta(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  )
  out = replaceMeta(
    out,
    /<meta\s+name="twitter:description"[\s\S]*?content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  )
  if (ogImage) {
    out = replaceMeta(
      out,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
    )
    out = replaceMeta(
      out,
      /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:secure_url" content="${escapeHtml(ogImage)}" />`
    )
    out = replaceMeta(
      out,
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
    )
  }
  if (ogImageAlt) {
    out = replaceMeta(
      out,
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`
    )
    out = replaceMeta(
      out,
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image:alt" content="${escapeHtml(ogImageAlt)}" />`
    )
  }

  if (jsonLd) {
    out = out.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2)}\n  </script>`
    )
  }

  out = out.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${rootInnerHtml}</div>`
  )

  return out
}

function writeRoute(routePath, html) {
  const rel = routePath.replace(/^\/+/, '')
  const targetDir = path.join(distDir, rel)
  fs.mkdirSync(targetDir, { recursive: true })
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8')
}

function wrapStaticShell(content) {
  return `<main style="max-width:860px;margin:0 auto;padding:88px 20px 64px;font-family:Poppins,system-ui,sans-serif;color:#EAE5DF;background:#1B1B1B;line-height:1.65;">${content}<footer style="margin-top:48px;padding-top:20px;border-top:1px solid rgba(255,255,255,0.12);font-size:14px;"><a href="/" style="color:#EAE5DF;margin-right:16px;">Beranda</a><a href="/about" style="color:#EAE5DF;margin-right:16px;">Tentang</a><a href="/summary" style="color:#EAE5DF;margin-right:16px;">Ringkasan</a><a href="/layanan" style="color:#EAE5DF;margin-right:16px;">Layanan</a><a href="/artikel" style="color:#EAE5DF;">Artikel</a></footer></main>`
}

const personRef = { '@id': `${siteUrl}/#person`, '@type': 'Person', name: data.author.name }

const generatedUrls = []

// /about
writeRoute(
  '/about',
  buildPageHtml({
    title: 'About — M. Reno Hidayat | Full Stack Engineer',
    description:
      'Tentang M. Reno Hidayat, S.Kom. — Latar belakang Informatika Universitas Sebelas April, pengalaman kerja di PT SUPERMEDIA DIGITAL UTAMA (SEO Specialist), proyek klien, dan publikasi ilmiah.',
    canonical: `${siteUrl}/about`,
    rootInnerHtml: wrapStaticShell(`
      <h1>Tentang M. Reno Hidayat, S.Kom.</h1>
      <p>Full Stack Software Engineer lulusan S1 Informatika Universitas Sebelas April (IPK 3,52). Saat ini bekerja kontrak secara remote sebagai Search Engine Optimization Specialist di PT SUPERMEDIA DIGITAL UTAMA (Okt 2026 - Saat ini).</p>
      <h2>Pengalaman dan Proyek Pilihan</h2>
      <ul>
        <li>PT SUPERMEDIA DIGITAL UTAMA (Okt 2026 - Saat ini): SEO Specialist (Kontrak, Jarak jauh, Sumedang).</li>
        <li>Website FEB UNSAP (Laravel 12, MySQL): 30 model, 59 migrasi, 23 modul CMS, melayani 1.500+ mahasiswa.</li>
        <li>SIPENA (Flutter, React PWA, Node.js, Firebase): sistem ujian dan absensi digital real-time (pre-deployment).</li>
        <li>Skripsi Analisis Sentimen YouTube (PySastrawi, TF-IDF Bigram, SVM-RBF GridSearchCV, FastAPI, React).</li>
        <li>CGMI Assessment (Pemerintah Kabupaten Sumedang), Jelajah Nusantara AI, NimeXx, dan Dapoer Sari Pohaci.</li>
      </ul>
    `)
  })
)

// /summary
writeRoute(
  '/summary',
  buildPageHtml({
    title: 'Summary & Certificates — M. Reno Hidayat | S.Kom.',
    description:
      'Ringkasan profil, keahlian teknis, curriculum vitae (CV), dan sertifikasi resmi M. Reno Hidayat (Dicoding AWS AI Academy, IBM SkillsBuild, ASEAN Foundation, Google Cloud).',
    canonical: `${siteUrl}/summary`,
    rootInnerHtml: wrapStaticShell(`
      <h1>Ringkasan Profil &amp; CV M. Reno Hidayat, S.Kom.</h1>
      <p>Lulusan S1 Informatika Universitas Sebelas April (2022 - 2026, IPK 3,52). <a href="/m_reno_hidayat_cv.pdf" style="color:#FDE047;">Unduh CV PDF</a>.</p>
      <h2>Pendidikan, Publikasi, dan Pengalaman</h2>
      <ul>
        <li>Search Engine Optimization Specialist, PT SUPERMEDIA DIGITAL UTAMA (Oct 2026 - Present, Contract, Remote).</li>
        <li>Independent Full-Stack Web Developer: Portal Resmi FEB UNSAP (feb.unsap.ac.id).</li>
        <li>Publikasi ilmiah PLS-SEM keamanan informasi di ResearchGate (DOI: 10.13140/RG.2.2.28607.68009).</li>
      </ul>
    `)
  })
)

// /layanan hub
writeRoute(
  '/layanan',
  buildPageHtml({
    title: 'Layanan Pengembangan Web, Flutter & AI | M. Reno Hidayat',
    description:
      'Layanan pengembangan website Laravel, aplikasi mobile Flutter, etalase UMKM WhatsApp, integrasi API AI, serta jasa website lokal Sumedang dan Jawa Barat.',
    canonical: `${siteUrl}/layanan`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Layanan Pengembangan Web, Flutter & AI',
        url: `${siteUrl}/layanan`,
        author: personRef
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Layanan', item: `${siteUrl}/layanan` }
        ]
      }
    ],
    rootInnerHtml: wrapStaticShell(`
      <h1>Layanan Pengembangan Web, Flutter, dan Integrasi AI</h1>
      <p>Setiap layanan berbasis pada jenis proyek yang pernah saya bangun dan rilis. Tatap muka tersedia untuk wilayah Sumedang, dan remote terjadwal untuk kota lain.</p>
      <ul>
        ${data.services
          .map(
            (s) =>
              `<li><a href="${escapeHtml(s.path)}" style="color:#FDE047;">${escapeHtml(s.shortLabel)}</a>: ${escapeHtml(s.summary)}</li>`
          )
          .join('\n        ')}
      </ul>
    `)
  })
)
generatedUrls.push({ loc: `${siteUrl}/layanan`, priority: '0.9', changefreq: 'monthly' })

// /layanan/:slug
for (const svc of data.services) {
  const canonical = `${siteUrl}${svc.path}`
  const fullOgImage = `${siteUrl}${svc.ogImage || '/og-image-v2.jpg'}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: svc.h1,
      description: svc.description,
      url: canonical,
      image: fullOgImage,
      serviceType: svc.shortLabel,
      provider: personRef,
      areaServed: svc.slug === 'jasa-website-sumedang' ? 'Sumedang, Jawa Barat, Indonesia' : 'Indonesia'
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: svc.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Layanan', item: `${siteUrl}/layanan` },
        { '@type': 'ListItem', position: 3, name: svc.shortLabel, item: canonical }
      ]
    }
  ]

  const imageHtml =
    svc.ogImage && svc.ogImage !== '/og-image-v2.jpg'
      ? `<figure><img src="${escapeHtml(fullOgImage)}" alt="${escapeHtml(svc.ogImageAlt)}" style="max-width:100%;height:auto;" /><figcaption>${escapeHtml(svc.ogImageAlt)}</figcaption></figure>`
      : ''

  const rootInnerHtml = wrapStaticShell(`
    <h1>${escapeHtml(svc.h1)}</h1>
    <p>${escapeHtml(svc.summary)}</p>
    ${imageHtml}
    <h2>Masalah yang Biasa Dihadapi</h2>
    <p>${escapeHtml(svc.problem)}</p>
    <h2>Pendekatan Pengerjaan</h2>
    <p>${escapeHtml(svc.approach)}</p>
    <h2>Ruang Lingkup Hasil Kerja</h2>
    <ul>${svc.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
    <h2>Bukti Proyek Terkait</h2>
    <ul>${svc.caseStudies.map((c) => `<li><a href="${escapeHtml(c.url)}" style="color:#FDE047;">${escapeHtml(c.title)}</a>: ${escapeHtml(c.note)}</li>`).join('')}</ul>
    <h2>Pertanyaan Umum</h2>
    ${svc.faq.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
  `)

  writeRoute(
    svc.path,
    buildPageHtml({
      title: svc.title,
      description: svc.description,
      canonical,
      ogImage: fullOgImage,
      ogImageAlt: svc.ogImageAlt,
      jsonLd,
      rootInnerHtml
    })
  )
  generatedUrls.push({ loc: canonical, priority: '0.85', changefreq: 'monthly' })
}

// /artikel hub
writeRoute(
  '/artikel',
  buildPageHtml({
    title: 'Artikel & Studi Kasus Teknis | M. Reno Hidayat',
    description:
      'Catatan teknis dan studi kasus proyek nyata: otomasi DOCX Laravel PHPWord, ujian real-time Flutter Firebase, pipeline SVM GridSearchCV FastAPI, dan katalog UMKM.',
    canonical: `${siteUrl}/artikel`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: 'Artikel dan Studi Kasus Teknis',
        url: `${siteUrl}/artikel`,
        author: personRef
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${siteUrl}/artikel` }
        ]
      }
    ],
    rootInnerHtml: wrapStaticShell(`
      <h1>Artikel dan Studi Kasus Teknis</h1>
      <p>Catatan implementasi langsung dari proyek yang pernah saya kerjakan.</p>
      <ul>
        ${data.articles
          .map(
            (a) =>
              `<li><a href="${escapeHtml(a.path)}" style="color:#FDE047;">${escapeHtml(a.h1)}</a>: ${escapeHtml(a.description)}</li>`
          )
          .join('\n        ')}
      </ul>
    `)
  })
)
generatedUrls.push({ loc: `${siteUrl}/artikel`, priority: '0.9', changefreq: 'weekly' })

// /artikel/:slug
for (const art of data.articles) {
  const canonical = `${siteUrl}${art.path}`
  const fullOgImage = `${siteUrl}${art.ogImage || '/og-image-v2.jpg'}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: art.h1,
      description: art.description,
      url: canonical,
      image: fullOgImage,
      datePublished: art.datePublished,
      dateModified: art.dateModified,
      author: personRef,
      publisher: personRef,
      mainEntityOfPage: canonical
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: 'Artikel', item: `${siteUrl}/artikel` },
        { '@type': 'ListItem', position: 3, name: art.category, item: canonical }
      ]
    }
  ]

  const imageHtml =
    art.ogImage && art.ogImage !== '/og-image-v2.jpg'
      ? `<figure><img src="${escapeHtml(fullOgImage)}" alt="${escapeHtml(art.ogImageAlt)}" style="max-width:100%;height:auto;" /><figcaption>${escapeHtml(art.ogImageAlt)}</figcaption></figure>`
      : ''

  const sectionsHtml = art.sections
    .map(
      (sec) =>
        `<h2>${escapeHtml(sec.heading)}</h2>${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}${
          sec.code ? `<pre><code>${escapeHtml(sec.code)}</code></pre>` : ''
        }`
    )
    .join('')

  writeRoute(
    art.path,
    buildPageHtml({
      title: art.title,
      description: art.description,
      canonical,
      ogImage: fullOgImage,
      ogImageAlt: art.ogImageAlt,
      jsonLd,
      rootInnerHtml: wrapStaticShell(`
        <h1>${escapeHtml(art.h1)}</h1>
        <p style="display:flex;align-items:center;gap:10px;font-size:14px;"><img src="${escapeHtml(siteUrl + data.author.avatar)}" alt="${escapeHtml(data.author.fullName)}" style="width:36px;height:36px;border-radius:9999px;object-fit:cover;object-position:top;" /><span>Ditulis oleh <strong>${escapeHtml(data.author.fullName)}</strong></span></p>
        <p>${escapeHtml(art.intro)}</p>
        ${imageHtml}
        ${sectionsHtml}
        <p>Proyek: <a href="${escapeHtml(art.projectUrl)}" style="color:#FDE047;">${escapeHtml(art.projectName)}</a></p>
      `)
    })
  )
  generatedUrls.push({ loc: canonical, priority: '0.8', changefreq: 'monthly' })
}

// Update sitemap.xml (keep existing /, /about, /summary image entries intact and append generated URLs)
const publicSitemapPath = path.join(publicDir, 'sitemap.xml')
const existingSitemap = fs.readFileSync(publicSitemapPath, 'utf8')
const baseEndMarker = '</urlset>'
const baseOnly = existingSitemap
  .replace(/<!-- GENERATED:START -->[\s\S]*?<!-- GENERATED:END -->\s*/g, '')
  .replace(baseEndMarker, '')
  .trimEnd()

const generatedBlocks = generatedUrls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')

const finalSitemap = `${baseOnly}
  <!-- GENERATED:START -->
${generatedBlocks}
  <!-- GENERATED:END -->
</urlset>
`

fs.writeFileSync(publicSitemapPath, finalSitemap, 'utf8')
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), finalSitemap, 'utf8')

const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${siteUrl}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>
`
fs.writeFileSync(path.join(publicDir, 'sitemap_index.xml'), sitemapIndex, 'utf8')
fs.writeFileSync(path.join(distDir, 'sitemap_index.xml'), sitemapIndex, 'utf8')

console.log(`Prerendered ${2 + generatedUrls.length} routes and wrote ${3 + generatedUrls.length} sitemap URLs.`)
