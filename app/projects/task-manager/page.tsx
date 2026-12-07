
import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "Clarté",
    description:
      "Une interface structurée pour rendre les informations faciles à comprendre.",
  },
  {
    number: "02",
    title: "Organisation",
    description:
      "Une présentation pensée autour de la gestion et du suivi des tâches.",
  },
  {
    number: "03",
    title: "Simplicité",
    description:
      "Une expérience visuelle épurée qui favorise une navigation intuitive.",
  },
];

export default function TaskManagerProjectPage() {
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
              Projet 03 · Organisation
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Task
              <span className="block text-blue-400">Manager</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
              Un projet consacré à l'organisation des tâches et à la
              conception d'une interface claire pour visualiser le travail
              à accomplir.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Organisation", "Gestion des tâches", "Interface web"].map(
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

          <div className="rounded-3xl border border-blue-500/30 bg-[#080808] p-5 shadow-[0_0_70px_rgba(23,107,255,0.12)] sm:p-8">
            <div className="mb-7 flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/45">
                  Aperçu du projet
                </p>
                <h2 className="mt-2 text-xl font-bold">Espace de travail</h2>
              </div>
              <span className="h-3 w-3 rounded-full bg-blue-400 shadow-[0_0_15px_#176bff]" />
            </div>

            <div className="space-y-4">
              {[
                { label: "Préparer le projet", state: "À organiser" },
                { label: "Structurer l'interface", state: "En cours" },
                { label: "Vérifier la présentation", state: "À examiner" },
              ].map((task, index) => (
                <div
                  key={task.label}
                  className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-500/10 text-xs text-blue-300">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{task.label}</p>
                    <p className="mt-1 text-xs text-white/40">{task.state}</p>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                </div>
              ))}
            </div>

            <p className="mt-5 text-center text-xs text-white/35">
              Illustration de présentation — pas une capture réelle du projet
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
            Principes de conception
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Organiser le travail avec clarté.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((item) => (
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
            Découvrir les autres projets
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/65">
            Explorez les autres réalisations du portfolio.
          </p>
          <Link
            href="/projects"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Retour aux projets →
          </Link>
        </section>
      </div>
    </main>
  );
}