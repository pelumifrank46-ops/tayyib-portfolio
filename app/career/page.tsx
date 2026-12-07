
import Link from "next/link";

const objectives = [
  {
    number: "01",
    title: "Contribuer à des projets concrets",
    description:
      "Participer au développement d'applications et d'interfaces utiles, en mettant mes compétences techniques en pratique.",
  },
  {
    number: "02",
    title: "Apprendre auprès d'une équipe",
    description:
      "Évoluer dans un environnement collaboratif, partager les connaissances et progresser grâce aux échanges techniques.",
  },
  {
    number: "03",
    title: "Développer mon expertise",
    description:
      "Approfondir mes connaissances en JavaScript, TypeScript, React, Next.js et dans l'écosystème du développement web.",
  },
];

export default function CareerPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative border-b border-white/10 px-6 pb-20 pt-28 sm:px-10 lg:px-16 lg:pb-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.35em] text-blue-400">
            OPPORTUNITÉS PROFESSIONNELLES
          </p>
          <h1 className="mt-7 max-w-5xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Construire la suite
            <span className="block text-blue-500">de mon parcours.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-white/65">
            Je souhaite rejoindre une équipe de développement dans laquelle
            je pourrai contribuer, apprendre et évoluer en tant que
            développeur Front-End Junior.
          </p>
          <Link
            href="/contact"
            className="mt-10 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-[0_0_25px_rgba(37,99,235,0.3)] transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Échanger sur une opportunité ↗
          </Link>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MON PROJET PROFESSIONNEL
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Ce que je recherche
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {objectives.map((objective) => (
              <article
                key={objective.number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-7 transition hover:-translate-y-1 hover:border-blue-500/50"
              >
                <span className="text-sm font-bold tracking-widest text-blue-400">
                  {objective.number}
                </span>
                <h3 className="mt-8 text-xl font-bold">
                  {objective.title}
                </h3>
                <p className="mt-4 leading-7 text-white/60">
                  {objective.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#050505] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MON PROFIL
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Développeur Front-End Junior
            </h2>
            <p className="mt-5 leading-8 text-white/60">
              Basé à Paris, je m'intéresse à la création d'interfaces
              modernes, à la qualité du code et au développement
              d'applications web.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-500/25 bg-[#080b12] p-7 sm:p-9">
            <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
              COORDONNÉES PROFESSIONNELLES
            </p>
            <h3 className="mt-5 text-2xl font-bold">Tayyib BASBUNAR</h3>
            <p className="mt-2 text-sm text-white/50">Paris, France</p>

            <div className="mt-7 space-y-4 border-t border-white/10 pt-6 text-sm">
              <a
                href="mailto:basbunartayyib@gmail.com"
                className="block break-all text-white/75 transition hover:text-blue-300"
              >
                basbunartayyib@gmail.com
              </a>
              <a
                href="tel:+33783072540"
                className="block text-white/75 transition hover:text-blue-300"
              >
                +33 7 83 07 25 40
              </a>
              <a
                href="https://www.linkedin.com/in/tayyib-basbunar/"
                target="_blank"
                rel="noreferrer"
                className="inline-block text-blue-400 transition hover:text-blue-300"
              >
                Profil LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-950/50 via-[#080808] to-black p-8 sm:p-14">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            ENTRONS EN CONTACT
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Une opportunité ou un projet à
            <span className="text-blue-400"> partager ?</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-white/60">
            Je serais ravi d'échanger avec vous et d'en apprendre davantage
            sur vos besoins.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Contacter Tayyib ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
