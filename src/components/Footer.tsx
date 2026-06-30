import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white mt-24">
      <div className="flex h-[3px]">
        <span className="w-1/2 bg-green" />
        <span className="w-1/2 bg-fuchsia" />
      </div>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-14 grid gap-10 md:grid-cols-3">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-dark mb-3">Βολωνάκη Ευαγγελία</h3>
          <p className="text-mid text-sm">Διαιτολόγος – Διατροφολόγος</p>
          <p className="text-mid text-sm mt-2 leading-relaxed">
            Εξατομικευμένη διατροφική υποστήριξη με επιστημονική προσέγγιση και ανθρώπινη φροντίδα.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-dark tracking-wide uppercase mb-4">Πλοήγηση</h4>
          <ul className="space-y-2 text-mid text-sm">
            <li><Link to="/" className="hover:text-green transition-colors">Αρχική</Link></li>
            <li><Link to="/about" className="hover:text-green transition-colors">Σχετικά</Link></li>
            <li><Link to="/services" className="hover:text-green transition-colors">Υπηρεσίες</Link></li>
            <li><Link to="/blog" className="hover:text-green transition-colors">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-green transition-colors">Επικοινωνία</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-dark tracking-wide uppercase mb-4">Επικοινωνία</h4>
          <ul className="space-y-2 text-mid text-sm">
            <li>Μιλάτου 29, 2ος όροφος (όπισθεν Αστόρια), Ηράκλειο Κρήτης</li>
            <li>Τηλ: <a href="tel:2810245764" className="hover:text-green transition-colors">2810 245764</a></li>
            <li>Κιν: <a href="tel:6974354493" className="hover:text-green transition-colors">6974 354493</a></li>
            <li>
              <a href="mailto:vangeliovolon@hotmail.com" className="hover:text-green transition-colors">
                vangeliovolon@hotmail.com
              </a>
            </li>
            <li>Δευτέρα–Παρασκευή, κατόπιν ραντεβού</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-dark/10 py-5 text-center text-mid/70 text-xs px-4">
        © {new Date().getFullYear()} Βολωνάκη Γ. Ευαγγελία — Διαιτολόγος Διατροφολόγος. Με επιφύλαξη παντός δικαιώματος.
        <span className="block mt-1">
          Created by{' '}
          <a
            href="https://manosbalotis.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold hover:text-fuchsia transition-colors"
          >
            Manos B.
          </a>
        </span>
      </div>
    </footer>
  )
}
