
import Link from "next/link";

const footerLinks = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Compétences", href: "/skills" },
  { label: "Projets", href: "/projects" },
  { label: "Parcours", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/40 bg-blue-500/10 text-lg font-black text-white shadow-[0_0_25px_rgba(23,107,255,0.18)]">
                CB
              </span>
              <span className="text-lg font-bold tracking-wide">
                Tayyib <span className="text-blue-400">BASBUNAR</span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              Développeur Front-End Junior basé à Paris. Je conçois des
              expériences web modernes, accessibles et pensées pour
              répondre à des besoins concrets.
            </p>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              Navigation
            </h2>
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition-colors hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              Me contacter
            </h2>

            <a
              href="mailto:basbunartayyib@gmail.com"
              className="block break-all text-sm text-white/75 transition-colors hover:text-blue-400"
            >
              basbunartayyib@gmail.com
            </a>

            <a
              href="tel:+33783072540"
              className="mt-4 block text-sm text-white/75 transition-colors hover:text-blue-400"
            >
              +33 7 83 07 25 40
            </a>

            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="https://github.com/tbasdev57"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-blue-500 hover:text-blue-400"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/tayyib-basbunar/"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-blue-500 hover:text-blue-400"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row">
          <p>© 2026 Tayyib BASBUNAR. Tous droits réservés.</p>
          <p>Conçu avec passion et précision.</p>
        </div>
      </div>
    </footer>
  );
}
