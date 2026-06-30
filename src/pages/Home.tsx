import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Scale, Stethoscope, Activity } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import AccentLine from '../components/AccentLine'
import DoctoranytimeWidget from '../components/DoctoranytimeWidget'
import GoogleReviewsWidget from '../components/GoogleReviewsWidget'
import bio from '../assets/bio.jpg'

const services = [
  {
    title: 'Διαχείριση Βάρους',
    desc: 'Απώλεια ή αύξηση βάρους με εξατομικευμένο πλάνο, χωρίς αυστηρές απαγορεύσεις και χωρίς το φαινόμενο yo-yo.',
    icon: Scale,
  },
  {
    title: 'Κλινική Διατροφή',
    desc: 'Διατροφική υποστήριξη για διαβήτη, χοληστερίνη, υπέρταση και άλλες παθήσεις, σε συνεργασία με τον ιατρό σας.',
    icon: Stethoscope,
  },
  {
    title: 'Αθλητική Διατροφή',
    desc: 'Βελτιστοποίηση απόδοσης και ταχύτερη αποκατάσταση για αθλητές κάθε επιπέδου.',
    icon: Activity,
  },
]

const steps = [
  { title: 'Επικοινωνία', desc: 'Κλείστε ραντεβού τηλεφωνικά ή μέσω της φόρμας επικοινωνίας.' },
  { title: 'Αξιολόγηση', desc: 'Πλήρης διατροφική & σωματομετρική αξιολόγηση στο γραφείο.' },
  { title: 'Πλάνο', desc: 'Σχεδιασμός εξατομικευμένου διατροφικού πλάνου στα μέτρα σας.' },
  { title: 'Παρακολούθηση', desc: 'Τακτικές επανεξετάσεις και προσαρμογή του πλάνου στην πορεία σας.' },
]

const doctoranytimeReviews = [
  {
    name: 'Μαρία Κ.',
    text: 'Άριστη επαγγελματίας! Με βοήθησε να αλλάξω διατροφικές συνήθειες χωρίς στερήσεις. Τα αποτελέσματα ήρθαν σταδιακά αλλά παραμένουν σταθερά.',
  },
  {
    name: 'Γιώργος Π.',
    text: 'Πολύ εξειδικευμένη και ανθρώπινη προσέγγιση. Με κατανόηση των αναγκών μου κατάφερα να ρυθμίσω τη χοληστερίνη μου.',
  },
  {
    name: 'Ελένη Δ.',
    text: 'Σαν αθλήτρια χρειαζόμουν εξειδικευμένη καθοδήγηση. Η κυρία Βολωνάκη ήταν ακριβώς αυτό που έψαχνα!',
  },
  {
    name: 'Κατερίνα Μ.',
    text: 'Στην εγκυμοσύνη μου με καθοδήγησε με ασφάλεια και χωρίς άγχος. Αισθάνθηκα ότι κάποιος πραγματικά ενδιαφέρεται για εμένα και το μωρό μου.',
  },
]

const googleReviews = [
  {
    name: 'Νίκος Σ.',
    text: 'Έχασα 12 κιλά σε έξι μήνες χωρίς να νιώσω ποτέ ότι κάνω δίαιτα. Το πλάνο ήταν προσαρμοσμένο στην καθημερινότητά μου από την πρώτη στιγμή.',
  },
  {
    name: 'Δέσποινα Ρ.',
    text: 'Ο γιος μου ήταν πολύ επιλεκτικός με το φαγητό. Με υπομονή και πρακτικές συμβουλές καταφέραμε να βελτιώσουμε τις διατροφικές του συνήθειες.',
  },
  {
    name: 'Αντώνης Κ.',
    text: 'Μετά από χρόνια αγωνία με το σάκχαρό μου, επιτέλους βρήκα μια προσέγγιση που δουλεύει. Οι τιμές μου σταθεροποιήθηκαν μέσα σε λίγους μήνες.',
  },
  {
    name: 'Σοφία Λ.',
    text: 'Άψογη οργάνωση, σαφείς οδηγίες και πάντα διαθέσιμη για ερωτήσεις. Νιώθω ότι έχω πραγματική υποστήριξη σε όλη τη διαδρομή μου.',
  },
]

