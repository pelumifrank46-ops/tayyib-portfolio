
import Link from "next/link";

const technologies = [
  "JavaScript",
  "TypeScript",
  "React",
  "React Native",
  "Next.js",
  "Redux",
  "REST API",
  "MySQL",
  "MongoDB",
  "GraphQL",
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* HERO */}
      <section className="relative isolate flex min-h-[720px] items-center border-b border-white/10 px-6 py-24 sm:px-10 lg:min-h-[790px] lg:px-16">
        <div
          className="pointer-events-none absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full blur-[150px]"
          style={{ background: "rgba(0, 91, 255, 0.20)" }}
        />
        <div
          className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[350px] w-[350px] rounded-full blur-[130px]"
          style={{ background: "rgba(0, 72, 255, 0.12)" }}
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10">
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-200">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-400 shadow-[0_0_12px_#3b82f6]" />
              À la recherche d’une opportunité
            </div>

            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-white/60">
              Bonjour, je suis
            </p>

            <h1 className="text-5xl font-black leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
              Tayyib
              <br />
              <span className="text-white">BASBUNAR</span>
              <span className="text-blue-500">.</span>
            </h1>

            <h2 className="mt-8 text-2xl font-semibold text-blue-400 sm:text-3xl">
              Développeur Front-End Junior
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
              Je conçois et développe des expériences web modernes,
              intuitives et performantes. Passionné par le développement,
              je transforme les idées en solutions numériques fonctionnelles.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(37,99,235,0.35)] transition hover:-translate-y-1 hover:bg-blue-500"
              >
                Découvrir mes projets <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-blue-400 hover:bg-blue-500/10"
              >
                Me contacter
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-3 text-sm text-white/55">
              <span className="text-lg text-blue-400">⌖</span>
              Basé à Paris, France
            </div>
          </div>

          {/* TECHNOLOGY VISUAL */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute inset-8 rounded-full bg-blue-600/20 blur-[90px]" />

            <div className="relative rounded-2xl border border-blue-400/30 bg-[#070b13] p-3 shadow-[0_0_70px_rgba(0,80,255,0.18)] sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 px-2 pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <span className="text-[10px] tracking-[0.25em] text-white/40">
                  DIGITAL WORKSPACE
                </span>
                <span className="text-xs text-blue-400">● LIVE</span>
              </div>

              <div className="grid grid-cols-[62px_1fr] gap-3 pt-4 sm:grid-cols-[76px_1fr] sm:gap-5">
                <div className="flex flex-col items-center gap-5 rounded-xl border border-white/10 bg-white/[0.03] py-5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-black text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                    CB
                  </div>
                  <div className="h-7 w-7 rounded-lg bg-blue-500/20" />
                  <div className="h-7 w-7 rounded-lg bg-white/10" />
                  <div className="h-7 w-7 rounded-lg bg-white/10" />
                  <div className="h-7 w-7 rounded-lg bg-white/10" />
                </div>

                <div className="min-w-0 space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 sm:p-5">
                    <p className="text-[10px] font-semibold tracking-[0.25em] text-blue-400">
                      INTERFACE & DÉVELOPPEMENT
                    </p>
                    <h3 className="mt-3 text-xl font-bold sm:text-2xl">
                      Construire le futur
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-white/45">
                      Des idées transformées en expériences numériques.
                    </p>
                    <div className="mt-5 flex items-end gap-2">
                      <div className="h-12 flex-1 rounded-t-md bg-blue-600/25" />
                      <div className="h-20 flex-1 rounded-t-md bg-blue-600/40" />
                      <div className="h-14 flex-1 rounded-t-md bg-blue-500/30" />
                      <div className="h-28 flex-1 rounded-t-md bg-blue-500/60 shadow-[0_0_20px_rgba(37,99,235,0.25)]" />
                      <div className="h-20 flex-1 rounded-t-md bg-blue-600/40" />
                      <div className="h-32 flex-1 rounded-t-md bg-blue-500/70 shadow-[0_0_25px_rgba(37,99,235,0.3)]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                      <p className="text-[10px] tracking-wider text-white/40">
                        FRONT-END
                      </p>
                      <p className="mt-2 text-lg font-bold text-blue-300">
                        React
                      </p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-4/5 rounded-full bg-blue-500" />
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
                      <p className="text-[10px] tracking-wider text-white/40">
                        FRAMEWORK
                      </p>
                      <p className="mt-2 text-lg font-bold text-blue-300">
                        Next.js
                      </p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-3/4 rounded-full bg-blue-500" />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-blue-500/20 bg-blue-500/[0.07] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-white/80">
                        Aperçu du code
                      </span>
                      <span className="text-[10px] text-blue-300">
                        JavaScript
                      </span>
                    </div>
                    <div className="space-y-2 font-mono text-[10px] sm:text-xs">
                      <p className="text-purple-300">
                        const <span className="text-white">developer</span> ={" "}
                        <span className="text-green-300">{"{"}</span>
                      </p>
                      <p className="pl-4 text-white/70">
                        name: <span className="text-green-300">"Tayyib"</span>,
                      </p>
                      <p className="pl-4 text-white/70">
                        focus: <span className="text-green-300">"Front-End"</span>,
                      </p>
                      <p className="pl-4 text-white/70">
                        passion: <span className="text-green-300">"Créer"</span>
                      </p>
                      <p className="text-green-300">{"}"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-5 hidden rounded-xl border border-blue-400/30 bg-[#080d18] px-5 py-4 shadow-[0_0_35px_rgba(37,99,235,0.2)] sm:block">
              <p className="text-[10px] tracking-widest text-white/45">
                CRÉATIVITÉ
              </p>
              <p className="mt-1 font-bold text-blue-300">
                Code. Design. Innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="border-b border-white/10 bg-[#050505] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              MON ENVIRONNEMENT TECHNIQUE
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Technologies <span className="text-blue-500">&</span> outils
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-medium text-white/80 transition hover:border-blue-500/60 hover:bg-blue-500/10 hover:text-white"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="relative overflow-hidden bg-black px-6 py-24 sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              LE DÉVELOPPEUR
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Créer des expériences numériques{" "}
              <span className="text-blue-500">avec passion.</span>
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-white/70">
              Je suis Tayyib BASBUNAR, développeur Front-End passionné par la
              création d’interfaces modernes et l’apprentissage continu. Mon
              objectif est de contribuer à des projets concrets au sein d’une
              équipe de développement.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 border-b border-blue-500 pb-2 text-sm font-bold text-white transition hover:gap-5 hover:text-blue-300"
            >
              En savoir plus sur moi <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="border-t border-white/10 bg-[#050505] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-950/50 via-[#080808] to-black p-8 shadow-[0_0_70px_rgba(0,75,255,0.10)] sm:p-14">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            TRAVAILLONS ENSEMBLE
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Construisons quelque chose{" "}
            <span className="text-blue-400">ensemble.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-white/65">
            Vous recrutez un développeur Junior ou souhaitez échanger autour
            d’un projet ? Je serais ravi de discuter avec vous.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-[0_0_25px_rgba(37,99,235,0.3)] transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Me contacter <span className="ml-3" aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}