import rawData from './seo-pages.json'

export type CaseStudyItem = {
  title: string
  url: string
  note: string
}

export type FaqItem = {
  q: string
  a: string
}

export type ServicePage = {
  slug: string
  path: string
  title: string
  h1: string
  shortLabel: string
  description: string
  ogImage: string
  ogImageAlt: string
  summary: string
  problem: string
  approach: string
  deliverables: string[]
  stack: string[]
  caseStudies: CaseStudyItem[]
  relatedArticles: string[]
  faq: FaqItem[]
}

export type ArticleSection = {
  heading: string
  paragraphs: string[]
  codeLabel?: string
  code?: string
}

export type ArticlePage = {
  slug: string
  path: string
  title: string
  h1: string
  description: string
  ogImage: string
  ogImageAlt: string
  datePublished: string
  dateModified: string
  readingTime: string
  category: string
  projectName: string
  projectUrl: string
  relatedService: string
  intro: string
  sections: ArticleSection[]
}

export type PageMeta = {
  title: string
  description: string
  canonical: string
  ogImage: string
}

export const seoSiteMeta = rawData.siteUrl
export const seoAuthor = rawData.author
export const services: ServicePage[] = rawData.services
export const articles: ArticlePage[] = rawData.articles

export function getServiceBySlug(slug?: string): ServicePage | undefined {
  return services.find((item) => item.slug === slug)
}

export function getArticleBySlug(slug?: string): ArticlePage | undefined {
  return articles.find((item) => item.slug === slug)
}

export function getPageMetaByPath(pathname: string): PageMeta | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  if (normalized === '/layanan') {
    return {
      title: 'Layanan Pengembangan Web, Flutter, Bot WA, AI & SEO | M. Reno Hidayat',
      description:
        'Layanan pengembangan website Laravel, aplikasi mobile Flutter, etalase UMKM WhatsApp, bot WhatsApp, integrasi AI, SEO teknis/AdSense, serta jasa website lokal Sumedang.',
      canonical: `${seoSiteMeta}/layanan`,
      ogImage: `${seoSiteMeta}/og-image-v2.jpg`
    }
  }

  if (normalized === '/artikel') {
    return {
      title: 'Artikel & Studi Kasus Teknis | M. Reno Hidayat',
      description:
        'Catatan teknis dan studi kasus nyata: otomasi DOCX Laravel PHPWord, ujian real-time Flutter Firebase, pipeline SVM GridSearchCV, katalog UMKM, prerender Vite SEO, dan bot WhatsApp.',
      canonical: `${seoSiteMeta}/artikel`,
      ogImage: `${seoSiteMeta}/og-image-v2.jpg`
    }
  }

  if (normalized.startsWith('/layanan/')) {
    const slug = normalized.replace('/layanan/', '')
    const svc = getServiceBySlug(slug)
    if (svc) {
      return {
        title: svc.title,
        description: svc.description,
        canonical: `${seoSiteMeta}${svc.path}`,
        ogImage: `${seoSiteMeta}${svc.ogImage}`
      }
    }
  }

  if (normalized.startsWith('/artikel/')) {
    const slug = normalized.replace('/artikel/', '')
    const art = getArticleBySlug(slug)
    if (art) {
      return {
        title: art.title,
        description: art.description,
        canonical: `${seoSiteMeta}${art.path}`,
        ogImage: `${seoSiteMeta}${art.ogImage}`
      }
    }
  }

  return null
}
