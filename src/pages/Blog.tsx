import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import AccentLine from '../components/AccentLine'
import { blogPosts, categories } from '../data/blogPosts'

export default function Blog() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Όλα')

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

      <section className="py-16 md:py-20">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <p className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3">Blog</p>
          <AccentLine align="center" className="mb-5" />
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark">Άρθρα & Συμβουλές</h1>
          <p className="mt-4 text-mid">Χρήσιμες πληροφορίες για μια πιο υγιεινή καθημερινότητα.</p>
        </FadeIn>
      </section>

      <section className="bg-green-light/20 border-t border-dark/10 py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 md:px-6 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Αναζήτηση άρθρων..."
            className="w-full md:w-72 border-b border-dark/20 px-1 py-2 bg-transparent focus:outline-none focus:border-fuchsia text-sm"
          />
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`font-medium transition-colors ${
                  category === c ? 'text-fuchsia' : 'text-mid hover:text-fuchsia'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 md:px-6 mt-12 grid md:grid-cols-3 gap-x-10 gap-y-12">
          {filtered.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.06}>
              <Link to={`/blog/${post.slug}`} className="block border-t border-dark/10 pt-6 group">
                <span className={`text-xs font-semibold uppercase tracking-wide ${i % 2 === 0 ? 'text-green' : 'text-fuchsia'}`}>
                  {post.category}
                </span>
                <h2 className="mt-3 font-serif text-xl font-semibold text-dark group-hover:text-fuchsia transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-mid text-sm leading-relaxed">{post.excerpt}</p>
                <span className="mt-4 inline-block text-dark text-sm font-semibold border-b border-dark/30 pb-0.5 group-hover:border-fuchsia group-hover:text-fuchsia transition-colors">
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
