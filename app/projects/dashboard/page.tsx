
import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Interface utilisateur",
    description:
      "Une présentation structurée pour faciliter la lecture des informations et la navigation.",
  },
  {
    number: "02",
    title: "Organisation des données",
    description:
      "Une approche claire de la présentation des informations dans une interface web.",
  },
  {
    number: "03",
    title: "Expérience utilisateur",
    description:
      "Une attention particulière portée à la hiérarchie visuelle et à la simplicité d'utilisation.",
  },
];

export default function DashboardProjectPage() {
  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-32 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/projects"
          className="text-sm text-blue-400 transition hover:text-white"
        >
          ← Retour aux projets
        </Link>

        <section className="grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              Projet 01 · Interface web
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Dashboard
              <span className="block text-blue-400">Web</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
              Un projet d'interface web centré sur la présentation
              structurée des informations, la clarté visuelle et
              l'expérience utilisateur.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Interface utilisateur", "Organisation", "Design web"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-blue-500/30 bg-[#080808] p-5 shadow-[0_0_70px_rgba(23,107,255,0.12)] sm:p-8">
            <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/45">
                  Aperçu du projet
                </p>
                <h2 className="mt-2 text-xl font-bold">Tableau de bord</h2>
              </div>
              <span className="h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_#176bff]" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {["Vue générale", "Données", "Activité", "Rapports"].map(
                (item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >
                    <div className="mb-5 h-8 w-8 rounded-lg bg-blue-500/15 ring-1 ring-blue-500/30" />
                    <p className="text-sm font-semibold">{item}</p>
                    <p className="mt-2 text-xs text-white/40">
                      Section {index + 1}
                    </p>
                  </div>
                )
              )}
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="mb-5 text-sm font-semibold">Structure visuelle</p>
              <div className="flex h-24 items-end gap-3">
                {[42, 68, 52, 88, 60, 100, 74, 92].map((height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-blue-400"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
            <p className="mt-5 text-center text-xs text-white/35">
              Illustration de présentation — pas une capture réelle du projet
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
            Approche du projet
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Une interface pensée avec méthode.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-7 transition hover:border-blue-500/50"
              >
                <span className="text-sm font-bold text-blue-400">
                  {item.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/60">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-blue-500/25 bg-blue-500/[0.06] p-8 sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Découvrir les autres réalisations
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/65">
            Retrouvez les autres projets présentés dans le portfolio.
          </p>
          <Link
            href="/projects"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Voir tous les projets →
          </Link>
        </section>
      </div>
    </main>
  );
}