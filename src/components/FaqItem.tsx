import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { EASE_OUT_SOFT } from './FadeIn'

interface FaqItemProps {
  question: string
  answer: string
}

export default function FaqItem({ question, answer }: FaqItemProps) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  return (
    <div
      className={`border-t transition-colors duration-250 ease-inout-soft ${
        open ? 'border-dark/20' : 'border-dark/10'
      }`}
    >
      <button
        // Padding sits on the button so the whole row is a comfortable target.
        className="w-full flex justify-between items-center text-left gap-4 py-5 group"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span
          className={`font-semibold text-sm leading-snug transition-colors duration-250 ease-inout-soft ${
            open ? 'text-fuchsia' : 'text-dark group-hover:text-fuchsia'
          }`}
        >
          {question}
        </span>
        <span
          className={`text-lg font-light shrink-0 transition-[transform,color] duration-[350ms] ease-out-soft ${
            open ? 'rotate-[135deg] text-fuchsia' : 'text-green group-hover:rotate-90'
          }`}
        >
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: reduceMotion ? 0 : 0.4, ease: EASE_OUT_SOFT },
              // Copy fades slightly behind the height so it never flashes
              // at the wrong size while opening.
              opacity: { duration: reduceMotion ? 0 : 0.3, delay: open ? 0.1 : 0 },
            }}
            className="overflow-hidden"
          >
            <p className="pb-5 pr-8 text-mid text-sm leading-[1.75]">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
