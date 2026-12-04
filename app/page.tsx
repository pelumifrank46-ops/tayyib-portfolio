
"use client";

import Link from "next/link";
import { useLanguage } from "./components/useLanguage";

export default function Home() {
  const { language } = useLanguage();

  const content = {
    FR: {
      availability: "À la recherche d'une opportunité",
      greeting: "BONJOUR, JE SUIS",
      role: "Développeur Front-End",
      description:
        "Je conçois et développe des expériences web modernes, intuitives et performantes. Passionné par le développement, je transforme les idées en solutions numériques fonctionnelles.",
      projects: "Découvrir mes projets",
      contact: "Me contacter",
      based: "Basé à Paris, France",
      stack: "TECHNOLOGIES & OUTILS",
      intro: "LE DÉVELOPPEUR",
      aboutTitle: "Créer des expériences numériques avec passion.",
      about:
        "Je suis Tayyib BASBUNAR, développeur Front-End passionné par la création d'interfaces modernes et l'apprentissage continu. Mon objectif est de contribuer à des projets concrets au sein d'une équipe de développement.",
      explore: "En savoir plus sur moi",
      selected: "CE QUE JE SAIS FAIRE",
      skillsTitle: "Mes domaines de compétence",
      skillsText:
        "Des technologies modernes pour créer des applications web et mobiles fiables.",
      skills: [
        ["Développement Front-End", "Interfaces modernes, responsive et accessibles."],
        ["Applications Web", "Développement avec React.js et Next.js."],
        ["Applications Mobiles", "Création d'expériences mobiles avec React Native."],
      ],
      contactTitle: "Construisons quelque chose ensemble.",
      contactText:
        "Vous recrutez un développeur Junior ou souhaitez échanger autour d'un projet ? Je serais ravi de discuter avec vous.",
      email: "Envoyer un e-mail",
    },
    EN: {
      availability: "Looking for an opportunity",
      greeting: "HELLO, I'M",
      role: "Front-End Developer",
      description:
        "I design and develop modern, intuitive and high-performing web experiences. Passionate about development, I turn ideas into functional digital solutions.",
      projects: "Explore my projects",
      contact: "Get in touch",
      based: "Based in Paris, France",
      stack: "TECHNOLOGIES & TOOLS",
      intro: "THE DEVELOPER",
      aboutTitle: "Creating digital experiences with passion.",
      about:
        "I'm Tayyib BASBUNAR, a Front-End Developer passionate about building modern interfaces and continuous learning. My goal is to contribute to meaningful projects within a development team.",
      explore: "More about me",
      selected: "WHAT I DO",
      skillsTitle: "My areas of expertise",
      skillsText:
        "Modern technologies for building reliable web and mobile applications.",
      skills: [
        ["Front-End Development", "Modern, responsive and accessible interfaces."],
        ["Web Applications", "Development with React.js and Next.js."],
        ["Mobile Applications", "Building mobile experiences with React Native."],
      ],
      contactTitle: "Let's build something together.",
      contactText:
        "Are you hiring a Junior Developer or interested in discussing a project? I'd be happy to hear from you.",
      email: "Send an email",
    },
  };

  const t = content[language];

  const technologies = [
    "React.js",
    "Next.js",
    "React Native",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
  ];

  return (
    <main className="min-h-screen bg-[#090d14] text-white selection:bg-cyan-400 selection:text-black">

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.3fr_0.7fr] lg:px-10">
          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              <span className="text-xs font-medium tracking-wide text-cyan-300">
                {t.availability}
              </span>
            </div>

            <p className="mb-4 text-sm font-semibold tracking-[0.3em] text-gray-400">
              {t.greeting}
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl lg:text-8xl">
              Tayyib
              <br />
              <span className="text-cyan-400">BASBUNAR.</span>
            </h1>

            <h2 className="mt-7 text-2xl font-semibold text-gray-200 sm:text-3xl">
              {t.role}
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">
              {t.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/projects"
                className="rounded-full bg-cyan-400 px-7 py-4 text-sm font-bold text-[#090d14] transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                {t.projects} ↗
              </Link>

              <Link
                href="/contact"
                className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
              >
                {t.contact}
              </Link>
            </div>

            <p className="mt-10 text-sm text-gray-500">
              ⌖ {t.based}
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-4 rotate-6 rounded-[40px] border border-cyan-400/20" />

            <div className="relative rounded-[32px] border border-white/10 bg-[#111a27] p-8 shadow-2xl">
              <div className="mb-12 flex items-center justify-between">
                <span className="text-sm font-semibold tracking-widest text-cyan-400">
                  DEVELOPER PROFILE
                </span>
                <span className="text-2xl">✳</span>
              </div>

              <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-cyan-400 text-4xl font-black text-[#090d14]">
                TB
              </div>

              <h3 className="text-3xl font-bold">Tayyib</h3>
              <p className="mt-1 text-gray-400">
                Front-End Developer
              </p>

              <div className="my-8 h-px bg-white/10" />

              <div className="space-y-5">
                {["React.js", "Next.js", "TypeScript", "React Native"].map(
                  (skill) => (
                    <div
                      key={skill}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-gray-300">{skill}</span>
                      <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    </div>
                  )
                )}
              </div>

              <div className="mt-10 rounded-2xl bg-white/5 p-4">
                <p className="text-xs leading-6 text-gray-400">
                  Building modern digital experiences, one project at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d131e] py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-8 text-center text-xs font-bold tracking-[0.3em] text-gray-500">
            {t.stack}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-gray-300 transition hover:border-cyan-400/50 hover:text-cyan-400"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <p className="mb-5 text-xs font-bold tracking-[0.3em] text-cyan-400">
          {t.intro}
        </p>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <h2 className="max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
            {t.aboutTitle}
          </h2>

          <div>
            <p className="text-base leading-8 text-gray-400">
              {t.about}
            </p>

            <Link
              href="/about"
              className="mt-7 inline-block text-sm font-semibold text-cyan-400 transition hover:text-cyan-300"
            >
              {t.explore} →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#0d131e] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mb-5 text-xs font-bold tracking-[0.3em] text-cyan-400">
            {t.selected}
          </p>

          <h2 className="text-4xl font-bold sm:text-5xl">
            {t.skillsTitle}
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-gray-400">
            {t.skillsText}
          </p>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {t.skills.map((skill, index) => (
              <div
                key={skill[0]}
                className="rounded-3xl border border-white/10 bg-[#111a27] p-8 transition hover:-translate-y-2 hover:border-cyan-400/40"
              >
                <span className="text-sm font-bold text-cyan-400">
                  0{index + 1}
                </span>

                <h3 className="mt-8 text-xl font-bold">
                  {skill[0]}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {skill[1]}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/skills"
            className="mt-10 inline-block text-sm font-semibold text-cyan-400 hover:text-cyan-300"
          >
            {t.explore} →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="rounded-[32px] border border-cyan-400/20 bg-gradient-to-br from-[#111a27] to-[#0d131e] p-8 sm:p-16">
          <p className="text-xs font-bold tracking-[0.3em] text-cyan-400">
            CONTACT
          </p>

          <h2 className="mt-6 max-w-2xl text-4xl font-bold leading-tight sm:text-6xl">
            {t.contactTitle}
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            {t.contactText}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="mailto:basbunartayyib@gmail.com"
              className="rounded-full bg-cyan-400 px-7 py-4 text-sm font-bold text-[#090d14] transition hover:bg-cyan-300"
            >
              {t.email} ↗
            </a>

            <a
              href="tel:+33783072540"
              className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              +33 7 83 07 25 40
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
