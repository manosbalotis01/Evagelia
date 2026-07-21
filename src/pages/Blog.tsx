import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import FadeIn, { EASE_OUT_SOFT } from '../components/FadeIn'
import AccentLine from '../components/AccentLine'
import { blogPosts, categories } from '../data/blogPosts'

export default function Blog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Όλα')
  const reduceMotion = useReducedMotion()

  const filtered = blogPosts.filter((p) => {
    const matchesCategory = category === 'Όλα' || p.category === category
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <SEO
        title="Άρθρα & Συμβουλές"
        description="Συμβουλές διατροφής, απώλειας βάρους, κλινικής & αθλητικής διατροφής και υγιεινές συνταγές από την Βολωνάκη Ευαγγελία."
        path="/blog"
      />

      <section className="pt-20 md:pt-24 pb-16 md:pb-20">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <p className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3">Blog</p>
          <AccentLine align="center" className="mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark leading-[1.1] tracking-display">
            Άρθρα & Συμβουλές
          </h1>
          <p className="mt-5 text-mid leading-[1.75]">Χρήσιμες πληροφορίες για μια πιο υγιεινή καθημερινότητα.</p>
        </FadeIn>
      </section>

      <section className="bg-green-light/20 border-t border-dark/10 py-14 md:py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6 flex flex-col md:flex-row gap-6 md:gap-4 md:items-center md:justify-between">
          {/* Resting rule stays hairline; an accent rule wipes in on focus. */}
          <div className="relative w-full md:w-72 group">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Αναζήτηση άρθρων..."
              aria-label="Αναζήτηση άρθρων"
              className="peer w-full border-b border-dark/20 px-1 py-2.5 bg-transparent focus:outline-none text-sm transition-colors duration-250 ease-inout-soft placeholder:text-mid/60 hover:border-dark/35"
            />
            <span className="pointer-events-none absolute left-0 bottom-0 h-px w-full origin-left scale-x-0 bg-fuchsia transition-transform duration-[400ms] ease-out-soft peer-focus:scale-x-100" />
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`relative py-1 font-medium transition-colors duration-250 ease-inout-soft ${
                  category === c ? 'text-fuchsia' : 'text-mid hover:text-fuchsia'
                }`}
              >
                {c}
                {category === c && (
                  <motion.span
                    layoutId={reduceMotion ? undefined : 'blog-category-indicator'}
                    className="absolute left-0 right-0 -bottom-0.5 h-px bg-fuchsia"
                    transition={{ duration: 0.35, ease: EASE_OUT_SOFT }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 mt-14 grid md:grid-cols-3 gap-x-10 gap-y-14">
          {filtered.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.06}>
              <Link
                to={`/blog/${post.slug}`}
                className="group block border-t border-dark/10 pt-6 transition-[transform,border-color] duration-250 ease-inout-soft hover:-translate-y-1 hover:border-fuchsia/40"
              >
                <span
                  className={`text-xs font-semibold uppercase tracking-wide transition-colors duration-250 ease-inout-soft ${
                    i % 2 === 0 ? 'text-green' : 'text-fuchsia'
                  }`}
                >
                  {post.category}
                </span>
                <h2 className="mt-3 font-serif text-xl font-semibold text-dark leading-snug transition-colors duration-250 ease-inout-soft group-hover:text-fuchsia">
                  {post.title}
                </h2>
                <p className="mt-2.5 text-mid text-sm leading-[1.7]">{post.excerpt}</p>
                <span className="mt-5 inline-block text-dark text-sm font-semibold border-b border-dark/30 pb-0.5 transition-colors duration-250 ease-inout-soft group-hover:border-fuchsia group-hover:text-fuchsia">
                  Διαβάστε περισσότερα
                </span>
              </Link>
            </FadeIn>
          ))}
          {filtered.length === 0 && (
            <p className="text-mid col-span-full text-center">Δεν βρέθηκαν άρθρα.</p>
          )}
        </div>
      </section>
    </>
  )
}
