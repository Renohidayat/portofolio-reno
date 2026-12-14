// import WithCursorElement from 'components/common/with-cursor-element'
import Magnet from 'components/effect/magnet'
import { motion } from 'framer-motion'
import { easeDefault } from 'lib/utils'
import { AiOutlineArrowRight } from 'react-icons/ai'
import { GrGithub, GrInstagram, GrLinkedin } from 'react-icons/gr'
import { MdEmail } from 'react-icons/md'
import { StateContext } from 'context/state'
import { useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BLUR_HOVER_LINK } from '.'
import StaggerSlideElementMenu from './stagger-slide-element-menu'

export default function MenuFooter() {
  const { setState } = useContext(StateContext)
  const location = useLocation()
  const navigate = useNavigate()

  const closeMenu = () => setState?.((prev) => ({ ...prev, menuShow: false }))
  const onClickLink = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    closeMenu()
    if (location.pathname === to) return
    setTimeout(() => {
      navigate({ pathname: to, search: location.search })
    }, 950)
  }

  return (
    <div className={`relative w-full shrink-0 ${BLUR_HOVER_LINK}`}>
      <div className="mb-3 flex flex-wrap gap-x-6 gap-y-1 font-poppins text-sm text-primary md:text-base">
        <Link to="/layanan" onClick={onClickLink('/layanan')} className="underline-offset-4 hover:underline">
          Layanan
        </Link>
        <Link to="/artikel" onClick={onClickLink('/artikel')} className="underline-offset-4 hover:underline">
          Artikel &amp; Studi Kasus
        </Link>
      </div>
      <motion.div
        whileInView={{ width: '100%' }}
        initial={{ width: 0 }}
        transition={{ delay: 0.6, ease: easeDefault, duration: 1 }}
        viewport={{ amount: 'all' }}
        className="h-[3px] bg-primary md:h-[6px]"
      />
      <StaggerSlideElementMenu
        startDelay={1}
        className="mb-10 font-display text-3xl font-semibold leading-[1.2] md:mb-0 md:text-5xl lg:text-7xl"
        tag="h2"
      >
        M. RENO HIDAYAT
      </StaggerSlideElementMenu>
      <div className="mb-10 flex flex-col gap-2 md:hidden">
        <Link to="https://www.linkedin.com/in/renohidayat" target="_blank" className="flex items-end gap-2">
          <GrLinkedin className="mt-1 text-xl text-primary" />
          <span className="font-poppins font-light underline">LinkedIn</span>
        </Link>
        <Link to="https://github.com/Renohidayat" target="_blank" className="flex items-end gap-2">
          <GrGithub className="text-xl !text-primary" />
          <span className="font-poppins font-light underline">Github</span>
        </Link>
        <Link to="https://www.instagram.com/renohidayt/" target="_blank" className="flex items-end gap-2">
          <GrInstagram className="text-xl !text-primary" />
          <span className="font-poppins font-light underline">Instagram</span>
        </Link>
        <a href="mailto:hidayatreno085@gmail.com" className="flex items-end gap-2">
          <MdEmail className="text-xl !text-primary" />
          <span className="font-poppins font-light underline">hidayatreno085@gmail.com</span>
        </a>
      </div>
      <StaggerSlideElementMenu
        startDelay={1.2}
        className="hidden w-fit origin-bottom items-baseline gap-x-10 bg-primary px-3 pb-2 pt-3 md:flex"
        tag="div"
      >
        <Link to="https://www.linkedin.com/in/renohidayat" target="_blank" className="flex items-baseline" title="LinkedIn">
          <GrLinkedin className="mt-1 text-xl text-white" />
        </Link>
        <Link to="https://github.com/Renohidayat" target="_blank" className="flex items-baseline" title="GitHub">
          <GrGithub className="text-xl !text-white" />
        </Link>
        <Link to="https://www.instagram.com/renohidayt/" target="_blank" className="flex items-baseline" title="Instagram">
          <GrInstagram className="text-xl !text-white" />
        </Link>
        <a href="mailto:hidayatreno085@gmail.com" className="flex items-baseline" title="Email">
          <MdEmail className="text-xl !text-white" />
        </a>
      </StaggerSlideElementMenu>
      <Magnet className="absolute bottom-0 right-0 hidden md:block" strength={10}>
        <motion.div
          whileInView={{ width: '100px' }}
          viewport={{ amount: 'all' }}
          initial={{ width: 0 }}
          transition={{ duration: 1, ease: easeDefault }}
          className="flex h-[100px] items-center justify-center bg-secondary"
        >
          <Magnet>
            <AiOutlineArrowRight className="text-9xl text-primary" />
          </Magnet>
        </motion.div>
      </Magnet>
    </div>
  )
}
