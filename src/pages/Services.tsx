import { Link } from 'react-router-dom'
import { Scale, Stethoscope, Activity, Baby, Users, ArrowDownWideNarrow } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import FaqItem from '../components/FaqItem'
import AccentLine from '../components/AccentLine'

const services = [
    {
    title: 'Απώλεια Βάρους',
    icon: ArrowDownWideNarrow ,
    desc: 'Εξατομικευμένο πλάνο για απώλεια βάρους, χωρίς αυστηρές δίαιτες. Στόχος είναι μόνιμη αλλαγή συνηθειών.',
  },
  {
    title: 'Διαχείριση Βάρους',
    icon: Scale,
    desc: 'Εξατομικευμένο πλάνο για απώλεια, αύξηση ή συντήρηση βάρους.',
  },
  {
    title: 'Κλινική Διατροφή',
    icon: Stethoscope,
    desc: 'Διατροφική υποστήριξη για διαβήτη, χοληστερίνη, υπέρταση και άλλες χρόνιες παθήσεις, πάντα σε συνεργασία με τον θεράποντα ιατρό σας.',
  },
  {
    title: 'Αθλητική Διατροφή',
    icon: Activity,
    desc: 'Σχεδιασμός διατροφικού πλάνου για βελτίωση αθλητικής απόδοσης, ταχύτερη αποκατάσταση και βέλτιστη σύσταση σώματος.',
  },
  {
    title: 'Διατροφή Εγκυμοσύνης & Θηλασμού',
    icon: Baby,
    desc: 'Ασφαλής και ισορροπημένη διατροφική καθοδήγηση για την περίοδο της εγκυμοσύνης και του θηλασμού, με στόχο την υγεία μητέρας και παιδιού.',
  },
  {
    title: 'Παιδική & Εφηβική Διατροφή',
    icon: Users,
    desc: 'Διατροφικές συμβουλές για σωστή ανάπτυξη και υγιεινές συνήθειες από την παιδική έως την εφηβική ηλικία.',
  },
]

const faqs = [
  {
    q: 'Πόσο διαρκεί ένα πρώτο ραντεβού;',
    a: 'Το πρώτο ραντεβού διαρκεί συνήθως 45-60 λεπτά και περιλαμβάνει πλήρη διατροφική και σωματομετρική αξιολόγηση.',
  },
  {
    q: 'Χρειάζεται παραπεμπτικό από γιατρό;',
    a: 'Όχι απαραίτητα, αλλά σε περιπτώσεις κλινικής διατροφής συνεργαζόμαστε με τον θεράποντα ιατρό σας για βέλτιστα αποτελέσματα.',
  },
  {
    q: 'Πόσο συχνά γίνονται οι επανεξετάσεις;',
    a: 'Συνήθως κάθε 2-3 εβδομάδες, ανάλογα με τον στόχο και την πορεία σας.',
  },
  {
    q: 'Προσφέρονται online συνεδρίες;',
    a: 'Ναι, προσφέρονται online συνεδρίες μέσω βιντεοκλήσης για όσους δεν μπορούν να επισκεφθούν το γραφείο.',
  },
  {
    q: 'Τα πλάνα είναι αυστηρές δίαιτες;',
    a: 'Όχι. Τα πλάνα σχεδιάζονται ώστε να ταιριάζουν στην καθημερινότητά σας, χωρίς αυστηρές απαγορεύσεις.',
  },
  {
    q: 'Πώς κλείνω ραντεβού;',
    a: 'Μπορείτε να επικοινωνήσετε τηλεφωνικά, μέσω της φόρμας επικοινωνίας ή μέσω του Doctoranytime.',
  },
]

export default function Services() {
  return (
    <>
      <SEO
        title="Υπηρεσίες"
        description="Διαχείριση Βάρους, Κλινική Διατροφή, Αθλητική Διατροφή, Διατροφή Εγκυμοσύνης και Παιδική Διατροφή από την Βολωνάκη Ευαγγελία στο Ηράκλειο."
        path="/services"
      />

      <section className="py-16 md:py-20">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <p className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3">Υπηρεσίες</p>
          <AccentLine align="center" className="mb-5" />
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark">Πώς μπορώ να σε βοηθήσω</h1>
          <p className="mt-4 text-mid">
            Εξατομικευμένη διατροφική υποστήριξη για κάθε ανάγκη και κάθε ηλικία.
          </p>
        </FadeIn>
      </section>

      <section className="border-t border-dark/10 max-w-5xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-x-12 gap-y-12">
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <div className="border-t border-dark/10 pt-7">
                <s.icon size={26} strokeWidth={1.5} className={i % 2 === 0 ? 'text-green' : 'text-fuchsia'} />
                <h2 className="mt-4 font-serif text-xl font-semibold text-dark">{s.title}</h2>
                <p className="mt-2 text-mid text-sm leading-relaxed">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-fuchsia/5 border-t border-dark/10 py-16 md:py-20">
        <div className="max-w-2xl mx-auto px-4 md:px-6">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center mb-6">Συχνές Ερωτήσεις</h2>
          </FadeIn>
          <FadeIn>
            <div>
              {faqs.map((f) => (
                <FaqItem key={f.q} question={f.q} answer={f.a} />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
