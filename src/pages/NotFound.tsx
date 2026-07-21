import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="Η σελίδα δεν βρέθηκε" description="Η σελίδα που αναζητήσατε δεν βρέθηκε." path="/404" />
      <section className="max-w-2xl mx-auto px-4 md:px-6 py-28 md:py-32 text-center">
        <h1 className="font-serif text-5xl font-semibold text-dark tracking-display">404</h1>
        <p className="mt-5 text-mid leading-[1.75]">Η σελίδα που αναζητήσατε δεν βρέθηκε.</p>
        <Link to="/" className="btn-primary mt-8">
          Πίσω στην Αρχική
        </Link>
      </section>
    </>
  )
}
