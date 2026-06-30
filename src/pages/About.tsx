import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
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
  return (
    <>
      <SEO
        title="Σχετικά με εμένα"
        description="Γνωρίστε την Βολωνάκη Γ. Ευαγγελία, Διαιτολόγο – Διατροφολόγο. Σπουδές, εμπειρία και φιλοσοφία προσέγγισης στη διατροφική υποστήριξη."
        path="/about"
      />

      <section>
        <div className="max-w-6xl mx-auto px-4 md:px-6 pt-16 md:pt-24 pb-16 md:pb-20 grid md:grid-cols-2 gap-12 items-center">
          <FadeIn className="flex justify-center md:justify-start order-2 md:order-1">
            <img
              src={bio}
              alt="Βολωνάκη Ευαγγελία - Διαιτολόγος Διατροφολόγος Ηράκλειο"
              loading="lazy"
              className="w-full max-w-sm h-[26rem] object-cover rounded-sm"
            />
          </FadeIn>
          <FadeIn className="order-1 md:order-2">
            <p className="text-green text-sm font-semibold tracking-wide2 uppercase mb-3">Σχετικά με εμένα</p>
            <AccentLine className="mb-4" />
            <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark">
              Βολωνάκη Ευαγγελία
            </h1>
            <p className="mt-2 text-mid font-medium">Διαιτολόγος – Διατροφολόγος</p>
            <p className="mt-6 text-mid leading-relaxed">
              Η διατροφή δεν είναι μόνο επιστήμη — είναι σχέση εμπιστοσύνης. Στόχος μου είναι να
              σας βοηθήσω να αναπτύξετε μια υγιή σχέση με το φαγητό, χτίζοντας πλάνα που
              ταιριάζουν στην πραγματική σας ζωή, όχι σε θεωρητικά ιδανικά.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="border-t border-dark/10 max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <FadeIn>
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark">Η φιλοσοφία μου</h2>
          <p className="mt-4 text-mid leading-relaxed">
            Κάθε άνθρωπος είναι διαφορετικός — διαφορετικός μεταβολισμός, διαφορετικές συνήθειες,
            διαφορετικές ανάγκες. Γι' αυτό δεν πιστεύω σε «έτοιμες» δίαιτες. Κάθε διατροφικό
            πλάνο που σχεδιάζω βασίζεται σε πλήρη αξιολόγηση, επιστημονική τεκμηρίωση και
            ουσιαστική παρακολούθηση, ώστε τα αποτελέσματα να είναι ρεαλιστικά και διαρκή.
          </p>
        </FadeIn>
      </section>

      <section className="bg-green-light/20 border-t border-dark/10 py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center mb-12">Διαδρομή</h2>
          </FadeIn>
          <div className="space-y-10">
            {timeline.map((t, i) => (
              <FadeIn key={t.title} delay={i * 0.1}>
                <div className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[8rem_1fr] gap-5 border-t border-dark/10 pt-6">
                  <p className={`text-xs font-semibold uppercase tracking-wide pt-1 ${i % 2 === 0 ? 'text-fuchsia' : 'text-green'}`}>
                    {t.year}
                  </p>
                  <div>
                    <h3 className="font-semibold text-dark text-lg">{t.title}</h3>
                    <p className="text-mid mt-1 text-sm leading-relaxed">{t.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-dark/10 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <FadeIn>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center">Αξίες & Προσέγγιση</h2>
          </FadeIn>
          <div className="mt-12 grid md:grid-cols-3 gap-10">
            {[
              { title: 'Εξατομίκευση', desc: 'Κάθε πλάνο σχεδιάζεται αποκλειστικά για εσάς.' },
              { title: 'Επιστημονική τεκμηρίωση', desc: 'Βασισμένο σε σύγχρονη επιστημονική γνώση.' },
              { title: 'Ανθρώπινη φροντίδα', desc: 'Στήριξη και κατανόηση σε κάθε βήμα της πορείας.' },
            ].map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div className="text-center">
                  <span className={`block w-6 h-px mx-auto mb-3 ${i % 2 === 0 ? 'bg-green' : 'bg-fuchsia'}`} />
                  <h3 className="font-semibold text-dark">{v.title}</h3>
                  <p className="mt-2 text-mid text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-fuchsia/5 border-t border-dark/10 py-16 md:py-20">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold text-dark text-center">Πιστοποιήσεις & Δράσεις</h2>
          <ul className="mt-8 space-y-4 text-mid text-sm">
            <li className="flex gap-3 border-t border-dark/10 pt-4"><span className="text-green">●</span> Μέλος Ελληνικής Επιστημονικής Εταιρείας Διαιτολογίας – Διατροφής (ΕΕΔΔ)</li>
            <li className="flex gap-3 border-t border-dark/10 pt-4"><span className="text-fuchsia">●</span> Συμμετοχή σε επιστημονικές ομιλίες & ημερίδες διατροφής</li>
            <li className="flex gap-3 border-t border-dark/10 pt-4"><span className="text-green">●</span> Συμμετοχή στο καλοκαιρινό Camp Διατροφής του Δήμου Ηρακλείου</li>
          </ul>
        </FadeIn>
      </section>
    </>
  )
}
