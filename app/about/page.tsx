
import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Apprentissage continu",
    description:
      "Développer constamment mes connaissances et découvrir de nouvelles approches pour progresser dans le domaine du développement.",
  },
  {
    number: "02",
    title: "Résolution de problèmes",
    description:
      "Analyser les besoins, comprendre les défis techniques et construire des solutions adaptées et fonctionnelles.",
  },
  {
    number: "03",
    title: "Qualité du développement",
    description:
      "Accorder de l’importance à la lisibilité du code, à la structure des projets et à la qualité de l’expérience utilisateur.",
  },
  {
    number: "04",
    title: "Travail en équipe",
    description:
      "Partager les idées, communiquer efficacement et apprendre auprès d’autres développeurs pour atteindre un objectif commun.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* INTRODUCTION */}
      <section className="relative border-b border-white/10 px-6 pb-20 pt-28 sm:px-10 lg:px-16 lg:pb-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-blue-400">
            À propos de moi
          </p>

          <h1 className="mt-7 max-w-5xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Derrière chaque ligne de code,
            <span className="block text-blue-500">
              une ambition.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-white/70">
            Je suis Tayyib BASBUNAR, développeur Front-End basé à Paris,
            passionné par la création d’expériences numériques modernes et
            fonctionnelles.
          </p>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-[0_0_25px_rgba(37,99,235,0.3)] transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Voir mes réalisations ↗
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/20 px-7 py-4 text-sm font-bold text-white transition hover:border-blue-400 hover:bg-blue-500/10"
            >
              Me contacter
            </Link>
          </div>
        </div>
      </section>

      {/* PROFILE AND JOURNEY */}
      <section className="relative px-6 py-24 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

        <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-2xl border border-blue-500/25 bg-[#070b13] p-8 shadow-[0_0_60px_rgba(0,80,255,0.12)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.19),transparent_65%)]" />

              <div className="relative text-center">
                <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl border border-blue-400/50 bg-blue-600/15 text-5xl font-black tracking-tight text-white shadow-[0_0_50px_rgba(37,99,235,0.25)]">
                  <span>C</span>
                  <span className="text-blue-400">B</span>
                </div>

                <h2 className="mt-8 text-2xl font-bold">
                  Tayyib BASBUNAR
                </h2>
                <p className="mt-2 text-sm text-blue-300">
                  Développeur Front-End Junior
                </p>
                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  Paris, France
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#080808] p-6">
              <p className="text-xs font-bold tracking-[0.25em] text-blue-400">
                MON OBJECTIF
              </p>
              <p className="mt-4 leading-7 text-white/70">
                Intégrer une équipe de développement en tant que développeur
                Junior, participer à des projets concrets, apprendre auprès
                de développeurs expérimentés et apporter une contribution
                utile à chaque projet.
              </p>
            </div>
          </div>

          <div className="lg:pt-5">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MON PARCOURS ET MA VISION
            </p>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Le développement, bien plus que du code.
            </h2>

            <div className="mt-8 space-y-6 text-base leading-8 text-white/70">
              <p>
                Le développement web représente pour moi bien plus que
                l’écriture de code. C’est une manière de résoudre des
                problèmes, de transformer des idées en produits concrets et
                de créer des expériences utiles.
              </p>

              <p>
                Je développe mes compétences dans l’écosystème JavaScript,
                notamment avec React, Next.js, TypeScript et React Native.
                Je m’intéresse particulièrement à la qualité du code, à
                l’expérience utilisateur et aux bonnes pratiques de
                développement.
              </p>

              <p>
                Chaque projet est une occasion de mettre mes connaissances
                en pratique, de relever de nouveaux défis et de progresser
                en tant que développeur.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-2xl font-black text-blue-400">01</p>
                <p className="mt-2 text-sm font-semibold">Curiosité technique</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <p className="text-2xl font-black text-blue-400">02</p>
                <p className="mt-2 text-sm font-semibold">Esprit d’évolution</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="border-y border-white/10 bg-[#050505] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            CE QUI ME GUIDE
          </p>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
              Les principes qui orientent mon travail.
            </h2>
            <p className="max-w-md leading-7 text-white/55">
              Une approche fondée sur la progression, la réflexion et
              l’envie de produire un travail de qualité.
            </p>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {values.map((value) => (
              <article
                key={value.number}
                className="group rounded-2xl border border-white/10 bg-[#090909] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-[#0b101b]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-blue-400">
                    {value.number}
                  </span>
                  <span className="text-2xl text-white/20 transition group-hover:text-blue-400">
                    ↗
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold">
                  {value.title}
                </h3>
                <p className="mt-4 leading-7 text-white/60">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-950/50 via-[#080808] to-black p-8 sm:p-14">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            ET MAINTENANT ?
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Découvrons ce que nous pouvons
            <span className="text-blue-400"> construire ensemble.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-white/65">
            Je suis ouvert aux opportunités professionnelles et aux
            échanges autour de projets de développement.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Entrer en contact ↗
          </Link>
        </div>
      </section>
    </main>
  );
}