import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { FiArrowLeft, FiArrowUpRight, FiMail } from 'react-icons/fi'
import withTransition, { PageProps } from 'components/common/with-transition'
import useMenuChange from 'hooks/use-menu-change'
import Footer from 'module/footer'
import { routes } from 'lib/utils'
import { articles, getServiceBySlug, seoAuthor, services } from 'data/seo-pages'

function SubNavStrip() {
  return (
    <nav aria-label="Navigasi cepat" className="border-t border-white/10 bg-primary py-8 font-poppins text-sm text-secondary/80">
      <div className="CONTAINER flex flex-wrap gap-x-6 gap-y-2">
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
    </nav>
  )
}

export function ServicesHub({ asPreview }: PageProps) {
  const scopeComponentWhenMenuChange = useMenuChange({ asPreview })

  return (
    <main
      ref={scopeComponentWhenMenuChange}
      className="min-h-screen w-full max-w-full overflow-x-hidden bg-primary pt-28 font-poppins text-secondary"
    >
      <div className="CONTAINER max-w-5xl pb-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-secondary/70">
          <Link to="/" className="hover:text-yellow-300">
            Beranda
          </Link>
          <span className="mx-2">/</span>
          <span className="text-secondary">Layanan</span>
        </nav>

        <header className="MENU-CHANGE-Y-100 border-b border-white/10 pb-10">
          <h1 className="m-0 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
            Layanan Pengembangan Web, Flutter, Bot WA, AI, dan SEO
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary/85 sm:text-lg">
            Setiap layanan disusun berdasarkan jenis proyek dan pengalaman kerja nyata. Untuk wilayah
            Sumedang diskusi dapat dilakukan tatap muka, sedangkan untuk Bandung dan kota lain
            berjalan secara remote terjadwal.
          </p>
        </header>

        <section aria-label="Daftar layanan" className="divide-y divide-white/10">
          {services.map((svc, idx) => (
            <article key={svc.slug} className="grid grid-cols-1 gap-6 py-9 md:grid-cols-12 md:items-start">
              <div className="text-sm font-medium text-yellow-300 md:col-span-1">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="md:col-span-8">
                <h2 className="m-0 text-2xl font-semibold text-white sm:text-3xl">
                  <Link
                    to={svc.path}
                    className="transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
                  >
                    {svc.shortLabel}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-secondary/85 sm:text-base">
                  {svc.summary}
                </p>
                <p className="mt-3 text-xs text-secondary/65">
                  Stack: {svc.stack.join(', ')}
                </p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <Link
                  to={svc.path}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-yellow-300 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
                >
                  Lihat detail
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-12 border-t border-white/10 pt-10">
          <h2 className="m-0 text-xl font-semibold text-white">Studi Kasus Teknis Terkait</h2>
          <p className="mt-2 text-sm text-secondary/75">
            Ingin melihat cara saya merancang sistemnya secara teknis? Baca catatan proyek di halaman artikel.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/artikel"
              className="inline-flex min-h-[44px] items-center gap-2 bg-yellow-300 px-5 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              Baca artikel teknis
            </Link>
            <a
              href={`mailto:${seoAuthor.email}`}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-yellow-300 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
            >
              <FiMail aria-hidden="true" />
              Diskusi via Email
            </a>
          </div>
        </section>
      </div>
      <SubNavStrip />
      <Footer linkTitle="ARTIKEL" linkTo={routes.articles} title="Baca studi kasus?" />
    </main>
  )
}

export function ServiceDetail({ asPreview }: PageProps) {
  const scopeComponentWhenMenuChange = useMenuChange({ asPreview })
  const { slug } = useParams<{ slug: string }>()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <main
        ref={scopeComponentWhenMenuChange}
        className="min-h-screen w-full max-w-full overflow-x-hidden bg-primary pt-32 font-poppins text-secondary"
      >
        <div className="CONTAINER max-w-3xl pb-24">
          <h1 className="font-display text-3xl text-white">Halaman layanan tidak ditemukan</h1>
          <p className="mt-3 text-secondary/80">
            Silakan kembali ke daftar layanan untuk melihat topik pengembangan yang tersedia.
          </p>
          <Link
            to="/layanan"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-yellow-300 underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
          >
            <FiArrowLeft aria-hidden="true" />
            Kembali ke Layanan
          </Link>
        </div>
        <SubNavStrip />
        <Footer linkTitle="LAYANAN" linkTo={routes.services} title="Kembali ke?" />
      </main>
    )
  }

  const relatedArticleItems = articles.filter((a) => service.relatedArticles.includes(a.slug))
  const otherServices = services.filter((s) => s.slug !== service.slug)
  const waText = encodeURIComponent(`Halo Reno, saya ingin diskusi mengenai ${service.shortLabel}.`)
  const hasProjectPreview = service.ogImage && service.ogImage !== '/og-image-v2.jpg'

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
          <Link to="/layanan" className="hover:text-yellow-300">
            Layanan
          </Link>
          <span className="mx-2">/</span>
          <span className="text-secondary">{service.shortLabel}</span>
        </nav>

        <header className="MENU-CHANGE-Y-100 border-b border-white/10 pb-9">
          <h1 className="m-0 font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
            {service.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary/85 sm:text-lg">
            {service.summary}
          </p>
          <p className="mt-4 text-xs text-secondary/65">
            Domisili: {seoAuthor.location} (tatap muka untuk Sumedang, remote untuk luar kota)
          </p>
        </header>

        {hasProjectPreview && (
          <figure className="mt-8 border border-white/10 bg-[#121212] p-2">
            <img
              src={service.ogImage}
              alt={service.ogImageAlt}
              loading="lazy"
              className="max-h-[420px] w-full object-contain"
            />
            <figcaption className="px-2 pt-2 text-xs text-secondary/65">
              {service.ogImageAlt}
            </figcaption>
          </figure>
        )}

        <section className="grid grid-cols-1 gap-8 border-b border-white/10 py-10 md:grid-cols-2">
          <div>
            <h2 className="m-0 text-lg font-semibold text-white">Masalah yang Biasa Dihadapi</h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary/85 sm:text-base">
              {service.problem}
            </p>
          </div>
          <div>
            <h2 className="m-0 text-lg font-semibold text-white">Pendekatan Pengerjaan</h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary/85 sm:text-base">
              {service.approach}
            </p>
          </div>
        </section>

        <section className="border-b border-white/10 py-10">
          <h2 className="m-0 text-xl font-semibold text-white">Ruang Lingkup Hasil Kerja</h2>
          <ul className="mt-4 flex list-disc flex-col gap-2.5 pl-5 text-sm leading-relaxed text-secondary/90 sm:text-base">
            {service.deliverables.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            {service.stack.map((tech) => (
              <span
                key={tech}
                className="border border-white/15 px-3 py-1 text-xs text-secondary/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="border-b border-white/10 py-10">
          <h2 className="m-0 text-xl font-semibold text-white">Bukti Proyek &amp; Pengalaman Terkait</h2>
          <div className="mt-5 flex flex-col gap-6">
            {service.caseStudies.map((cs) => (
              <div key={cs.url} className="border-l-2 border-yellow-300/70 pl-4">
                <a
                  href={cs.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-semibold text-white transition-colors hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
                >
                  {cs.title}
                  <FiArrowUpRight aria-hidden="true" className="text-sm" />
                </a>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary/80">{cs.note}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedArticleItems.length > 0 && (
          <section className="border-b border-white/10 py-10">
            <h2 className="m-0 text-xl font-semibold text-white">Catatan Teknis Terkait</h2>
            <div className="mt-4 flex flex-col gap-3">
              {relatedArticleItems.map((art) => (
                <Link
                  key={art.slug}
                  to={art.path}
                  className="group flex flex-col justify-between gap-1 border border-white/10 p-4 transition-colors hover:border-yellow-300/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300 sm:flex-row sm:items-center"
                >
                  <span className="text-sm font-medium text-white group-hover:text-yellow-300 sm:text-base">
                    {art.h1}
                  </span>
                  <span className="shrink-0 text-xs text-secondary/65">{art.readingTime}</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="border-b border-white/10 py-10">
          <h2 className="m-0 text-xl font-semibold text-white">Pertanyaan Umum</h2>
          <div className="mt-5 divide-y divide-white/10">
            {service.faq.map((item, idx) => (
              <details key={idx} className="py-4">
                <summary className="cursor-pointer list-none text-sm font-semibold text-white hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300 sm:text-base">
                  {item.q}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary/80">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="py-10">
          <h2 className="m-0 text-xl font-semibold text-white">Diskusikan Kebutuhan Proyek</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary/80">
            Kirim ringkasan kebutuhan, target waktu, atau contoh sistem yang ingin dibangun. Saya akan
            membalas dengan saran alur teknis yang sesuai.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${seoAuthor.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 bg-yellow-300 px-5 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-300"
            >
              Chat WhatsApp
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a
              href={`mailto:${seoAuthor.email}?subject=${encodeURIComponent(`Diskusi Proyek: ${service.shortLabel}`)}`}
              className="inline-flex min-h-[44px] items-center gap-2 border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-yellow-300 hover:text-yellow-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
            >
              <FiMail aria-hidden="true" />
              Kirim Email
            </a>
          </div>
        </section>

        <nav aria-label="Layanan lainnya" className="border-t border-white/10 pt-8">
          <p className="m-0 text-xs uppercase tracking-wider text-secondary/60">Layanan lain</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {otherServices.map((s) => (
              <Link key={s.slug} to={s.path} className="text-secondary/85 underline-offset-4 hover:text-yellow-300 hover:underline">
                {s.shortLabel}
              </Link>
            ))}
          </div>
        </nav>
      </div>
      <SubNavStrip />
      <Footer
        linkTitle={relatedArticleItems.length > 0 ? 'ARTIKEL' : 'LAYANAN'}
        linkTo={relatedArticleItems.length > 0 ? relatedArticleItems[0].path : routes.services}
        title={relatedArticleItems.length > 0 ? 'Lihat studi kasus?' : 'Lihat layanan lain?'}
      />
    </main>
  )
}

export const ServicesHubTransition = React.memo(withTransition(ServicesHub))
export const ServiceDetailTransition = React.memo(withTransition(ServiceDetail))
export default ServicesHub
