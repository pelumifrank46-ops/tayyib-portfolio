
"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";

const content = {
  FR: {
    eyebrow: "MON PORTFOLIO",
    title: "Projets sélectionnés",
    description:
      "Découvrez une sélection de projets de démonstration conçus pour présenter mes compétences en développement web, interfaces interactives et expériences numériques.",
    demo: "Projet de démonstration",
    view: "Voir le projet",
    technologies: "Technologies",
    back: "Retour à l'accueil",
    projects: [
      {
        number: "01",
        name: "Maison Élégance",
        category: "E-commerce & développement web",
        description:
          "Une boutique de mode élégante avec catalogue de produits, pages détaillées, recherche, filtres par catégorie et panier interactif.",
        features: [
          "Catalogue de produits",
          "Pages produits détaillées",
          "Panier interactif",
          "Recherche et filtres",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        href: "/projects/ecommerce",
        visual: "ME",
        theme: "from-[#253d35] to-[#101f1a]",
      },
      {
        number: "02",
        name: "Pulse Analytics",
        category: "Dashboard & visualisation de données",
        description:
          "Un tableau de bord analytique présentant des indicateurs de performance, des graphiques interactifs et un tableau de transactions.",
        features: [
          "Cartes de statistiques",
          "Graphiques dynamiques",
          "Filtres de période",
          "Tableau de transactions",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        href: "/projects/dashboard",
        visual: "PA",
        theme: "from-[#153e5a] to-[#111b32]",
      },
      {
        number: "03",
        name: "TaskFlow",
        category: "Application de gestion des tâches",
        description:
          "Une application de productivité permettant de créer des tâches, de suivre leur progression et d'organiser les activités quotidiennes.",
        features: [
          "Création de tâches",
          "Suivi de progression",
          "Filtres de tâches",
          "Sauvegarde dans le navigateur",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        href: "/projects/task-manager",
        visual: "TF",
        theme: "from-[#49347a] to-[#21183e]",
      },
    ],
  },
  EN: {
    eyebrow: "MY PORTFOLIO",
    title: "Selected Projects",
    description:
      "Explore a selection of demonstration projects created to showcase my skills in web development, interactive interfaces, and digital experiences.",
    demo: "Portfolio demonstration",
    view: "View project",
    technologies: "Technologies",
    back: "Back to home",
    projects: [
      {
        number: "01",
        name: "Maison Élégance",
        category: "E-commerce & Web Development",
        description:
          "A refined fashion storefront featuring a product catalogue, individual product pages, search, category filters, and an interactive shopping cart.",
        features: [
          "Product catalogue",
          "Individual product pages",
          "Interactive shopping cart",
          "Search and category filters",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        href: "/projects/ecommerce",
        visual: "ME",
        theme: "from-[#253d35] to-[#101f1a]",
      },
      {
        number: "02",
        name: "Pulse Analytics",
        category: "Dashboard & Data Visualization",
        description:
          "An analytics dashboard featuring performance indicators, interactive charts, period filters, and a transaction table.",
        features: [
          "Performance summary cards",
          "Interactive charts",
          "Date-range filters",
          "Transaction table",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        href: "/projects/dashboard",
        visual: "PA",
        theme: "from-[#153e5a] to-[#111b32]",
      },
      {
        number: "03",
        name: "TaskFlow",
        category: "Task Management Application",
        description:
          "A productivity application for creating tasks, tracking progress, and organising everyday activities.",
        features: [
          "Task creation",
          "Progress tracking",
          "Task filters",
          "Browser-based storage",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        href: "/projects/task-manager",
        visual: "TF",
        theme: "from-[#49347a] to-[#21183e]",
      },
    ],
  },
};

export default function ProjectsPage() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="min-h-screen bg-[#080d19] px-5 py-20 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
        >
          ← {t.back}
        </Link>

        <header className="mb-14 mt-12 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.3em] text-cyan-400">
            {t.eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {t.title}
            <span className="text-cyan-400">.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            {t.description}
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          {t.projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#101827] transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <div
                className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.theme}`}
              >
                <div className="absolute -right-12 -top-16 h-56 w-56 rounded-full border border-white/10" />
                <div className="absolute -bottom-24 -left-12 h-64 w-64 rounded-full border border-white/10" />

                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-4xl font-bold tracking-wider text-white shadow-2xl backdrop-blur-sm">
                  {project.visual}
                </div>

                <span className="absolute left-6 top-6 rounded-full border border-white/20 bg-black/20 px-3 py-1 text-xs font-medium text-white">
                  {t.demo}
                </span>

                <span className="absolute bottom-6 right-6 text-sm font-semibold tracking-widest text-white/60">
                  {project.number}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
                  {project.category}
                </p>

                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                  {project.name}
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-sm text-slate-300"
                    >
                      <span className="text-cyan-400">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    {t.technologies}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={project.href}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 px-5 py-3.5 text-sm font-bold text-[#080d19] transition hover:bg-cyan-300"
                >
                  {t.view}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <footer className="mt-16 border-t border-white/10 pt-7 text-center text-sm text-slate-500">
          {language === "FR"
            ? "Tous les projets présentés sont des démonstrations de portfolio avec des données fictives."
            : "All projects presented are portfolio demonstrations using sample data."}
        </footer>
      </div>
    </main>
  );
}
