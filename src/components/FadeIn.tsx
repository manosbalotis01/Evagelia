import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface FadeInProps {
  children: ReactNode
  delay?: number
  className?: string
  /** Vertical travel in px. Lower it for small or dense elements. */
  y?: number
}

/** Shared decelerating curve — fast start, long soft settle. */
export const EASE_OUT_SOFT = [0.22, 1, 0.36, 1] as const

export default function FadeIn({ children, delay = 0, className, y = 20 }: FadeInProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      // Triggers a little before the element is fully in view, so content
      // has settled by the time the reader's eye arrives.
      viewport={{ once: true, amount: 0.15, margin: '0px 0px -80px 0px' }}
      transition={{
        duration: reduceMotion ? 0 : 0.7,
        delay: reduceMotion ? 0 : delay,
        ease: EASE_OUT_SOFT,
      }}
    >
      {children}
    </motion.div>
  )
}
