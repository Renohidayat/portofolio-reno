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
import { HomeTransition } from 'pages/home'
import { SummaryTransition } from 'pages/summary'
import React, { Suspense, lazy, useContext, useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

const ServicesHub = lazy(() => import('pages/services').then((m) => ({ default: m.ServicesHub })))
const ServiceDetail = lazy(() => import('pages/services').then((m) => ({ default: m.ServiceDetail })))
const ArticlesHub = lazy(() => import('pages/articles').then((m) => ({ default: m.ArticlesHub })))
const ArticleDetail = lazy(() => import('pages/articles').then((m) => ({ default: m.ArticleDetail })))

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

  useEffect(() => {
    setTimeout(() => {
      window.scrollTo(0, 0)
    }, 1000)
  }, [location.pathname])

  // Dynamic Page-Level SEO (Title, Description, Canonical URL, OG Title)
  useEffect(() => {
    let title = 'M. Reno Hidayat — Full Stack Engineer & Informatics Graduate'
    let description =
      'Portofolio resmi M. Reno Hidayat, S.Kom. — Full Stack Engineer & Lulusan Informatika Universitas Sebelas April. Mengembangkan aplikasi web, mobile (Flutter), sistem backend, dan AI.'
    let canonical = 'https://renohidayat.my.id/'

    const seoPageMeta = getPageMetaByPath(location.pathname)
    if (seoPageMeta) {
      title = seoPageMeta.title
      description = seoPageMeta.description
      canonical = seoPageMeta.canonical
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
    setMetaContent('meta[name="twitter:title"]', title)
    setMetaContent('meta[name="twitter:description"]', description)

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
        <AnimatePresence mode="wait">
          <React.Fragment key={location.pathname}>
            <TopNav />
            <Suspense fallback={<div className="min-h-screen w-screen bg-primary" />}>
              <Routes location={location} key={location.pathname}>
                <Route index element={<HomeTransition />} />
                <Route path={routes.about} element={<AboutTransition />} />
                <Route path={routes.summary} element={<SummaryTransition />} />
                <Route path={routes.services} element={<ServicesHub />} />
                <Route path={`${routes.services}/:slug`} element={<ServiceDetail />} />
                <Route path={routes.articles} element={<ArticlesHub />} />
                <Route path={`${routes.articles}/:slug`} element={<ArticleDetail />} />
              </Routes>
            </Suspense>
          </React.Fragment>
        </AnimatePresence>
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
