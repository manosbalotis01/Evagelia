import { Link } from 'react-router-dom'
import mbSignature from '../assets/mb.svg'

export default function Footer() {
  return (
    <footer className="bg-white mt-24">
      <div className="flex h-[3px]">
        <span className="w-1/2 bg-green" />
        <span className="w-1/2 bg-fuchsia" />
      </div>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-16 grid gap-12 md:gap-10 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-dark mb-3 tracking-display">Βολωνάκη Ευαγγελία</h3>
          <p className="text-mid text-sm">Διαιτολόγος – Διατροφολόγος</p>
          <p className="text-mid text-sm mt-3 leading-[1.75]">
            Εξατομικευμένη διατροφική υποστήριξη με επιστημονική προσέγγιση και ανθρώπινη φροντίδα.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-dark tracking-wide uppercase mb-5">Πλοήγηση</h4>
          <ul className="space-y-2.5 text-mid text-sm">
            <li><Link to="/" className="transition-colors duration-250 ease-inout-soft hover:text-green">Αρχική</Link></li>
            <li><Link to="/about" className="transition-colors duration-250 ease-inout-soft hover:text-green">Σχετικά</Link></li>
            <li><Link to="/services" className="transition-colors duration-250 ease-inout-soft hover:text-green">Υπηρεσίες</Link></li>
            <li><Link to="/blog" className="transition-colors duration-250 ease-inout-soft hover:text-green">Blog</Link></li>
            <li><Link to="/contact" className="transition-colors duration-250 ease-inout-soft hover:text-green">Επικοινωνία</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-dark tracking-wide uppercase mb-5">Επικοινωνία</h4>
          <ul className="space-y-2.5 text-mid text-sm leading-[1.7]">
            <li>Μιλάτου 29, 2ος όροφος (όπισθεν Αστόρια), Ηράκλειο Κρήτης</li>
            <li>Τηλ: <a href="tel:2810245764" className="transition-colors duration-250 ease-inout-soft hover:text-green">2810 245764</a></li>
            <li>Κιν: <a href="tel:6974354493" className="transition-colors duration-250 ease-inout-soft hover:text-green">6974 354493</a></li>
            <li>
              <a href="mailto:vangeliovolon@hotmail.com" className="transition-colors duration-250 ease-inout-soft hover:text-green">
                vangeliovolon@hotmail.com
              </a>
            </li>
            <li>Δευτέρα–Παρασκευή, κατόπιν ραντεβού</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-dark/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-6 text-mid/70 text-xs leading-[1.8] text-center sm:text-left">
          <p>© {new Date().getFullYear()} Βολωνάκη Ευαγγελία — Με επιφύλαξη παντός δικαιώματος.</p>

          {/* Signature: the link wraps the mark itself, so the mark carries
              the accessible name and the label stays plain text. */}
          <p className="flex items-center justify-center sm:justify-end gap-2.5 shrink-0">
            <span>Designed and Developed by</span>
            <a
              href="https://manosbalotis.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex transition-opacity duration-250 ease-inout-soft hover:opacity-60"
            >
              <img
                src={mbSignature}
                alt="Manos Balotis"
                width={2708}
                height={270}
                loading="lazy"
                decoding="async"
                className="h-[15px] w-auto"
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
