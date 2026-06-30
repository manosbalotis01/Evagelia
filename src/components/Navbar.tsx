import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur-sm transition-shadow ${
        scrolled ? 'border-b border-dark/10' : 'border-b border-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-6 py-4">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="flex flex-col gap-0.5">
            <span className="w-2.5 h-2.5 bg-green rounded-full" />
            <span className="w-2.5 h-2.5 bg-fuchsia rounded-full" />
          </span>
          <span className="font-serif text-xl md:text-2xl font-semibold text-dark tracking-wide">
            Βολωνάκη Ευαγγελία
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium tracking-wide transition-colors hover:text-fuchsia ${
                  isActive ? 'text-fuchsia' : 'text-mid'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="border border-fuchsia text-fuchsia text-sm font-semibold px-5 py-2 rounded-sm hover:bg-fuchsia hover:text-white transition-colors"
          >
            Ραντεβού
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-dark"
          aria-label="Άνοιγμα μενού"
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

      {open && (
        <div className="md:hidden bg-white border-t border-dark/10 px-4 py-5 flex flex-col gap-5">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-medium ${isActive ? 'text-fuchsia' : 'text-mid'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="border border-fuchsia text-fuchsia text-sm font-semibold px-5 py-2.5 rounded-sm text-center"
          >
            Ραντεβού
          </Link>
        </div>
      )}
    </header>
  )
}
