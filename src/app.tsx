import Cursor from 'components/common/cursor'
import Introduction from 'components/common/introduction'
import UpCommingAlert from 'components/common/upcomming-alert'
import Menu from 'components/navigation/menu'
import TopNav from 'components/navigation/top-nav'
import CursorProvider from 'context/cursor'
import LanguageProvider from 'context/language'
import StateProvider, { StateContext } from 'context/state'
import { AnimatePresence, motion } from 'framer-motion'
import { easeDefault, routes } from 'lib/utils'
import { getPageMetaByPath } from 'data/seo-pages'
import { AboutTransition } from 'pages/about'
import { ArticleDetailTransition, ArticlesHubTransition } from 'pages/articles'
import { HomeTransition } from 'pages/home'
import { ServiceDetailTransition, ServicesHubTransition } from 'pages/services'
import { SummaryTransition } from 'pages/summary'
import React, { useContext, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

const Page = () => {
  const location = useLocation()
  const { state } = useContext(StateContext)
  const containerPageRef = useRef<any>()

  const removeStyleContainer = () => {
    setTimeout(() => {
      if (containerPageRef.current) {
        containerPageRef.current.style.transform = 'inherit'
      }
    }, 500)
  }

  const handleExitComplete = () => {
    window.scrollTo(0, 0)
  }

  // Dynamic Page-Level SEO (Title, Description, Canonical URL, OG Title)
  useEffect(() => {
    let title = 'M. Reno Hidayat — Full Stack Engineer & Informatics Graduate'
    let description =
      'Portofolio resmi M. Reno Hidayat, S.Kom. — Full Stack Engineer & Lulusan Informatika Universitas Sebelas April. Mengembangkan aplikasi web, mobile (Flutter), sistem backend, dan AI.'
    let canonical = 'https://renohidayat.my.id/'
    let ogImage = 'https://renohidayat.my.id/og-image-v2.jpg?v=4'

    const seoPageMeta = getPageMetaByPath(location.pathname)
    if (seoPageMeta) {
      title = seoPageMeta.title
      description = seoPageMeta.description
      canonical = seoPageMeta.canonical
      ogImage = seoPageMeta.ogImage
    } else if (location.pathname === routes.about) {
      title = 'About — M. Reno Hidayat | Full Stack Engineer'
      description =
        'Tentang M. Reno Hidayat, S.Kom. — Latar belakang Informatika Universitas Sebelas April, pengalaman kerja di PT SUPERMEDIA DIGITAL UTAMA (SEO Specialist), proyek klien, dan publikasi ilmiah.'
      canonical = 'https://renohidayat.my.id/about'
    } else if (location.pathname === routes.summary) {
      title = 'Summary & Certificates — M. Reno Hidayat | S.Kom.'
      description =
        'Ringkasan profil, keahlian teknis, curriculum vitae (CV), dan sertifikasi resmi M. Reno Hidayat (Dicoding AWS AI Academy, IBM SkillsBuild, ASEAN Foundation, Google Cloud).'
      canonical = 'https://renohidayat.my.id/summary'
    }

    document.title = title

    const setMetaContent = (selector: string, content: string) => {
      const el = document.querySelector(selector)
      if (el) el.setAttribute('content', content)
    }

    setMetaContent('meta[name="description"]', description)
    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[property="og:description"]', description)
    setMetaContent('meta[property="og:url"]', canonical)
    setMetaContent('meta[property="og:image"]', ogImage)
    setMetaContent('meta[property="og:image:secure_url"]', ogImage)
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)
    setMetaContent('meta[name="twitter:image"]', ogImage)

    const canonicalLink = document.querySelector('link[rel="canonical"]')
    if (canonicalLink) canonicalLink.setAttribute('href', canonical)
  }, [location.pathname])

  useEffect(() => {
    removeStyleContainer()
  }, [state?.isSplashShow, state?.menuShow, location.pathname])

  if (state?.isSmallDevice === undefined) {
    return <div className="h-screen w-screen bg-primary"></div>
  }

  return (
    <>
      <AnimatePresence mode="sync">
        {state?.isSplashShow && (
          <motion.div
            layout
            key="introduction"
            exit={{ y: '-100vh', borderRadius: '100px' }}
            transition={{ duration: 1, ease: easeDefault }}
            className="self-center"
          >
            <Introduction />
          </motion.div>
        )}
      </AnimatePresence>
      {!state?.isSplashShow && (
        <>
          <TopNav />
          <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
            <motion.div key={location.pathname} className="min-h-screen w-full">
              <Routes location={location}>
                <Route index element={<HomeTransition />} />
                <Route path={routes.about} element={<AboutTransition />} />
                <Route path={routes.summary} element={<SummaryTransition />} />
                <Route path={routes.services} element={<ServicesHubTransition />} />
                <Route path={`${routes.services}/:slug`} element={<ServiceDetailTransition />} />
                <Route path={routes.articles} element={<ArticlesHubTransition />} />
                <Route path={`${routes.articles}/:slug`} element={<ArticleDetailTransition />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </>
      )}
    </>
  )
}

const App = () => {
  return (
    <>
      <LanguageProvider>
        <StateProvider>
          <CursorProvider>
            <UpCommingAlert />
            <Cursor />
            <Menu />
            <Page />
          </CursorProvider>
        </StateProvider>
      </LanguageProvider>
    </>
  )
}

export default App
