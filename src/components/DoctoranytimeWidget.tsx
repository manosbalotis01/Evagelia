import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useCarousel } from '../hooks/useCarousel'
import { EASE_OUT_SOFT } from './FadeIn'
import doctoranytimeLogo from '../assets/logo-rebranding.svg'

interface DoctoranytimeReview {
  name: string
  text: string
}

interface DoctoranytimeWidgetProps {
  reviews: DoctoranytimeReview[]
  score?: string
  total?: number
}

const DA_BLUE = '#0039D8'
const DA_ORANGE = '#EE5A29'

export default function DoctoranytimeWidget({ reviews, score = '10/10', total = 20 }: DoctoranytimeWidgetProps) {
  const { index, direction, goTo } = useCarousel(reviews.length)
  const current = reviews[index]
  const reduceMotion = useReducedMotion()

  return (
    <div className="h-full rounded-xl border border-[#0039D8]/15 bg-white overflow-hidden shadow-soft transition-shadow duration-[400ms] ease-inout-soft hover:shadow-lift">
      <div className="flex items-center justify-between gap-3 px-7 py-5 bg-[#0039D8]/5 border-b border-[#0039D8]/10">
        <img src={doctoranytimeLogo} alt="Doctoranytime" loading="lazy" decoding="async" className="h-7 w-auto" />
        <a
          href="https://www.doctoranytime.gr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold px-3.5 py-1.5 rounded-full text-white transition-[transform,box-shadow] duration-250 ease-inout-soft hover:-translate-y-px hover:shadow-soft"
          style={{ backgroundColor: DA_BLUE }}
        >
          Δες προφίλ
        </a>
      </div>

      <div className="px-7 pt-6">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl font-bold" style={{ color: DA_BLUE }}>
            {score}
          </span>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} size={14} style={{ fill: DA_ORANGE, color: DA_ORANGE }} />
            ))}
          </div>
        </div>
        <p className="text-xs text-mid mt-1.5">{total} αξιολογήσεις ασθενών</p>
      </div>

      <div className="relative px-7 py-6 min-h-[140px]">
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              // Shorter travel than a typical slider — the card should
              // settle, not swipe.
              initial={{ opacity: 0, x: reduceMotion ? 0 : direction > 0 ? 16 : -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : direction > 0 ? -16 : 16 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: EASE_OUT_SOFT }}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={12} style={{ fill: DA_ORANGE, color: DA_ORANGE }} />
                ))}
              </div>
              <p className="mt-3.5 text-mid text-sm leading-[1.75] italic">“{current.text}”</p>
              <p className="mt-3.5 font-semibold text-dark text-sm">{current.name}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-between px-7 pb-6">
        <button
          onClick={() => goTo(index - 1, -1)}
          aria-label="Προηγούμενη κριτική"
          className="w-8 h-8 flex items-center justify-center rounded-full border border-dark/10 text-mid transition-[color,border-color,transform,box-shadow] duration-250 ease-inout-soft hover:-translate-y-px hover:shadow-soft active:translate-y-0"
          onMouseEnter={(e) => {
            e.currentTarget.style.color = DA_BLUE
            e.currentTarget.style.borderColor = DA_BLUE
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = ''
            e.currentTarget.style.borderColor = ''
          }}
        >
          <ChevronLeft size={16} />
        </button>

        <div className="flex items-center gap-0.5">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Κριτική ${i + 1}`}
              aria-current={i === index}
              // Dot stays small; the padding gives it a real tap target.
              className="p-2"
            >
              <span
                className="block h-1.5 rounded-full transition-[width,background-color] duration-[400ms] ease-out-soft"
                style={{
                  width: i === index ? '1rem' : '0.375rem',
                  backgroundColor: i === index ? DA_BLUE : '#D8DBE0',
                }}
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => goTo(index + 1, 1)}
          aria-label="Επόμενη κριτική"
          className="w-8 h-8 flex items-center justify-center rounded-full border border-dark/10 text-mid transition-[color,border-color,transform,box-shadow] duration-250 ease-inout-soft hover:-translate-y-px hover:shadow-soft active:translate-y-0"
          onMouseEnter={(e) => {
            e.currentTarget.style.color = DA_ORANGE
            e.currentTarget.style.borderColor = DA_ORANGE
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = ''
            e.currentTarget.style.borderColor = ''
          }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
