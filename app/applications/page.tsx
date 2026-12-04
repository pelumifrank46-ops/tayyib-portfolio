
"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";

export default function ApplicationsPage() {
  const { language } = useLanguage();

  const content = {
    FR: {
      label: "APPLICATIONS",
      title: "Créer des applications utiles et intuitives.",
      intro:
        "Je m'intéresse au développement d'applications modernes qui associent fonctionnalité, simplicité et expérience utilisateur.",
      categories: [
        {
          number: "01",
          title: "Applications Web",
          description:
            "Des applications web interactives, accessibles et adaptées aux différents écrans.",
          technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          number: "02",
          title: "Applications Mobiles",
          description:
            "Explorer la création d'expériences mobiles modernes avec une approche centrée sur l'utilisateur.",
          technologies: ["React Native", "JavaScript"],
        },
        {
          number: "03",
          title: "Interfaces Interactives",
          description:
            "Concevoir des interfaces dynamiques avec des composants réutilisables et une navigation intuitive.",
          technologies: ["React.js", "CSS", "JavaScript"],
        },
      ],
      approach: "Mon approche du développement",
      approachText:
        "Je privilégie une architecture claire, des composants réutilisables, un code maintenable et une expérience cohérente sur tous les appareils.",
      back: "Retour à l'accueil",
      contact: "Me contacter",
    },
    EN: {
      label: "APPLICATIONS",
      title: "Building useful and intuitive applications.",
      intro:
        "I'm interested in developing modern applications that combine functionality, simplicity and user experience.",
      categories: [
        {
          number: "01",
          title: "Web Applications",
          description:
            "Interactive and accessible web applications designed for different screen sizes.",
          technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
        },
        {
          number: "02",
          title: "Mobile Applications",
          description:
            "Exploring modern mobile experiences through a user-focused development approach.",
          technologies: ["React Native", "JavaScript"],
        },
        {
          number: "03",
          title: "Interactive Interfaces",
          description:
            "Creating dynamic interfaces with reusable components and intuitive navigation.",
          technologies: ["React.js", "CSS", "JavaScript"],
        },
      ],
      approach: "My development approach",
      approachText:
        "I focus on clear architecture, reusable components, maintainable code and a consistent experience across devices.",
      back: "Back to home",
      contact: "Contact me",
    },
  };

  const t = content[language];

  return (
    <main className="min-h-screen bg-[#090d14] text-white">
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <p className="mb-7 text-xs font-bold tracking-[0.35em] text-cyan-400">
          {t.label}
        </p>

        <h1 className="max-w-5xl text-5xl font-bold leading-tight sm:text-7xl">
          {t.title}
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-9 text-gray-400">
          {t.intro}
        </p>

        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {t.categories.map((category) => (
            <article
              key={category.number}
              className="group rounded-3xl border border-white/10 bg-[#111a27] p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
            >
              <span className="text-3xl font-bold text-cyan-400">
                {category.number}
              </span>

              <div className="my-9 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-2xl text-cyan-400">
                {category.number === "01"
                  ? "</>"
                  : category.number === "02"
                    ? "▣"
                    : "✳"}
              </div>

              <h2 className="text-2xl font-bold">
                {category.title}
              </h2>

              <p className="mt-5 min-h-24 leading-8 text-gray-400">
                {category.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {category.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-[#090d14] px-3 py-2 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-20 rounded-3xl border border-cyan-400/20 bg-[#111a27] p-8 md:p-12">
          <p className="text-xs font-bold tracking-[0.3em] text-cyan-400">
            DEVELOPMENT PHILOSOPHY
          </p>

          <h2 className="mt-6 text-3xl font-bold">
            {t.approach}
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            {t.approachText}
          </p>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/"
            className="text-sm text-gray-400 transition hover:text-cyan-400"
          >
            ← {t.back}
          </Link>

          <Link
            href="/contact"
            className="rounded-full bg-cyan-400 px-7 py-4 font-bold text-[#090d14] transition hover:bg-cyan-300"
          >
            {t.contact} ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
