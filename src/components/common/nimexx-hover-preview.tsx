import React, { useEffect, useState } from 'react'
import NimexxFeature from 'assets/images/nimexx-00-feature.jpg'
import NimexxHero from 'assets/images/nimexx-01-hero.jpg'
import NimexxPlayerHd from 'assets/images/nimexx-02-player-hd.jpg'
import NimexxKatalogGenre from 'assets/images/nimexx-03-katalog-genre.jpg'
import NimexxNontonBareng from 'assets/images/nimexx-04-nonton-bareng.jpg'
import NimexxRankTrophy from 'assets/images/nimexx-05-rank-trophy.jpg'
import NimexxCastTvPc from 'assets/images/nimexx-06-cast-tv-pc.jpg'
import NimexxDetailAnime from 'assets/images/nimexx-07-detail-anime.jpg'
import NimexxKoleksiOffline from 'assets/images/nimexx-08-koleksi-offline.jpg'

export const nimexxMockups = [
  { src: NimexxFeature, alt: 'NimeXx — Feature Banner Nonton Anime Sub Indo 1080p Nobar & Offline' },
  { src: NimexxHero, alt: 'NimeXx — Beranda Nonton Anime Sub Indo' },
  { src: NimexxPlayerHd, alt: 'NimeXx — Streaming HD Anti Buffering, Skip Intro & Multi-Server' },
  { src: NimexxKatalogGenre, alt: 'NimeXx — Katalog Lengkap 37+ Genre, Jadwal Harian & Daftar A-Z' },
  { src: NimexxNontonBareng, alt: 'NimeXx — Nonton Bareng (Watch Party) & Live Chat' },
  { src: NimexxRankTrophy, alt: 'NimeXx — Sistem Rank & Koleksi Trophy Eksklusif' },
  { src: NimexxCastTvPc, alt: 'NimeXx — Tonton di Layar Lebar TV & PC (Scan QR, Chromecast & Miracast)' },
  { src: NimexxDetailAnime, alt: 'NimeXx — Detail Sinopsis Lengkap & Daftar Episode' },
  { src: NimexxKoleksiOffline, alt: 'NimeXx — Simpan Favorit & Nonton Offline Tanpa Kuota' }
]

export const nimexxGalleryImages = nimexxMockups.map((item) => item.src)

export default function NimexxHoverPreview() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % nimexxMockups.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white p-2">
      {nimexxMockups.map((item, idx) => (
        <img
          key={idx}
          src={item.src}
          alt={item.alt}
          className={`max-h-full max-w-full rounded-xl object-contain shadow-lg transition-opacity duration-500 ease-in-out ${
            currentIndex === idx ? 'opacity-100' : 'hidden opacity-0'
          }`}
        />
      ))}

      {/* Minimal indicator dots */}
      <div className="absolute bottom-2.5 right-3 flex items-center gap-1 rounded-full bg-black/70 px-2 py-1 backdrop-blur-sm">
        {nimexxMockups.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Lihat mockup NimeXx ${idx + 1}`}
            onClick={(e) => {
              e.stopPropagation()
              setCurrentIndex(idx)
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              currentIndex === idx ? 'w-3.5 bg-white' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
