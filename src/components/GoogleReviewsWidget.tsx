import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useCarousel } from '../hooks/useCarousel'
import { EASE_OUT_SOFT } from './FadeIn'
import GoogleLogo from './GoogleLogo'

interface GoogleReview {
  name: string
  text: string
}

interface GoogleReviewsWidgetProps {
  reviews: GoogleReview[]
  rating?: string
  total?: number
}

const GOLD = '#FBBC05'
const G_BLUE = '#4285F4'

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

const AVATAR_COLORS = ['#4285F4', '#EA4335', '#34A853', '#FBBC05']

export default function GoogleReviewsWidget({ reviews, rating = '5.0', total = 16 }: GoogleReviewsWidgetProps) {
  const { index, direction, goTo } = useCarousel(reviews.length)
  const current = reviews[index]
  const reduceMotion = useReducedMotion()

  return (
    <div className="h-full rounded-xl border border-dark/10 bg-white overflow-hidden shadow-soft transition-shadow duration-[400ms] ease-inout-soft hover:shadow-lift">
      <div className="flex items-center justify-between gap-3 px-7 py-5 border-b border-dark/10">
        <div className="flex items-center gap-2">
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
            <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 18.9 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
            <path fill="#4CAF50" d="M24 44c5.5 0 10.5-2.1 14.3-5.6l-6.6-5.6C29.6 34.7 26.9 36 24 36c-5.3 0-9.6-3.1-11.3-7.6l-6.6 5.1C9.6 39.7 16.3 44 24 44z" />
            <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.9 2.6-2.6 4.8-4.8 6.3l6.6 5.6C40.9 36.6 44 30.9 44 24c0-1.3-.1-2.7-.4-3.5z" />
          </svg>
          <GoogleLogo className="text-base" />
        </div>
        <a
          href="https://www.google.com/search?q=Βολωνάκη+Ευαγγελία+διαιτολόγος+Ηράκλειο"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-semibold px-3.5 py-1.5 rounded-full border border-dark/15 text-mid transition-[color,border-color,transform] duration-250 ease-inout-soft hover:border-dark/30 hover:text-dark hover:-translate-y-px"
        >
          Δες κριτικές
        </a>
      </div>

      <div className="px-7 pt-6">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl font-bold text-dark">{rating}</span>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} size={14} style={{ fill: GOLD, color: GOLD }} />
            ))}
          </div>
        </div>
        <p className="text-xs text-mid mt-1.5">{total} κριτικές Google</p>
      </div>

      <div className="relative px-7 py-6 min-h-[150px]">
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
              <div className="flex items-center gap-2.5">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0"
                  style={{ backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
                >
                  {initials(current.name)}
                </span>
                <div>
                  <p className="font-semibold text-dark text-sm">{current.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} size={11} style={{ fill: GOLD, color: GOLD }} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mt-3.5 text-mid text-sm leading-[1.75]">{current.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-between px-7 pb-6">
        <button
          onClick={() => goTo(index - 1, -1)}
          aria-label="Προηγούμενη κριτική"
          className="w-8 h-8 flex items-center justify-center rounded-full border border-dark/10 text-mid transition-[color,border-color,transform,box-shadow] duration-250 ease-inout-soft hover:text-dark hover:border-dark/30 hover:-translate-y-px hover:shadow-soft active:translate-y-0"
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
              className="p-2 group"
            >
              <span
                className="block h-1.5 rounded-full transition-[width,background-color] duration-[400ms] ease-out-soft"
                style={{
                  width: i === index ? '1rem' : '0.375rem',
                  backgroundColor: i === index ? G_BLUE : '#D8DBE0',
                }}
              />
            </button>
          ))}
        </div>

        <button
          onClick={() => goTo(index + 1, 1)}
          aria-label="Επόμενη κριτική"
          className="w-8 h-8 flex items-center justify-center rounded-full border border-dark/10 text-mid transition-[color,border-color,transform,box-shadow] duration-250 ease-inout-soft hover:text-dark hover:border-dark/30 hover:-translate-y-px hover:shadow-soft active:translate-y-0"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
