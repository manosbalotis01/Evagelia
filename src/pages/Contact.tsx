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

      <section className="pt-20 md:pt-24 pb-16 md:pb-20">
        <FadeIn className="max-w-3xl mx-auto px-4 md:px-6 text-center">
          <p className="text-fuchsia text-sm font-semibold tracking-wide2 uppercase mb-3">Επικοινωνία</p>
          <AccentLine align="center" className="mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-dark leading-[1.1] tracking-display">
            Ας μιλήσουμε
          </h1>
          <p className="mt-5 text-mid leading-[1.75]">Κλείστε ραντεβού ή στείλτε μας το ερώτημά σας.</p>
        </FadeIn>
      </section>

      <section className="bg-green-light/20 border-t border-dark/10 py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16">
            <FadeIn delay={0.1}>
              <div className="space-y-8">
                <div className="border-t border-dark/10 pt-6 transition-colors duration-250 ease-inout-soft hover:border-dark/25">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Διεύθυνση</h2>
                  <p className="text-mid mt-2 text-sm leading-[1.7]">Μιλάτου 29, 2ος όροφος (όπισθεν Αστόρια), Ηράκλειο Κρήτης</p>
                </div>
                <div className="border-t border-dark/10 pt-6 transition-colors duration-250 ease-inout-soft hover:border-dark/25">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Τηλέφωνα</h2>
                  <p className="text-mid mt-2 text-sm leading-[1.9]">
                    Τηλ: <a href="tel:2810245764" className="transition-colors duration-250 ease-inout-soft hover:text-green">2810 245764</a><br />
                    Κιν: <a href="tel:6974354493" className="transition-colors duration-250 ease-inout-soft hover:text-green">6974 354493</a>
                  </p>
                </div>
                <div className="border-t border-dark/10 pt-6 transition-colors duration-250 ease-inout-soft hover:border-dark/25">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Ωράριο</h2>
                  <p className="text-mid mt-2 text-sm leading-[1.7]">Δευτέρα–Παρασκευή, κατόπιν ραντεβού</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="space-y-8">
                <div className="border-t border-dark/10 pt-6 transition-colors duration-250 ease-inout-soft hover:border-dark/25">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide">Email</h2>
                  <p className="text-mid mt-2 text-sm leading-[1.7]">
                    <a href="mailto:vangeliovolon@hotmail.com" className="transition-colors duration-250 ease-inout-soft hover:text-green">
                      vangeliovolon@hotmail.com
                    </a>
                  </p>
                </div>
                <div className="border-t border-dark/10 pt-6 transition-colors duration-250 ease-inout-soft hover:border-dark/25">
                  <h2 className="text-sm font-semibold text-dark uppercase tracking-wide mb-4">Κριτικές</h2>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href="https://www.doctoranytime.gr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-dark border-b border-dark/30 pb-1 transition-colors duration-250 ease-inout-soft hover:border-fuchsia hover:text-fuchsia"
                    >
                      Ραντεβού στο
                      <img
                        src={doctoranytimeLogo}
                        alt="Doctoranytime"
                        loading="lazy"
                        decoding="async"
                        className="h-6 w-auto transition-transform duration-250 ease-inout-soft group-hover:scale-105"
                      />
                    </a>
                    <a
                      href="https://www.google.com/search?q=Βολωνάκη+Ευαγγελία+διαιτολόγος+Ηράκλειο"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-dark border-b border-dark/30 pb-1 transition-colors duration-250 ease-inout-soft hover:border-fuchsia hover:text-fuchsia"
                    >
                      Κριτικές στο
                      <GoogleLogo className="text-base transition-transform duration-250 ease-inout-soft group-hover:scale-105" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.2}>
            <div className="mt-14 md:mt-16 border-t border-dark/10 pt-10">
              {/* Map sits on the same rounded, softly elevated surface as
                  the site's other media, so the embed stops looking pasted in. */}
              <div className="overflow-hidden rounded-md shadow-soft border border-dark/10">
                <iframe
                  title="Χάρτης τοποθεσίας - Μιλάτου 29, Ηράκλειο Κρήτης"
                  src="https://www.google.com/maps?q=Μιλάτου+29,+Ηράκλειο,+Κρήτη&output=embed"
                  className="w-full h-64 sm:h-80 md:h-[360px] block"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
