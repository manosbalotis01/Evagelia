import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useCarousel } from '../hooks/useCarousel'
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

  return (
    <div className="rounded-xl border border-[#0039D8]/15 bg-white overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-6 py-4 bg-[#0039D8]/5 border-b border-[#0039D8]/10">
        <img src={doctoranytimeLogo} alt="Doctoranytime" loading="lazy" className="h-7 w-auto" />
        <a
          href="https://www.doctoranytime.gr"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
          style={{ backgroundColor: DA_BLUE }}
        >
          Δες προφίλ
        </a>
      </div>

      <div className="px-6 pt-5">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold" style={{ color: DA_BLUE }}>
            {score}
          </span>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} size={14} style={{ fill: DA_ORANGE, color: DA_ORANGE }} />
            ))}
          </div>
        </div>
        <p className="text-xs text-mid mt-1">{total} αξιολογήσεις ασθενών</p>
      </div>

      <div className="relative px-6 py-5 min-h-[140px]">
        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -30 : 30 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={12} style={{ fill: DA_ORANGE, color: DA_ORANGE }} />
                ))}
              </div>
              <p className="mt-3 text-mid text-sm leading-relaxed italic">“{current.text}”</p>
              <p className="mt-3 font-semibold text-dark text-sm">{current.name}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-between px-6 pb-5">
        <button
          onClick={() => goTo(index - 1, -1)}
          aria-label="Προηγούμενη κριτική"
          className="w-8 h-8 flex items-center justify-center rounded-full border border-dark/10 text-mid transition-colors"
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

        <div className="flex gap-1.5">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Κριτική ${i + 1}`}
              className="w-1.5 h-1.5 rounded-full transition-colors"
              style={{ backgroundColor: i === index ? DA_BLUE : '#E5E7EB' }}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(index + 1, 1)}
          aria-label="Επόμενη κριτική"
          className="w-8 h-8 flex items-center justify-center rounded-full border border-dark/10 text-mid transition-colors"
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
