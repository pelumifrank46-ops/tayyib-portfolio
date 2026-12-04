
"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";

export default function ExperiencePage() {
  const { language } = useLanguage();

  const content = {
    FR: {
      label: "MON PARCOURS",
      title: "Un parcours guidé par la curiosité et l'évolution.",
      intro:
        "Chaque étape de mon apprentissage contribue à construire mon identité de développeur et à renforcer mes compétences techniques.",
      journey: "Mon parcours",
      education: "Formation & apprentissage",
      educationText:
        "Développement continu de mes compétences en développement web à travers l'apprentissage des technologies modernes, la pratique et la réalisation de projets.",
      current: "Développement de mes compétences",
      currentText:
        "Approfondissement de mes connaissances en HTML, CSS, JavaScript, TypeScript, React.js et Next.js, avec un intérêt particulier pour les interfaces modernes et responsives.",
      objective: "Mon prochain objectif",
      objectiveText:
        "Rejoindre une équipe de développement en tant que développeur Front-End Junior, contribuer à des projets concrets et continuer à progresser dans un environnement professionnel.",
      qualities: "Mes atouts professionnels",
      qualitiesList: [
        "Curiosité et apprentissage continu",
        "Adaptabilité face aux nouvelles technologies",
        "Organisation et rigueur",
        "Esprit d'équipe et communication",
      ],
      note: "Construire aujourd'hui, progresser demain.",
      back: "Retour à l'accueil",
      contact: "Me contacter",
    },
    EN: {
      label: "MY JOURNEY",
      title: "A journey driven by curiosity and growth.",
      intro:
        "Every stage of my learning journey helps shape my identity as a developer and strengthen my technical skills.",
      journey: "My journey",
      education: "Education & Learning",
      educationText:
        "Continuously developing my web development skills through learning modern technologies, hands-on practice and building projects.",
      current: "Developing my technical skills",
      currentText:
        "Strengthening my knowledge of HTML, CSS, JavaScript, TypeScript, React.js and Next.js, with a particular interest in modern and responsive interfaces.",
      objective: "My next objective",
      objectiveText:
        "Join a development team as a Junior Front-End Developer, contribute to real projects and continue growing in a professional environment.",
      qualities: "My professional strengths",
      qualitiesList: [
        "Curiosity and continuous learning",
        "Adaptability to new technologies",
        "Organization and attention to detail",
        "Teamwork and communication",
      ],
      note: "Build today, grow tomorrow.",
      back: "Back to home",
      contact: "Contact me",
    },
  };

  const t = content[language];

  const experiences = [
    {
      title: t.education,
      description: t.educationText,
      number: "01",
    },
    {
      title: t.current,
      description: t.currentText,
      number: "02",
    },
    {
      title: t.objective,
      description: t.objectiveText,
      number: "03",
    },
  ];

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

        <div className="mt-20">
          <h2 className="mb-12 text-3xl font-bold">{t.journey}</h2>

          <div className="space-y-6">
            {experiences.map((item) => (
              <article
                key={item.number}
                className="grid gap-6 rounded-3xl border border-white/10 bg-[#111a27] p-8 transition hover:border-cyan-400/40 md:grid-cols-[90px_1fr]"
              >
                <span className="text-3xl font-bold text-cyan-400">
                  {item.number}
                </span>

                <div>
                  <h3 className="text-2xl font-bold">{item.title}</h3>

                  <p className="mt-5 max-w-3xl leading-8 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold">{t.qualities}</h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.qualitiesList.map((quality, index) => (
              <div
                key={quality}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111a27] p-6"
              >
                <span className="font-bold text-cyan-400">
                  0{index + 1}
                </span>

                <p className="text-gray-300">{quality}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 rounded-3xl border border-cyan-400/20 bg-[#111a27] p-10">
          <h2 className="text-3xl font-bold">{t.note}</h2>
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
