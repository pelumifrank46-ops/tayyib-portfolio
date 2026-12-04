
"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";

export default function AboutPage() {
  const { language } = useLanguage();

  const content = {
    FR: {
      label: "À PROPOS DE MOI",
      title: "Derrière chaque ligne de code, une ambition.",
      intro:
        "Je suis Tayyib BASBUNAR, développeur Front-End basé à Paris, passionné par la création d'expériences numériques modernes.",
      heading: "Mon parcours et ma vision",
      paragraph:
        "Le développement web représente pour moi bien plus que l'écriture de code. C'est une manière de résoudre des problèmes, de transformer des idées en produits concrets et de créer des expériences utiles.",
      paragraph2:
        "Je développe mes compétences dans l'écosystème JavaScript, notamment avec React.js, Next.js, TypeScript et React Native. Je m'intéresse particulièrement à la qualité du code, à l'expérience utilisateur et aux bonnes pratiques de développement.",
      objective: "Mon objectif professionnel",
      objectiveText:
        "Intégrer une équipe de développement en tant que développeur Junior, participer à des projets concrets, apprendre auprès de développeurs expérimentés et apporter une contribution utile à chaque projet.",
      values: "Ce qui me motive",
      valuesList: [
        ["Apprentissage continu", "Découvrir de nouvelles technologies et améliorer constamment mes compétences."],
        ["Résolution de problèmes", "Trouver des solutions simples et efficaces aux défis techniques."],
        ["Qualité du développement", "Écrire un code structuré, lisible et facile à maintenir."],
        ["Travail en équipe", "Partager des idées, collaborer et progresser collectivement."],
      ],
      role: "Développeur Front-End",
      back: "Retour à l'accueil",
      contact: "Me contacter",
    },
    EN: {
      label: "ABOUT ME",
      title: "Behind every line of code, an ambition.",
      intro:
        "I'm Tayyib BASBUNAR, a Front-End Developer based in Paris, passionate about creating modern digital experiences.",
      heading: "My journey and vision",
      paragraph:
        "For me, web development is more than writing code. It's a way to solve problems, transform ideas into real products and create useful experiences.",
      paragraph2:
        "I'm developing my skills within the JavaScript ecosystem, particularly React.js, Next.js, TypeScript and React Native. I'm especially interested in code quality, user experience and development best practices.",
      objective: "My professional objective",
      objectiveText:
        "To join a development team as a Junior Developer, contribute to real projects, learn from experienced developers and bring value to every project.",
      values: "What motivates me",
      valuesList: [
        ["Continuous learning", "Discovering new technologies and constantly improving my skills."],
        ["Problem solving", "Finding simple and effective solutions to technical challenges."],
        ["Development quality", "Writing structured, readable and maintainable code."],
        ["Teamwork", "Sharing ideas, collaborating and growing together."],
      ],
      role: "Front-End Developer",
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

        <p className="mt-9 max-w-3xl text-xl leading-9 text-gray-400">
          {t.intro}
        </p>

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="flex h-48 w-48 items-center justify-center rounded-[35px] border border-cyan-400/30 bg-[#111a27] text-6xl font-black text-cyan-400">
              TB
            </div>

            <h2 className="mt-7 text-3xl font-bold">
              Tayyib BASBUNAR
            </h2>

            <p className="mt-2 text-cyan-400">{t.role}</p>

            <div className="mt-8 space-y-3 text-sm text-gray-400">
              <p>⌖ Paris, France</p>
              <p>✉ basbunartayyib@gmail.com</p>
              <p>⌕ +33 7 83 07 25 40</p>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold">{t.heading}</h2>

            <p className="mt-7 leading-8 text-gray-400">
              {t.paragraph}
            </p>

            <p className="mt-6 leading-8 text-gray-400">
              {t.paragraph2}
            </p>

            <div className="mt-12 rounded-3xl border border-cyan-400/20 bg-[#111a27] p-8">
              <span className="text-xs font-bold tracking-widest text-cyan-400">
                {t.objective}
              </span>

              <p className="mt-5 leading-8 text-gray-300">
                {t.objectiveText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d131e] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-4xl font-bold">{t.values}</h2>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {t.valuesList.map((item, index) => (
              <div
                key={item[0]}
                className="rounded-3xl border border-white/10 bg-[#111a27] p-8 transition hover:border-cyan-400/40"
              >
                <span className="text-sm font-bold text-cyan-400">
                  0{index + 1}
                </span>

                <h3 className="mt-6 text-xl font-bold">
                  {item[0]}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {item[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <Link href="/" className="text-sm text-gray-400 hover:text-cyan-400">
            ← {t.back}
          </Link>

          <Link
            href="/contact"
            className="rounded-full bg-cyan-400 px-7 py-4 font-bold text-[#090d14] hover:bg-cyan-300"
          >
            {t.contact} ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
