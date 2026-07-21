import { useParams, Link, Navigate } from 'react-router-dom'
import { useState } from 'react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import { blogPosts } from '../data/blogPosts'

const SITE_URL = 'https://www.volonaki-diaitologos.gr'

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)
  const [copied, setCopied] = useState(false)

  if (!post) return <Navigate to="/blog" replace />

  const postUrl = `${SITE_URL}/blog/${post.slug}`

  const shareWhatsApp = () => {
    window.open(`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + postUrl)}`, '_blank')
  }

  const shareFacebook = () => {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(postUrl)}`, '_blank')
  }

  const copyLink = async () => {
    await navigator.clipboard.writeText(postUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      <SEO title={post.title} description={post.excerpt} path={`/blog/${post.slug}`} />

      <section className="max-w-2xl mx-auto px-4 md:px-6 py-20 md:py-24">
        <FadeIn>
          <Link
            to="/blog"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-mid transition-colors duration-250 ease-inout-soft hover:text-green"
          >
            <span
              aria-hidden="true"
              className="transition-transform duration-250 ease-inout-soft group-hover:-translate-x-1"
            >
              ←
            </span>
            Πίσω στο Blog
          </Link>
          <p className="block mt-10 text-xs font-semibold text-green uppercase tracking-wide">
            {post.category}
          </p>
          <h1 className="mt-3 font-serif text-3xl md:text-4xl font-semibold text-dark leading-[1.15] tracking-display">
            {post.title}
          </h1>
          {/* Article measure and leading tuned for sustained reading. */}
          <div className="mt-10 space-y-6 text-mid leading-[1.85] border-t border-dark/10 pt-10">
            {post.content.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {/* Share Section */}
          <div className="mt-12 border-t border-dark/10 pt-8 flex items-center gap-5 flex-wrap">
            <span className="text-sm font-semibold text-dark">Κοινοποίηση:</span>

            {/* WhatsApp */}
            <button
              onClick={shareWhatsApp}
              className="group flex items-center gap-2 text-sm font-semibold text-mid transition-colors duration-250 ease-inout-soft hover:text-green"
            >
              <svg className="w-5 h-5 transition-transform duration-250 ease-inout-soft group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.122.554 4.118 1.526 5.847L.057 23.547a.5.5 0 0 0 .609.61l5.857-1.53A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22a9.944 9.944 0 0 1-5.127-1.416l-.368-.218-3.813.997 1.013-3.7-.24-.381A9.944 9.944 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              WhatsApp
            </button>

            {/* Facebook */}
            <button
              onClick={shareFacebook}
              className="group flex items-center gap-2 text-sm font-semibold text-mid transition-colors duration-250 ease-inout-soft hover:text-green"
            >
              <svg className="w-5 h-5 transition-transform duration-250 ease-inout-soft group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
              </svg>
              Facebook
            </button>

            {/* Copy Link */}
            <button
              onClick={copyLink}
              className="group flex items-center gap-2 text-sm font-semibold text-mid transition-colors duration-250 ease-inout-soft hover:text-green"
            >
              <svg className="w-5 h-5 transition-transform duration-250 ease-inout-soft group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
              {copied ? 'Αντιγράφηκε!' : 'Αντιγραφή συνδέσμου'}
            </button>
          </div>

          <div className="mt-12 border-t border-dark/10 pt-12 text-center">
            <p className="font-semibold text-dark">Θέλετε εξατομικευμένη καθοδήγηση;</p>
            <Link to="/contact" className="btn-primary mt-6">
              Κλείστε ραντεβού
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}