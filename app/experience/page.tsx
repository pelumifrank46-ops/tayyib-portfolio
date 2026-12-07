
import Link from "next/link";

const stages = [
  {
    number: "01",
    title: "Découverte du développement",
    description:
      "Développer un intérêt pour la création numérique, comprendre les fondamentaux du développement web et découvrir les technologies du Front-End.",
    tag: "FONDAMENTAUX",
  },
  {
    number: "02",
    title: "Développement des compétences",
    description:
      "Approfondir les connaissances dans l'écosystème JavaScript et explorer des technologies comme React, Next.js, TypeScript et React Native.",
    tag: "APPRENTISSAGE TECHNIQUE",
  },
  {
    number: "03",
    title: "Mise en pratique",
    description:
      "Mettre les connaissances en application à travers des projets web, travailler sur les interfaces et progresser dans la structuration du code.",
    tag: "PROJETS PRATIQUES",
  },
  {
    number: "04",
    title: "Évolution professionnelle",
    description:
      "Continuer à apprendre, renforcer les compétences techniques et rejoindre une équipe pour contribuer à des projets concrets.",
    tag: "OBJECTIF",
  },
];

export default function ExperiencePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative border-b border-white/10 px-6 pb-20 pt-28 sm:px-10 lg:px-16 lg:pb-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.35em] text-blue-400">
            MON PARCOURS
          </p>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Apprendre, construire
            <span className="block text-blue-500">et progresser.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-white/65">
            Mon parcours dans le développement Front-End s'inscrit dans une
            démarche d'apprentissage continu, de pratique et d'amélioration.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MON ÉVOLUTION
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Un parcours en construction
            </h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/55">
              Les étapes qui décrivent mon orientation et ma progression
              dans le développement web.
            </p>
          </div>

          <div className="relative space-y-6 before:absolute before:bottom-10 before:left-[27px] before:top-10 before:w-px before:bg-blue-500/30 sm:before:left-[35px]">
            {stages.map((stage) => (
              <article
                key={stage.number}
                className="relative grid grid-cols-[56px_1fr] gap-5 sm:grid-cols-[72px_1fr] sm:gap-7"
              >
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-blue-500/40 bg-[#080d18] text-sm font-black text-blue-400 shadow-[0_0_25px_rgba(37,99,235,0.12)] sm:h-[72px] sm:w-[72px]">
                  {stage.number}
                </div>

                <div className="rounded-2xl border border-white/10 bg-[#080808] p-6 transition hover:border-blue-500/40 sm:p-8">
                  <p className="text-[10px] font-bold tracking-[0.25em] text-blue-400">
                    {stage.tag}
                  </p>
                  <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                    {stage.title}
                  </h3>
                  <p className="mt-4 leading-7 text-white/60">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#050505] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MA DÉMARCHE
            </p>
            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Progresser par la pratique.
            </h2>
          </div>
          <p className="leading-8 text-white/60">
            Je souhaite continuer à développer mes compétences à travers
            des réalisations concrètes, des échanges techniques et une
            collaboration avec des professionnels du développement.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-950/50 via-[#080808] to-black p-8 sm:p-14">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            POUR LA SUITE
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Prêt à relever de
            <span className="text-blue-400"> nouveaux défis.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-white/60">
            Découvrez mes compétences et mes réalisations, ou contactez-moi
            pour échanger autour d'une opportunité.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/projects" className="rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-500">
              Voir mes projets ↗
            </Link>
            <Link href="/contact" className="rounded-lg border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-blue-400">
              Me contacter
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
