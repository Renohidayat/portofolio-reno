import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi'
import withTransition, { PageProps } from 'components/common/with-transition'
import useMenuChange from 'hooks/use-menu-change'
import { articles, getArticleBySlug, getServiceBySlug, seoAuthor } from 'data/seo-pages'

function EditorialFooter() {
  return (
    <footer className="border-t border-white/10 bg-primary py-10 font-poppins text-sm text-secondary/80">
      <div className="CONTAINER flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/" className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
            Beranda
          </Link>
          <Link to="/about" className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
            Tentang
          </Link>
          <Link to="/summary" className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
            Ringkasan
          </Link>
          <Link to="/layanan" className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
            Layanan
          </Link>
          <Link to="/artikel" className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300">
            Artikel
          </Link>
        </div>
        <p className="m-0 text-xs text-secondary/60">
          &copy; {new Date().getFullYear()} {seoAuthor.name}
        </p>
      </div>
    </footer>
  )
}

export function ArticlesHub({ asPreview }: PageProps) {
  const scopeComponentWhenMenuChange = useMenuChange({ asPreview })

  return (
    <main
      ref={scopeComponentWhenMenuChange}
      className="min-h-screen w-full max-w-full overflow-x-hidden bg-primary pt-28 font-poppins text-secondary"
    >
      <div className="CONTAINER max-w-4xl pb-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-secondary/70">
          <Link to="/" className="hover:text-yellow-300">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="text-secondary">Artikel</span>
        </nav>

        <header className="MENU-CHANGE-Y-100 border-b border-white/10 pb-10">
          <h1 className="m-0 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
            Artikel dan Studi Kasus Teknis
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary/85 sm:text-lg">
            Catatan implementasi langsung dari proyek yang pernah saya kerjakan: arsitektur database,
            aplikasi mobile real-time, pipeline NLP Bahasa Indonesia, SEO teknis, dan otomasi WhatsApp.
          </p>
          <div className="mt-6 flex items-center gap-3 text-sm text-secondary/80">
            <img
              src={seoAuthor.avatar}
              alt={seoAuthor.fullName}
              className="h-10 w-10 shrink-0 rounded-full object-cover object-top"
            />
            <div>
              <p className="m-0 font-semibold text-white">{seoAuthor.fullName}</p>
              <p className="m-0 text-xs text-secondary/65">Full Stack Engineer &amp; SEO Specialist</p>
            </div>
          </div>
        </header>

        <section aria-label="Daftar artikel" className="divide-y divide-white/10">
          {articles.map((art) => (
            <article key={art.slug} className="py-9">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary/65">
                <span className="font-medium text-yellow-300">{art.category}</span>
                <span>{art.datePublished}</span>
                <span>{art.readingTime}</span>
              </div>
              <h2 className="m-0 mt-2.5 text-2xl font-semibold leading-snug text-white sm:text-3xl">
                <Link
                  to={art.path}
                  className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
                >
                  {art.h1}
                </Link>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary/85 sm:text-base">
                {art.description}
              </p>
              <Link
                to={art.path}
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-yellow-300 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
              >
                Baca selengkapnya
                <FiArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </section>
      </div>
      <EditorialFooter />
    </main>
  )
}

export function ArticleDetail({ asPreview }: PageProps) {
  const scopeComponentWhenMenuChange = useMenuChange({ asPreview })
  const { slug } = useParams<{ slug: string }>()
  const article = getArticleBySlug(slug)

  if (!article) {
    return (
      <main
        ref={scopeComponentWhenMenuChange}
        className="min-h-screen w-full max-w-full overflow-x-hidden bg-primary pt-32 font-poppins text-secondary"
      >
        <div className="CONTAINER max-w-3xl pb-24">
          <h1 className="font-display text-3xl text-white">Artikel tidak ditemukan</h1>
          <p className="mt-3 text-secondary/80">
            Silakan kembali ke halaman daftar artikel untuk memilih studi kasus yang tersedia.
          </p>
          <Link
            to="/artikel"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-yellow-300 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
          >
            <FiArrowLeft aria-hidden="true" />
            Kembali ke Artikel
          </Link>
        </div>
        <EditorialFooter />
      </main>
    )
  }

  const relatedService = getServiceBySlug(article.relatedService)
  const otherArticles = articles.filter((a) => a.slug !== article.slug)
  const hasProjectImage = article.ogImage && article.ogImage !== '/og-image-v2.jpg'

  return (
    <main
      ref={scopeComponentWhenMenuChange}
      className="min-h-screen w-full max-w-full overflow-x-hidden bg-primary pt-28 font-poppins text-secondary"
    >
      <article className="CONTAINER max-w-3xl pb-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-secondary/70">
          <Link to="/" className="hover:text-yellow-300">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <Link to="/artikel" className="hover:text-yellow-300">
            Artikel
          </Link>
          <span className="mx-2">/</span>
          <span className="text-secondary">{article.category}</span>
        </nav>

        <header className="MENU-CHANGE-Y-100 border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-secondary/70">
            <span className="font-medium text-yellow-300">{article.category}</span>
            <span>Dipublikasikan {article.datePublished}</span>
            <span>{article.readingTime}</span>
          </div>
          <h1 className="m-0 mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
            {article.h1}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-secondary/75">
            <img
              src={seoAuthor.avatar}
              alt={seoAuthor.fullName}
              className="h-9 w-9 shrink-0 rounded-full object-cover object-top"
            />
            <p className="m-0">
              Ditulis oleh <strong className="text-white">{seoAuthor.fullName}</strong> · Proyek:{' '}
              <a
                href={article.projectUrl}
                target="_blank"
                rel="noreferrer"
                className="text-yellow-300 underline underline-offset-4 hover:opacity-85"
              >
                {article.projectName}
              </a>
            </p>
          </div>
        </header>

        <p className="mt-8 text-base leading-relaxed text-secondary/90 sm:text-lg">
          {article.intro}
        </p>

        {hasProjectImage && (
          <figure className="mt-8 border border-white/10 bg-[#121212] p-2">
            <img
              src={article.ogImage}
              alt={article.ogImageAlt}
              loading="lazy"
              className="max-h-[420px] w-full object-contain"
            />
            <figcaption className="px-2 pt-2 text-xs text-secondary/65">
              {article.ogImageAlt}
            </figcaption>
          </figure>
        )}

        <div className="mt-10 flex flex-col gap-10">
          {article.sections.map((section, idx) => (
            <section key={idx}>
              <h2 className="m-0 text-xl font-semibold text-white sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-3 flex flex-col gap-4 text-base leading-relaxed text-secondary/85">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="m-0">
                    {p}
                  </p>
                ))}
              </div>
              {section.code && (
                <figure className="mt-5 border border-white/15 bg-[#121212]">
                  {section.codeLabel && (
                    <figcaption className="border-b border-white/10 px-4 py-2 text-xs text-secondary/70">
                      {section.codeLabel}
                    </figcaption>
                  )}
                  <pre className="m-0 overflow-x-auto p-4 text-xs leading-relaxed text-secondary/90 sm:text-sm">
                    <code>{section.code}</code>
                  </pre>
                </figure>
              )}
            </section>
          ))}
        </div>

        <aside className="mt-14 flex flex-col gap-4 border-t border-b border-white/10 py-6 sm:flex-row sm:items-center">
          <img
            src={seoAuthor.avatar}
            alt={seoAuthor.fullName}
            loading="lazy"
            className="h-16 w-16 shrink-0 rounded-full object-cover object-top"
          />
          <div className="text-sm">
            <p className="m-0 font-semibold text-white">{seoAuthor.fullName}</p>
            <p className="m-0 mt-1 text-xs leading-relaxed text-secondary/80">
              Full Stack Software Engineer (S1 Informatika UNSAP) dan Search Engine Optimization
              Specialist di PT SUPERMEDIA DIGITAL UTAMA.
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
              <Link to="/about" className="text-yellow-300 hover:underline">
                Profil &amp; Pengalaman
              </Link>
              <a
                href={seoAuthor.researchGateUrl}
                target="_blank"
                rel="noreferrer"
                className="text-secondary/80 hover:text-yellow-300 hover:underline"
              >
                Publikasi ResearchGate
              </a>
              <a
                href={seoAuthor.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-secondary/80 hover:text-yellow-300 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        </aside>

        {relatedService && (
          <section className="mt-10 border border-white/15 p-6">
            <p className="m-0 text-xs text-yellow-300">Layanan terkait</p>
            <h2 className="m-0 mt-1 text-xl font-semibold text-white">
              {relatedService.shortLabel}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary/80">
              {relatedService.summary}
            </p>
            <Link
              to={relatedService.path}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 bg-yellow-300 px-5 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              Lihat detail layanan
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </section>
        )}

        <nav aria-label="Artikel lainnya" className="mt-12 border-t border-white/10 pt-8">
          <h2 className="m-0 text-base font-semibold text-white">Baca juga</h2>
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-sm text-secondary/85">
            {otherArticles.map((art) => (
              <li key={art.slug}>
                <Link to={art.path} className="hover:text-yellow-300 hover:underline">
                  {art.h1}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </article>
      <EditorialFooter />
    </main>
  )
}

export const ArticlesHubTransition = React.memo(withTransition(ArticlesHub))
export const ArticleDetailTransition = React.memo(withTransition(ArticleDetail))
export default ArticlesHub
