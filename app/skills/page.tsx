
"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";

export default function SkillsPage() {
  const { language } = useLanguage();

  const content = {
    FR: {
      label: "MES COMPÉTENCES",
      title: "Les technologies au service des idées.",
      intro:
        "Je développe mes compétences techniques à travers la pratique, l'apprentissage continu et la réalisation de projets concrets.",
      frontend: "Développement Front-End",
      mobile: "Développement Mobile",
      tools: "Outils & Environnement",
      workflow: "Méthodes de travail",
      levels: "Technologies maîtrisées et étudiées",
      categories: [
        {
          title: "Front-End",
          description: "Création d'interfaces web modernes, interactives et responsives.",
          skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
        },
        {
          title: "Développement Mobile",
          description: "Exploration du développement d'applications mobiles.",
          skills: ["React Native"],
        },
        {
          title: "Outils & Environnement",
          description: "Outils utilisés pour développer, organiser et gérer les projets.",
          skills: ["Git", "GitHub", "VS Code", "npm", "Figma"],
        },
        {
          title: "Méthodes de travail",
          description: "Principes essentiels pour produire un code de qualité.",
          skills: ["Responsive Design", "Clean Code", "Debugging", "Component Architecture", "Problem Solving"],
        },
      ],
      note: "Une compétence se construit avec la pratique.",
      noteText:
        "Je continue d'apprendre, d'expérimenter et de renforcer mes connaissances afin de progresser en tant que développeur Front-End.",
      back: "Retour à l'accueil",
      contact: "Me contacter",
    },
    EN: {
      label: "MY SKILLS",
      title: "Technology turning ideas into reality.",
      intro:
        "I develop my technical skills through practice, continuous learning and building real-world projects.",
      frontend: "Front-End Development",
      mobile: "Mobile Development",
      tools: "Tools & Environment",
      workflow: "Development Practices",
      levels: "Technologies explored and studied",
      categories: [
        {
          title: "Front-End",
          description: "Building modern, interactive and responsive web interfaces.",
          skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
        },
        {
          title: "Mobile Development",
          description: "Exploring mobile application development.",
          skills: ["React Native"],
        },
        {
          title: "Tools & Environment",
          description: "Tools used to build, organize and manage development projects.",
          skills: ["Git", "GitHub", "VS Code", "npm", "Figma"],
        },
        {
          title: "Development Practices",
          description: "Essential principles for producing quality code.",
          skills: ["Responsive Design", "Clean Code", "Debugging", "Component Architecture", "Problem Solving"],
        },
      ],
      note: "Skills are built through practice.",
      noteText:
        "I continue learning, experimenting and strengthening my knowledge to grow as a Front-End Developer.",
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

        <h1 className="max-w-4xl text-5xl font-bold leading-tight sm:text-7xl">
          {t.title}
        </h1>

        <p className="mt-8 max-w-3xl text-lg leading-9 text-gray-400">
          {t.intro}
        </p>

        <div className="mt-20">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">{t.levels}</h2>
            <span className="text-xs tracking-widest text-cyan-400">
              FRONT-END / DEVELOPMENT
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {t.categories.map((category, index) => (
              <article
                key={category.title}
                className="group rounded-3xl border border-white/10 bg-[#111a27] p-8 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-cyan-400">
                    0{index + 1}
                  </span>
                  <span className="text-xs text-gray-600">
                    {index === 0 ? "CORE" : "SPECIALIZATION"}
                  </span>
                </div>

                <h2 className="mt-7 text-2xl font-bold">
                  {category.title}
                </h2>

                <p className="mt-3 leading-7 text-gray-400">
                  {category.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-[#090d14] px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400/50 hover:text-cyan-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 rounded-3xl border border-cyan-400/20 bg-[#111a27] p-8 md:p-12">
          <span className="text-xs font-bold tracking-[0.3em] text-cyan-400">
            CONTINUOUS GROWTH
          </span>

          <h2 className="mt-5 text-3xl font-bold">{t.note}</h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            {t.noteText}
          </p>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <Link
            href="/"
            className="text-sm text-gray-400 hover:text-cyan-400"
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