import { ReactLenis } from '@studio-freight/react-lenis'
import { StateContext } from 'context/state'
import { motion } from 'framer-motion'
import { easeDefault } from 'lib/utils'
import React, { useContext } from 'react'

export interface PageProps {
  asPreview?: boolean
}

const withTransition = (Component: React.ComponentType<PageProps>) => {
  const NewComp = (props: PageProps) => {
    const { state } = useContext(StateContext)
    return (
      <ReactLenis root options={state?.lenisOptions}>
        <Component {...props} />
        <motion.div
          className="slide-out pointer-events-none z-[90] flex items-center justify-center bg-white"
          style={{ willChange: 'transform' }}
          initial={{ y: '0%' }}
          animate={{ y: '-100%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: easeDefault }}
        >
          <p aria-hidden="true" className="m-0 font-display text-3xl text-primary md:text-6xl">
            M. Reno Hidayat
          </p>
        </motion.div>
        <motion.div
          className="slide-in pointer-events-none z-[90] flex items-center justify-center bg-white"
          style={{ willChange: 'transform' }}
          initial={{ y: '100%' }}
          animate={{ y: '100%' }}
          exit={{ y: '0%' }}
          transition={{ duration: 0.85, ease: easeDefault }}
        >
          <p aria-hidden="true" className="m-0 font-display text-3xl text-primary md:text-6xl">
            M. Reno Hidayat
          </p>
        </motion.div>
      </ReactLenis>
    )
  }
  return NewComp
}

export default withTransition
