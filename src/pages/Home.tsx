import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Scale, Stethoscope, Activity } from 'lucide-react'
import SEO from '../components/SEO'
import FadeIn, { EASE_OUT_SOFT } from '../components/FadeIn'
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
  const reduceMotion = useReducedMotion()

  // Orchestrates the hero so each element resolves just after the one above it.
  const heroContainer = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: 0.05 } },
  }

  const heroItem = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: reduceMotion ? 0 : 0.75, ease: EASE_OUT_SOFT } },
  }

  return (
    <>
      <SEO
        title="Αρχική"
        description="Εξατομικευμένα διατροφικά πλάνα από την Βολωνάκη Ευαγγελία, Διαιτολόγο – Διατροφολόγο στο Ηράκλειο Κρήτης. Κλείστε ραντεβού σήμερα."
        path="/"
      />

      {/* Hero */}
      <section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-20 md:pt-28 pb-20 md:pb-28 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div variants={heroContainer} initial="hidden" animate="show">
            <motion.p
              variants={heroItem}
              className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3"
            >
              Διαιτολόγος – Διατροφολόγος
            </motion.p>
            <motion.div variants={heroItem}>
              <AccentLine className="mb-5" />
            </motion.div>
            <motion.h1
              variants={heroItem}
              className="font-serif text-4xl md:text-6xl font-semibold text-dark leading-[1.08] tracking-display"
            >
              Η διατροφή που σου ταιριάζει πραγματικά
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-7 text-mid leading-[1.75] max-w-md"
            >
              Εξατομικευμένα διατροφικά πλάνα, επιστημονική προσέγγιση και ανθρώπινη φροντίδα από
              την Βολωνάκη Ευαγγελία στο Ηράκλειο Κρήτης.
            </motion.p>
            <motion.div variants={heroItem} className="mt-10 flex flex-wrap items-center gap-6">
              <Link to="/contact" className="btn-primary">
                Κλείσε ραντεβού
              </Link>
              <Link to="/about" className="link-underline text-sm text-dark hover:text-green">
                Μάθε περισσότερα
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 1.1, ease: EASE_OUT_SOFT, delay: 0.1 }}
            className="flex justify-center md:justify-end"
          >
            <div className="media-frame shadow-soft w-72 h-80 md:w-[25rem] md:h-[29rem]">
              <img
                src={bio}
                alt="Βολωνάκη Ευαγγελία - Διαιτολόγος Διατροφολόγος Ηράκλειο"
                width={500}
                height={500}
                // Above the fold and the LCP element — must not be deferred.
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="object-[center_25%]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-green-light/30 border-y border-dark/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-7 flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-12 text-mid text-xs md:text-sm font-medium tracking-wide uppercase text-center">
          <span>Ελληνικό Μεσογειακό Πανεπιστήμιο</span>
          <span className="text-dark/20 hidden md:inline">•</span>
          <span>Μέλος ΕΕΔΔ</span>
          <span className="text-dark/20 hidden md:inline">•</span>
          <span>Γεν. Νοσοκομείο Σητείας</span>
        </div>
      </section>

      {/* About teaser */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 py-24 md:py-32">
        <FadeIn className="grid md:grid-cols-3 gap-12 md:gap-14 items-center">
          <div className="flex justify-center md:justify-start">
            <div className="media-frame rounded-full shadow-soft w-36 h-36">
              <img
                src={bio}
                alt="Βολωνάκη Ευαγγελία - Διαιτολόγος Διατροφολόγος Ηράκλειο"
                width={500}
                height={500}
                loading="lazy"
                decoding="async"
                className="object-[center_25%]"
              />
            </div>
          </div>
          <div className="md:col-span-2">
            <AccentLine className="mb-5" />
            <p className="font-serif text-2xl md:text-[1.65rem] text-dark italic leading-[1.45] tracking-display">
              «Πιστεύω σε μια διατροφή που χτίζεται μαζί με τον άνθρωπο, όχι πάνω του.»
            </p>
            <p className="mt-6 text-mid leading-[1.75]">
              Με σπουδές στο Ελληνικό Μεσογειακό Πανεπιστήμιο και εμπειρία σε νοσοκομειακό και
              αθλητικό περιβάλλον, προσφέρω εξατομικευμένη διατροφική καθοδήγηση βασισμένη στην
              επιστήμη και προσαρμοσμένη στην καθημερινότητα κάθε ανθρώπου.
            </p>
            <Link to="/about" className="link-underline mt-6 text-sm text-green">
              Διάβασε το βιογραφικό μου
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Services preview */}
      <section className="bg-fuchsia/5 border-t border-dark/10 py-24 md:py-28">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <p className="text-fuchsia text-sm font-semibold tracking-wide2 uppercase text-center mb-3">Υπηρεσίες</p>
            <AccentLine align="center" className="mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.6rem] font-semibold text-dark text-center leading-[1.15] tracking-display">
              Πώς μπορώ να σε βοηθήσω
            </h2>
          </FadeIn>
          <div className="mt-16 grid md:grid-cols-3 gap-10">
            {services.map((s, i) => (
              <FadeIn key={s.title} delay={i * 0.1}>
                {/* Padding bleeds outward via negative margin so the resting
                    layout is untouched and only the hover surface appears.
                    Scoped to md+ — below that the bleed would exceed the
                    container's 16px gutter and push the page sideways. */}
                <div className="group text-center md:text-left md:rounded-lg md:p-6 md:-m-6 md:hover-lift md:hover:bg-white/70">
                  <s.icon
                    size={28}
                    strokeWidth={1.5}
                    className={`mx-auto md:mx-0 transition-transform duration-250 ease-inout-soft group-hover:-translate-y-0.5 group-hover:scale-105 ${
                      i % 2 === 0 ? 'text-green' : 'text-fuchsia'
                    }`}
                  />
                  <h3 className="mt-5 font-serif text-xl font-semibold text-dark">{s.title}</h3>
                  <p className="mt-2.5 text-mid text-sm leading-[1.7]">{s.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link to="/services" className="link-underline text-sm text-dark hover:text-fuchsia">
              Δείτε όλες τις υπηρεσίες
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-dark/10 max-w-6xl mx-auto px-4 md:px-6 py-20 md:py-24">
        <FadeIn>
          <p className="text-green text-sm font-semibold tracking-wide2 uppercase text-center mb-3">Διαδικασία</p>
          <AccentLine align="center" className="mb-6" />
          <h2 className="font-serif text-3xl md:text-[2.6rem] font-semibold text-dark text-center leading-[1.15] tracking-display">
            Πώς λειτουργεί
          </h2>
        </FadeIn>
        <div className="mt-16 grid md:grid-cols-4 gap-10">
          {steps.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.1}>
              <div className="group text-center md:text-left">
                {/* Hairline above each step, drawn left-to-right as it enters,
                    reading as one line running across the sequence. */}
                <motion.span
                  className={`hidden md:block h-px w-full mb-5 ${
                    i % 2 === 0 ? 'bg-green/25' : 'bg-fuchsia/25'
                  }`}
                  initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  style={{ transformOrigin: 'left' }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.7,
                    delay: reduceMotion ? 0 : 0.15 + i * 0.1,
                    ease: EASE_OUT_SOFT,
                  }}
                />
                <span
                  className={`font-serif text-3xl transition-colors duration-250 ease-inout-soft ${
                    i % 2 === 0 ? 'text-green/40 group-hover:text-green/70' : 'text-fuchsia/40 group-hover:text-fuchsia/70'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2.5 font-semibold text-dark">{s.title}</h3>
                <p className="mt-2.5 text-mid text-sm leading-[1.7]">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-green-light/20 border-t border-dark/10 py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <FadeIn>
            <p className="text-fuchsia text-sm font-semibold tracking-wide2 uppercase text-center mb-3">Μαρτυρίες</p>
            <AccentLine align="center" className="mb-6" />
            <h2 className="font-serif text-3xl md:text-[2.6rem] font-semibold text-dark text-center leading-[1.15] tracking-display">
              Τι λένε οι διαιτώμενοι
            </h2>
          </FadeIn>
          <div className="mt-14 grid md:grid-cols-2 gap-8 md:gap-10">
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
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 py-20 md:py-28 text-center">
          <AccentLine align="center" className="mb-6" />
          <h2 className="font-serif text-3xl md:text-[2.6rem] font-semibold text-dark leading-[1.15] tracking-display">
            Κλείσε δωρεάν ραντεβού γνωριμίας
          </h2>
          <p className="mt-5 text-mid leading-[1.75]">
            Κάνε το πρώτο βήμα προς μια πιο υγιεινή και ισορροπημένη καθημερινότητα.
          </p>
          <Link to="/contact" className="btn-primary mt-9 px-8">
            Επικοινωνία
          </Link>
        </FadeIn>
      </section>
    </>
  )
}
