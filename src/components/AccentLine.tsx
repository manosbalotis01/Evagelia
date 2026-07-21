import { motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT_SOFT } from './FadeIn'

interface AccentLineProps {
  className?: string
  align?: 'left' | 'center'
}

export default function AccentLine({ className = '', align = 'left' }: AccentLineProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={`flex h-[3px] w-10 ${align === 'center' ? 'mx-auto' : ''} ${className}`}
      initial={reduceMotion ? { opacity: 1 } : { scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      // Draws out from the side it is anchored to.
      style={{ transformOrigin: align === 'center' ? 'center' : 'left' }}
      transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.1, ease: EASE_OUT_SOFT }}
    >
      <span className="w-1/2 bg-green" />
      <span className="w-1/2 bg-fuchsia" />
    </motion.div>
  )
}
