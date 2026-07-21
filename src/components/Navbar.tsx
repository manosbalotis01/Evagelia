import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EASE_OUT_SOFT } from './FadeIn'

const links = [
  { to: '/', label: 'Αρχική' },
  { to: '/about', label: 'Σχετικά' },
  { to: '/services', label: 'Υπηρεσίες' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Επικοινωνία' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-inout-soft ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md backdrop-saturate-150 border-b border-dark/10 shadow-soft'
          : 'bg-white/95 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav
        className={`max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 transition-[padding] duration-500 ease-inout-soft ${
          scrolled ? 'py-3' : 'py-4'
        }`}
      >
        <Link to="/" className="flex items-center gap-2 group" onClick={() => setOpen(false)}>
          <span className="flex flex-col gap-0.5">
            <span className="w-2.5 h-2.5 bg-green rounded-full transition-transform duration-250 ease-inout-soft group-hover:-translate-y-px" />
            <span className="w-2.5 h-2.5 bg-fuchsia rounded-full transition-transform duration-250 ease-inout-soft group-hover:translate-y-px" />
          </span>
          <span className="font-serif text-xl md:text-2xl font-semibold text-dark tracking-wide transition-colors duration-250 ease-inout-soft">
            Βολωνάκη Ευαγγελία
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium tracking-wide transition-colors duration-250 ease-inout-soft hover:text-fuchsia ${
                  isActive ? 'text-fuchsia' : 'text-mid'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {/* Single indicator that glides between items as the route changes. */}
                  {isActive && (
                    <motion.span
                      layoutId={reduceMotion ? undefined : 'nav-indicator'}
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-fuchsia"
                      transition={{ duration: 0.4, ease: EASE_OUT_SOFT }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
          <Link to="/contact" className="btn-outline">
            Ραντεβού
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-dark transition-colors duration-250 ease-inout-soft hover:text-fuchsia"
          aria-label="Άνοιγμα μενού"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE_OUT_SOFT }}
            className="md:hidden overflow-hidden bg-white border-t border-dark/10"
          >
            <div className="px-4 py-5 flex flex-col gap-5">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors duration-250 ease-inout-soft ${
                      isActive ? 'text-fuchsia' : 'text-mid'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="btn-outline py-2.5 text-center"
              >
                Ραντεβού
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
