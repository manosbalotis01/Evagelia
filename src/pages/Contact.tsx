import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import SEO from '../components/SEO'
import FadeIn from '../components/FadeIn'
import AccentLine from '../components/AccentLine'
import GoogleLogo from '../components/GoogleLogo'
import doctoranytimeLogo from '../assets/logo-rebranding.svg'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Αίτημα ραντεβού από ${form.name}`)
    const body = encodeURIComponent(
      `Όνομα: ${form.name}\nEmail: ${form.email}\nΤηλέφωνο: ${form.phone}\n\nΜήνυμα:\n${form.message}`
    )
    window.location.href = `mailto:vangeliovolon@hotmail.com?subject=${subject}&body=${body}`
  }

  return (
    <>
      <SEO
        title="Επικοινωνία"
        description="Επικοινωνήστε με την Βολωνάκη Ευαγγελία για να κλείσετε ραντεβού. Μιλάτου 29, Ηράκλειο Κρήτης. Τηλ: 2810 245764."
        path="/contact"
      />

      <section className="py-16 md:py-20">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <p className="text-fuchsia text-sm font-semibold tracking-wide2 uppercase mb-3">Επικοινωνία</p>
          <AccentLine align="center" className="mb-5" />
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark">Ας μιλήσουμε</h1>
          <p className="mt-4 text-mid">Κλείστε ραντεβού ή στείλτε μας το ερώτημά σας.</p>
        </FadeIn>
      </section>

      <section className="bg-green-light/20 border-t border-dark/10 py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <FadeIn delay={0.1}>
              <div className="space-y-7">
                <div className="border-t border-dark/10 pt-5">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Διεύθυνση</h2>
                  <p className="text-mid mt-1.5 text-sm">Μιλάτου 29, 2ος όροφος (όπισθεν Αστόρια), Ηράκλειο Κρήτης</p>
                </div>
                <div className="border-t border-dark/10 pt-5">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Τηλέφωνα</h2>
                  <p className="text-mid mt-1.5 text-sm">
                    Τηλ: <a href="tel:2810245764" className="hover:text-green">2810 245764</a><br />
                    Κιν: <a href="tel:6974354493" className="hover:text-green">6974 354493</a>
                  </p>
                </div>
                <div className="border-t border-dark/10 pt-5">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Ωράριο</h2>
                  <p className="text-mid mt-1.5 text-sm">Δευτέρα–Παρασκευή, κατόπιν ραντεβού</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-7">
                <div className="border-t border-dark/10 pt-5">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Email</h2>
                  <p className="text-mid mt-1.5 text-sm">
                    <a href="mailto:vangeliovolon@hotmail.com" className="hover:text-green">
                      vangeliovolon@hotmail.com
                    </a>
                  </p>
                </div>
                <div className="border-t border-dark/10 pt-5">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide mb-3">Κριτικές</h2>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href="https://www.doctoranytime.gr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-dark border-b border-dark/30 pb-1 hover:border-fuchsia hover:text-fuchsia transition-colors"
                    >
                      Ραντεβού στο
                      <img src={doctoranytimeLogo} alt="Doctoranytime" loading="lazy" className="h-6 w-auto" />
                    </a>
                    <a
                      href="https://www.google.com/search?q=Βολωνάκη+Ευαγγελία+διαιτολόγος+Ηράκλειο"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-dark border-b border-dark/30 pb-1 hover:border-fuchsia hover:text-fuchsia transition-colors"
                    >
                      Κριτικές στο
                      <GoogleLogo className="text-base" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <div className="mt-10 md:mt-12 border-t border-dark/10 pt-8">
              <iframe
                title="Χάρτης τοποθεσίας - Μιλάτου 29, Ηράκλειο Κρήτης"
                src="https://www.google.com/maps?q=Μιλάτου+29,+Ηράκλειο,+Κρήτη&output=embed"
                className="w-full h-64 sm:h-80 md:h-[320px]"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
