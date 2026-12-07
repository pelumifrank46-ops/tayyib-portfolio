
import Link from "next/link";

const applications = [
  {
    number: "01",
    type: "APPLICATION WEB",
    title: "Tableau de bord",
    description:
      "Une interface dédiée à la visualisation et à l'organisation des informations dans un espace de travail structuré.",
    features: ["Présentation des données", "Interface organisée", "Navigation claire"],
    href: "/projects/dashboard",
  },
  {
    number: "02",
    type: "COMMERCE ÉLECTRONIQUE",
    title: "Application e-commerce",
    description:
      "Un projet autour de l'expérience d'achat en ligne, de la présentation des produits et de la navigation utilisateur.",
    features: ["Catalogue de produits", "Présentation des articles", "Expérience utilisateur"],
    href: "/projects/ecommerce",
  },
  {
    number: "03",
    type: "OUTIL DE PRODUCTIVITÉ",
    title: "Gestionnaire de tâches",
    description:
      "Une application conçue autour de l'organisation des activités et du suivi des tâches quotidiennes.",
    features: ["Organisation des tâches", "Suivi des activités", "Interface fonctionnelle"],
    href: "/projects/task-manager",
  },
];

export default function ApplicationsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <section className="relative border-b border-white/10 px-6 pb-20 pt-28 sm:px-10 lg:px-16 lg:pb-28">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.35em] text-blue-400">
            MES APPLICATIONS
          </p>
          <h1 className="mt-7 max-w-4xl text-5xl font-black leading-tight sm:text-6xl lg:text-7xl">
            Des solutions pensées
            <span className="block text-blue-500">pour le numérique.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-white/65">
            Découvrez les applications présentées dans mon portfolio :
            des projets qui explorent différentes facettes du développement
            web et de la conception d'interfaces.
          </p>
        </div>
      </section>

      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              EXPLORER
            </p>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Applications présentées
            </h2>
          </div>

          <div className="space-y-5">
            {applications.map((application) => (
              <article
                key={application.number}
                className="group grid gap-7 rounded-2xl border border-white/10 bg-[#080808] p-7 transition duration-300 hover:border-blue-500/50 sm:p-9 lg:grid-cols-[100px_1fr_auto] lg:items-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-xl font-black text-blue-400">
                  {application.number}
                </div>

                <div>
                  <p className="text-xs font-bold tracking-[0.22em] text-blue-400">
                    {application.type}
                  </p>
                  <h3 className="mt-3 text-2xl font-bold">
                    {application.title}
                  </h3>
                  <p className="mt-4 max-w-2xl leading-7 text-white/60">
                    {application.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {application.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/60"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={application.href}
                  className="inline-flex items-center gap-3 text-sm font-bold text-white transition group-hover:gap-5 group-hover:text-blue-300 lg:justify-self-end"
                >
                  Voir l'application
                  <span className="text-blue-400">↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050505] px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              DÉVELOPPEMENT & CRÉATIVITÉ
            </p>
            <h2 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Chaque application commence par
              <span className="text-blue-400"> une idée.</span>
            </h2>
          </div>

          <div>
            <p className="leading-8 text-white/60">
              Mon approche consiste à comprendre le besoin, structurer
              l'interface et développer une expérience numérique claire.
              Chaque réalisation est aussi une occasion de renforcer mes
              compétences techniques.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
            >
              Discuter d'un projet ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
