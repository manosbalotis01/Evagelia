import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Η σελίδα δεν βρέθηκε" description="Η σελίδα που αναζητήσατε δεν βρέθηκε." path="/404" />
      <section className="max-w-2xl mx-auto px-4 md:px-6 py-24 text-center">
        <h1 className="font-serif text-5xl font-semibold text-dark">404</h1>
        <p className="mt-4 text-mid">Η σελίδα που αναζητήσατε δεν βρέθηκε.</p>
        <Link to="/" className="mt-6 inline-block bg-fuchsia text-white text-sm font-semibold px-7 py-3 rounded-sm hover:bg-dark transition-colors">
          Πίσω στην Αρχική
        </Link>
      </section>
    </>
  )
}