export default function Home() {
  return (
    <>
      <SEO
        title="Αρχική"
        description="Εξατομικευμένα διατροφικά πλάνα από την Βολωνάκη Ευαγγελία, Διαιτολόγο – Διατροφολόγο στο Ηράκλειο Κρήτης. Κλείστε ραντεβού σήμερα."
        path="/"
      />

      {/* Hero */}
      <section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 md:pt-24 pb-16 md:pb-20 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3">
              Διαιτολόγος – Διατροφολόγος
            </p>
            <AccentLine className="mb-4" />
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-dark leading-[1.1]">
              Η διατροφή που σου ταιριάζει πραγματικά
            </h1>
            <p className="mt-6 text-mid leading-relaxed max-w-md">
              Εξατομικευμένα διατροφικά πλάνα, επιστημονική προσέγγιση και ανθρώπινη φροντίδα από
              την Βολωνάκη Ευαγγελία στο Ηράκλειο Κρήτης.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                to="/contact"
                className="bg-fuchsia text-white text-sm font-semibold px-7 py-3 rounded-sm hover:bg-dark transition-colors"
              >
                Κλείσε ραντεβού
              </Link>
              <Link
                to="/about"
                className="text-sm font-semibold text-dark border-b border-dark/30 pb-1 hover:border-green hover:text-green transition-colors"
              >
                Μάθε περισσότερα
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="flex justify-center md:justify-end"
          >
            <img
              src={bio}
              alt="Βολωνάκη Ευαγγελία - Διαιτολόγος Διατροφολόγος Ηράκλειο"
              loading="lazy"
              className="w-72 h-80 md:w-96 md:h-[28rem] object-cover rounded-sm"
            />
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
{/* Trust strip */}
<section className="bg-green-light/30 border-y border-dark/10">
  <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex flex-wrap justify-center gap-6 md:gap-12 text-mid text-xs md:text-sm font-medium tracking-wide uppercase text-center">
    <span>Ελληνικό Μεσογειακό Πανεπιστήμιο</span>
    <span className="text-dark/20 hidden md:inline">•</span>
    <span>Μέλος ΕΕΔΔ</span>
    <span className="text-dark/20 hidden md:inline">•</span>
    <span>Γεν. Νοσοκομείο Σητείας</span>
  </div>
</section>

      {/* About teaser */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28">
        <FadeIn className="grid md:grid-cols-3 gap-12 items-center">
          <div className="flex justify-center md:justify-start">
            <img
              src={bio}
              alt="Βολωνάκη Ευαγγελία - Διαιτολόγος Διατροφολόγος Ηράκλειο"
              loading="lazy"
              className="w-36 h-36 rounded-full object-cover"
            />
          </div>
          <div className="md:col-span-2">
            <AccentLine className="mb-4" />
            <p className="font-serif text-2xl text-dark italic leading-snug">
              «Πιστεύω σε μια διατροφή που χτίζεται μαζί με τον άνθρωπο, όχι πάνω του.»
            </p>
            <p className="mt-5 text-mid leading-relaxed">
              Με σπουδές στο Ελληνικό Μεσογειακό Πανεπιστήμιο και εμπειρία σε νοσοκομειακό και
              αθλητικό περιβάλλον, προσφέρω εξατομικευμένη διατροφική καθοδήγηση βασισμένη στην
              επιστήμη και προσαρμοσμένη στην καθημερινότητα κάθε ανθρώπου.
            </p>
            <Link to="/about" className="mt-4 inline-block text-sm font-semibold text-green border-b border-green/40 pb-0.5 hover:border-green transition-colors">
              Διάβασε το βιογραφικό μου
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Services preview */}
      <section className="bg-fuchsia/5 border-t border-dark/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <p className="text-fuchsia text-sm font-semibold tracking-wide2 uppercase text-center mb-3">Υπηρεσίες</p>
            <AccentLine align="center" className="mb-5" />
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-dark text-center">
              Πώς μπορώ να σε βοηθήσω
            </h2>
          </FadeIn>
          <div className="mt-14 grid md:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                <div className="text-center md:text-left">
                  <s.icon
                    size={28}
                    strokeWidth={1.5}
                    className={`mx-auto md:mx-0 ${i % 2 === 0 ? 'text-green' : 'text-fuchsia'}`}
                  />
                  <h3 className="mt-5 font-serif text-xl font-semibold text-dark">{s.title}</h3>
                  <p className="mt-2 text-mid text-sm leading-relaxed">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/services" className="text-sm font-semibold text-dark border-b border-dark/30 pb-1 hover:border-fuchsia hover:text-fuchsia transition-colors">
              Δείτε όλες τις υπηρεσίες
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-dark/10 max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-28">
        <FadeIn>
          <p className="text-green text-sm font-semibold tracking-wide2 uppercase text-center mb-3">Διαδικασία</p>
          <AccentLine align="center" className="mb-5" />
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-dark text-center">Πώς λειτουργεί</h2>
        </FadeIn>
        <div className="mt-14 grid md:grid-cols-4 gap-10">
          {steps.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.1}>
              <div className="text-center md:text-left">
                <span className={`font-serif text-3xl ${i % 2 === 0 ? 'text-green/40' : 'text-fuchsia/40'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-semibold text-dark">{s.title}</h3>
                <p className="mt-2 text-mid text-sm leading-relaxed">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-green-light/20 border-t border-dark/10 py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <p className="text-fuchsia text-sm font-semibold tracking-wide2 uppercase text-center mb-3">Μαρτυρίες</p>
            <AccentLine align="center" className="mb-5" />
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-dark text-center">
              Τι λένε οι διαιτώμενοι 
            </h2>
          </FadeIn>
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <FadeIn>
              <DoctoranytimeWidget reviews={doctoranytimeReviews} />
            </FadeIn>
            <FadeIn delay={0.1}>
              <GoogleReviewsWidget reviews={googleReviews} />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="bg-fuchsia/5 border-t border-dark/10">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 py-20 md:py-24 text-center">
          <AccentLine align="center" className="mb-5" />
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-dark">
            Κλείσε δωρεάν ραντεβού γνωριμίας
          </h2>
          <p className="mt-4 text-mid">
            Κάνε το πρώτο βήμα προς μια πιο υγιεινή και ισορροπημένη καθημερινότητα.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-block bg-fuchsia text-white text-sm font-semibold px-8 py-3 rounded-sm hover:bg-dark transition-colors"
          >
            Επικοινωνία
          </Link>
        </FadeIn>
      </section>
    </>
  )
}
