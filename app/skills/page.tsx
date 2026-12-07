
import Link from "next/link";

const skillGroups = [
  {
    number: "01",
    title: "Développement Front-End",
    description:
      "Création d'interfaces web modernes, interactives et adaptées aux différents écrans.",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "React Native"],
  },
  {
    number: "02",
    title: "Gestion des données et état",
    description:
      "Organisation des données et gestion des états dans les applications.",
    skills: ["Redux", "MySQL", "MongoDB"],
  },
  {
    number: "03",
    title: "Communication et API",
    description:
      "Échange de données entre les applications et les services externes.",
    skills: ["REST API", "GraphQL"],
  },
];

export default function SkillsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative border-b border-white/10 px-6 pb-20 pt-28 sm:px-10 lg:px-16 lg:pb-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.35em] text-blue-400">
            MON SAVOIR-FAIRE
          </p>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Compétences
            <span className="text-blue-500"> techniques.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-white/65">
            Les technologies et outils que j’utilise et que je développe
            dans mon parcours de développeur Front-End.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
                ENVIRONNEMENT TECHNIQUE
              </p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Technologies & outils
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/50">
              Un ensemble de technologies pour concevoir, développer et
              structurer des applications numériques.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.number}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#080808] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-600/10 blur-[65px] transition group-hover:bg-blue-600/20" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-widest text-blue-400">
                      {group.number}
                    </span>
                    <span className="text-2xl text-white/20 transition group-hover:text-blue-400">
                      ↗
                    </span>
                  </div>

                  <h3 className="mt-9 text-xl font-bold">{group.title}</h3>
                  <p className="mt-4 min-h-[84px] text-sm leading-7 text-white/55">
                    {group.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-blue-500/20 bg-blue-500/[0.07] px-3 py-2 text-xs font-semibold text-blue-100 transition hover:border-blue-400/60 hover:bg-blue-500/15"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#050505] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MA PHILOSOPHIE
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Apprendre.
              <span className="block text-blue-400">Pratiquer.</span>
              Progresser.
            </h2>
          </div>

          <p className="text-base leading-8 text-white/65">
            Le développement informatique évolue constamment. Je considère
            chaque projet comme une occasion de mettre mes connaissances en
            pratique, d'approfondir mes compétences et de découvrir de
            nouvelles façons de construire des solutions utiles.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-950/50 via-[#080808] to-black p-8 sm:p-14">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            METTRE LES COMPÉTENCES EN PRATIQUE
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Découvrez mes projets
            <span className="text-blue-400"> en développement.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-white/60">
            Explorez les applications et réalisations qui illustrent mon
            approche du développement.
          </p>
          <Link
            href="/projects"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Explorer mes projets ↗
          </Link>
        </div>
      </section>
    </main>
  );
}