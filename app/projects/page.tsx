
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "APPLICATION WEB",
    title: "Tableau de bord",
    description:
      "Une interface de tableau de bord conçue pour présenter des informations et organiser des données dans un espace clair.",
    technologies: ["React", "TypeScript", "Interface utilisateur"],
    href: "/projects/dashboard",
    visual: "dashboard",
  },
  {
    number: "02",
    category: "COMMERCE ÉLECTRONIQUE",
    title: "Application e-commerce",
    description:
      "Une expérience de commerce en ligne avec une présentation de produits et une navigation pensée pour l'utilisateur.",
    technologies: ["React", "Next.js", "E-commerce"],
    href: "/projects/ecommerce",
    visual: "shop",
  },
  {
    number: "03",
    category: "GESTION DES TÂCHES",
    title: "Gestionnaire de tâches",
    description:
      "Une application dédiée à l'organisation des tâches et au suivi des activités dans une interface structurée.",
    technologies: ["React", "JavaScript", "Application web"],
    href: "/projects/task-manager",
    visual: "tasks",
  },
];

function ProjectVisual({ type }: { type: string }) {
  return (
    <div className="relative flex h-60 items-center justify-center overflow-hidden border-b border-white/10 bg-[#070b13] p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.19),transparent_70%)]" />

      {type === "dashboard" && (
        <div className="relative w-full max-w-sm rounded-xl border border-blue-400/30 bg-[#090e19] p-4 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-2 w-24 rounded bg-white/50" />
            <div className="h-5 w-5 rounded-md bg-blue-500/50" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
                <div className="h-1.5 w-10 rounded bg-white/20" />
                <div className="mt-3 h-4 w-8 rounded bg-blue-400/70" />
              </div>
            ))}
          </div>
          <div className="mt-3 flex h-20 items-end gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
            {[35, 65, 45, 85, 55, 95, 70].map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-sm bg-blue-500/70"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      )}

      {type === "shop" && (
        <div className="relative w-full max-w-sm rounded-xl border border-blue-400/30 bg-[#090e19] p-4 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-2 w-20 rounded bg-white/50" />
            <div className="flex gap-2">
              <div className="h-2 w-8 rounded bg-white/20" />
              <div className="h-2 w-8 rounded bg-white/20" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
                <div className="flex h-20 items-center justify-center rounded bg-blue-500/10">
                  <div className="h-10 w-8 rounded-md border border-blue-400/50 bg-blue-500/20" />
                </div>
                <div className="mt-3 h-1.5 w-full rounded bg-white/30" />
                <div className="mt-2 h-1.5 w-1/2 rounded bg-blue-400/70" />
              </div>
            ))}
          </div>
        </div>
      )}

      {type === "tasks" && (
        <div className="relative w-full max-w-sm rounded-xl border border-blue-400/30 bg-[#090e19] p-4 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-2 w-28 rounded bg-white/50" />
            <div className="h-5 w-14 rounded bg-blue-500/40" />
          </div>
          <div className="space-y-2">
            {["w-4/5", "w-full", "w-3/4", "w-5/6"].map((width, index) => (
              <div key={index} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] p-3">
                <div className="h-4 w-4 rounded border border-blue-400/60" />
                <div className={`h-1.5 ${width} rounded bg-white/35`} />
                <div className="h-2 w-2 rounded-full bg-blue-400" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative border-b border-white/10 px-6 pb-20 pt-28 sm:px-10 lg:px-16 lg:pb-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.35em] text-blue-400">
            MES RÉALISATIONS
          </p>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Des idées transformées
            <span className="block text-blue-500">en projets concrets.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-white/65">
            Découvrez une sélection de projets qui illustrent mon intérêt
            pour le développement web, la création d'interfaces et la
            conception d'applications.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
                PORTFOLIO
              </p>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Projets sélectionnés
              </h2>
            </div>
            <p className="text-sm text-white/45">
              {projects.length.toString().padStart(2, "0")} projets présentés
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#080808] transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
              >
                <ProjectVisual type={project.visual} />

                <div className="p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-bold tracking-[0.22em] text-blue-400">
                      {project.category}
                    </span>
                    <span className="text-sm font-semibold text-white/25">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 min-h-[72px] leading-7 text-white/60">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/65"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <Link
                      href={project.href}
                      className="inline-flex items-center gap-3 text-sm font-bold text-white transition group-hover:gap-5 group-hover:text-blue-300"
                    >
                      Découvrir le projet
                      <span className="text-blue-400">↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050505] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-2xl border border-blue-500/25 bg-gradient-to-br from-blue-950/50 via-[#080808] to-black p-8 sm:p-14">
          <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
            UN PROJET EN TÊTE ?
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Échangeons autour de
            <span className="text-blue-400"> vos idées.</span>
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-white/60">
            Je suis ouvert aux échanges professionnels et aux nouvelles
            opportunités dans le développement web.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
          >
            Me contacter ↗
          </Link>
        </div>
      </section>
    </main>
  );
}