import React from 'react'
import { useTranslation } from 'lib/translations'
import SupermediaLogo from 'assets/images/supermedia-logo.png'

export default function SupermediaHoverPreview() {
  const { lang } = useTranslation()

  const points =
    lang === 'id'
      ? [
          'Mengelola beberapa website dan ekosistem konten pendukung secara paralel.',
          'Strategi off-page SEO: backlink, artikel SEO, blog, Medium, Quora, Reddit, dan media sosial.',
          'Optimasi teknis dasar serta pemantauan performa lewat Google Search Console.',
          'Persiapan website menuju monetisasi Google AdSense dengan target publikasi harian.'
        ]
      : [
          'Managing multiple websites and supporting content ecosystems in parallel.',
          'Off-page SEO: backlink building, SEO articles, blogs, Medium, Quora, Reddit, and social media.',
          'Basic technical SEO optimization and performance monitoring via Google Search Console.',
          'Preparing websites for Google AdSense monetization with daily publishing targets.'
        ]

  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white p-5 text-left font-poppins text-slate-900">
      <div>
        <div className="flex items-start gap-3.5 border-b border-slate-200 pb-3.5">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
            <img
              src={SupermediaLogo}
              alt="Logo PT SUPERMEDIA DIGITAL UTAMA"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="min-w-0 flex-1 pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <p className="m-0 text-xs font-semibold tracking-wide text-[#0B2D4D]">
                PT SUPERMEDIA DIGITAL UTAMA
              </p>
              <span className="rounded bg-[#EBF3FA] px-1.5 py-0.5 text-[10px] font-semibold text-[#0B2D4D]">
                {lang === 'id' ? 'Saat ini' : 'Current'}
              </span>
            </div>
            <h4 className="m-0 mt-0.5 text-sm font-bold leading-snug text-slate-900 sm:text-base">
              Search Engine Optimization Specialist
            </h4>
            <p className="m-0 mt-0.5 text-xs text-slate-600">
              {lang === 'id'
                ? 'Kontrak · Okt 2026 - Saat ini · Jarak jauh'
                : 'Contract · Oct 2026 - Present · Remote'}
            </p>
          </div>
        </div>

        <ul className="m-0 mt-3.5 flex list-disc flex-col gap-1.5 pl-4 text-xs leading-relaxed text-slate-700">
          {points.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500">
        <span>Sumedang, Jawa Barat, Indonesia</span>
        <span className="font-medium text-[#0B2D4D]">SEO · GSC · AdSense</span>
      </div>
    </div>
  )
}
