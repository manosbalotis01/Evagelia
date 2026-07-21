import { motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import FadeIn, { EASE_OUT_SOFT } from '../components/FadeIn'
import AccentLine from '../components/AccentLine'
import bio from '../assets/bio.jpg'

const timeline = [
  {
    year: 'Σπουδές',
    title: 'Ελληνικό Μεσογειακό Πανεπιστήμιο',
    desc: 'Τμήμα Διατροφής & Διαιτολογίας — θεμελιώδης επιστημονική κατάρτιση στη κλινική και δημόσια διατροφή.',
  },
  {
    year: 'Εμπειρία',
    title: 'Γενικό Νοσοκομείο Σητείας',
    desc: 'Κλινική εμπειρία σε νοσηλευόμενους ασθενείς και διατροφική υποστήριξη παθήσεων.',
  },
  {
    year: 'Εμπειρία',
    title: 'Olympion Gym',
    desc: 'Αθλητική διατροφή και συνεργασία με αθλητές για βελτίωση απόδοσης και σύστασης σώματος.',
  },
  {
    year: 'Σήμερα',
    title: 'Ιδιωτικό γραφείο, Ηράκλειο',
    desc: 'Εξατομικευμένη διατροφική καθοδήγηση για άτομα κάθε ηλικίας και ανάγκης.',
  },
]

export default function About() {
  const reduceMotion = useReducedMotion()

  return (
    <>
      <SEO
        title="Σχετικά με εμένα"
        description="Γνωρίστε την Βολωνάκη Γ. Ευαγγελία, Διαιτολόγο – Διατροφολόγο. Σπουδές, εμπειρία και φιλοσοφία προσέγγισης στη διατροφική υποστήριξη."
        path="/about"
      />

      <section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-20 md:pt-28 pb-20 md:pb-28 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <FadeIn className="flex justify-center md:justify-start order-2 md:order-1">
            <div className="media-frame shadow-soft w-full max-w-sm h-[26rem]">
              <img
                src={bio}
                alt="Βολωνάκη Ευαγγελία - Διαιτολόγος Διατροφολόγος Ηράκλειο"
                width={500}
                height={500}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="object-[center_25%]"
              />
            </div>
          </FadeIn>
          <FadeIn className="order-1 md:order-2" delay={0.08}>
            <p className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3">Σχετικά με εμένα</p>
            <AccentLine className="mb-5" />
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark leading-[1.1] tracking-display">
              Βολωνάκη Ευαγγελία
            </h1>
            <p className="mt-3 text-mid font-medium">Διαιτολόγος – Διατροφολόγος</p>
            <p className="mt-7 text-mid leading-[1.75]">
              Η διατροφή δεν είναι μόνο επιστήμη — είναι σχέση εμπιστοσύνης. Στόχος μου είναι να
              σας βοηθήσω να αναπτύξετε μια υγιή σχέση με το φαγητό, χτίζοντας πλάνα που
              ταιριάζουν στην πραγματική σας ζωή, όχι σε θεωρητικά ιδανικά.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-dark/10 max-w-3xl mx-auto px-4 md:px-6 py-20 md:py-24">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark leading-[1.2] tracking-display">
            Η φιλοσοφία μου
          </h2>
          <p className="mt-5 text-mid leading-[1.8]">
            Κάθε άνθρωπος είναι διαφορετικός — διαφορετικός μεταβολισμός, διαφορετικές συνήθειες,
            διαφορετικές ανάγκες. Γι' αυτό δεν πιστεύω σε «έτοιμες» δίαιτες. Κάθε διατροφικό
            πλάνο που σχεδιάζω βασίζεται σε πλήρη αξιολόγηση, επιστημονική τεκμηρίωση και
            ουσιαστική παρακολούθηση, ώστε τα αποτελέσματα να είναι ρεαλιστικά και διαρκή.
          </p>
        </FadeIn>
      </section>

      <section className="bg-green-light/20 border-t border-dark/10 py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center mb-14 leading-[1.2] tracking-display">
              Διαδρομή
            </h2>
          </FadeIn>
          <div className="space-y-12">
            {timeline.map((t, i) => (
              <FadeIn key={t.title} delay={i * 0.1}>
                <div className="group grid grid-cols-[5.5rem_1fr] md:grid-cols-[8rem_1fr] gap-5 pt-7 relative">
                  {/* The rule that separates each entry draws itself in,
                      so the sequence reads as one line building downward. */}
                  <motion.span
                    className="absolute top-0 left-0 right-0 h-px bg-dark/10 origin-left"
                    initial={reduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.8,
                      delay: reduceMotion ? 0 : 0.1 + i * 0.1,
                      ease: EASE_OUT_SOFT,
                    }}
                  />
                  <p
                    className={`text-xs font-semibold uppercase tracking-wide pt-1.5 ${
                      i % 2 === 0 ? 'text-fuchsia' : 'text-green'
                    }`}
                  >
                    {t.year}
                  </p>
                  <div>
                    <h3 className="font-semibold text-dark text-lg leading-snug transition-colors duration-250 ease-inout-soft">
                      {t.title}
                    </h3>
                    <p className="text-mid mt-2 text-sm leading-[1.7]">{t.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-dark/10 py-20 md:py-24">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center leading-[1.2] tracking-display">
              Αξίες & Προσέγγιση
            </h2>
          </FadeIn>
          <div className="mt-14 grid md:grid-cols-3 gap-10">
            {[
              { title: 'Εξατομίκευση', desc: 'Κάθε πλάνο σχεδιάζεται αποκλειστικά για εσάς.' },
              { title: 'Επιστημονική τεκμηρίωση', desc: 'Βασισμένο σε σύγχρονη επιστημονική γνώση.' },
              { title: 'Ανθρώπινη φροντίδα', desc: 'Στήριξη και κατανόηση σε κάθε βήμα της πορείας.' },
            ].map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                {/* Bleed scoped to md+ so it never exceeds the mobile gutter. */}
                <div className="group text-center md:rounded-lg md:p-6 md:-m-6 md:hover-lift md:hover:bg-white">
                  <span
                    className={`block w-6 h-px mx-auto mb-4 transition-all duration-250 ease-inout-soft group-hover:w-10 ${
                      i % 2 === 0 ? 'bg-green' : 'bg-fuchsia'
                    }`}
                  />
                  <h3 className="font-semibold text-dark">{v.title}</h3>
                  <p className="mt-2.5 text-mid text-sm leading-[1.7]">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fuchsia/5 border-t border-dark/10 py-20 md:py-28">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center leading-[1.2] tracking-display">
            Πιστοποιήσεις & Δράσεις
          </h2>
          <ul className="mt-10 space-y-5 text-mid text-sm">
            <li className="flex gap-3.5 border-t border-dark/10 pt-5 leading-[1.7]"><span className="text-green shrink-0">●</span> Μέλος Ελληνικής Επιστημονικής Εταιρείας Διαιτολογίας – Διατροφής (ΕΕΔΔ)</li>
            <li className="flex gap-3.5 border-t border-dark/10 pt-5 leading-[1.7]"><span className="text-fuchsia shrink-0">●</span> Συμμετοχή σε επιστημονικές ομιλίες & ημερίδες διατροφής</li>
            <li className="flex gap-3.5 border-t border-dark/10 pt-5 leading-[1.7]"><span className="text-green shrink-0">●</span> Συμμετοχή στο καλοκαιρινό Camp Διατροφής του Δήμου Ηρακλείου</li>
          </ul>
        </FadeIn>
      </section>
    </>
  )
}
