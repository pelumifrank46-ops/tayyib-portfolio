
"use client";

import Link from "next/link";
import { useState } from "react";

export default function CareerPage() {
  const [language, setLanguage] = useState<"FR" | "EN">("FR");

  const content = {
    FR: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      contact: "Contact",
      eyebrow: "PARCOURS PROFESSIONNEL",
      title: "Mon parcours",
      intro:
        "Mon parcours dans le développement web et mobile repose sur l'apprentissage continu, la pratique et la volonté de progresser.",
      journey: "Formation & évolution",
      stage: "Formation en développement web et mobile",
      education:
        "Un parcours de formation orienté vers l'acquisition de compétences en développement web et mobile, avec un intérêt particulier pour les technologies modernes du Front-End.",
      current: "Objectif professionnel",
      currentText:
        "Je souhaite intégrer une équipe en tant que développeur Front-End Junior afin de contribuer à des projets concrets, renforcer mes compétences et apprendre auprès de professionnels expérimentés.",
      values: "Mes engagements",
      value1: "Apprentissage continu",
      value1Text: "Développer mes compétences et rester à jour avec les nouvelles technologies.",
      value2: "Code de qualité",
      value2Text: "Privilégier un code clair, organisé et facile à maintenir.",
      value3: "Esprit d'équipe",
      value3Text: "Collaborer, partager les idées et progresser collectivement.",
      opportunity: "Une opportunité à construire ensemble ?",
      opportunityText:
        "Je suis ouvert aux opportunités de développeur Front-End Junior.",
      button: "Me contacter",
      note: "Les informations détaillées sur les dates et expériences seront ajoutées après confirmation.",
    },
    EN: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      eyebrow: "PROFESSIONAL JOURNEY",
      title: "My journey",
      intro:
        "My journey in web and mobile development is built on continuous learning, practical experience, and a desire to grow.",
      journey: "Education & development",
      stage: "Web and mobile development training",
      education:
        "A training journey focused on developing web and mobile skills, with a particular interest in modern Front-End technologies.",
      current: "Career objective",
      currentText:
        "I am looking to join a team as a Junior Front-End Developer, contribute to practical projects, strengthen my skills, and learn from experienced professionals.",
      values: "My commitments",
      value1: "Continuous learning",
      value1Text: "Develop my skills and keep up with emerging technologies.",
      value2: "Quality code",
      value2Text: "Focus on clean, organized, and maintainable code.",
      value3: "Teamwork",
      value3Text: "Collaborate, share ideas, and grow together.",
      opportunity: "Shall we build an opportunity together?",
      opportunityText:
        "I am open to Junior Front-End Developer opportunities.",
      button: "Contact me",
      note: "Detailed education dates and work experience will be added once confirmed.",
    },
  };

  const t = content[language];

  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-xl font-bold tracking-wider">
            T<span className="text-cyan-400">.</span>BASBUNAR
          </Link>

          <nav className="hidden items-center gap-7 text-sm text-gray-300 md:flex">
            <Link href="/">{t.home}</Link>
            <Link href="/about">{t.about}</Link>
            <Link href="/skills">{t.skills}</Link>
            <Link href="/projects">{t.projects}</Link>
            <Link href="/contact">{t.contact}</Link>
          </nav>

          <div className="flex gap-2 text-sm">
            <button
              onClick={() => setLanguage("FR")}
              className={`rounded-md px-3 py-2 ${language === "FR" ? "bg-cyan-400 text-[#080d19]" : "text-gray-400"}`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage("EN")}
              className={`rounded-md px-3 py-2 ${language === "EN" ? "bg-cyan-400 text-[#080d19]" : "text-gray-400"}`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-24">
        <p className="mb-5 text-sm font-semibold tracking-[0.3em] text-cyan-400">
          {t.eyebrow}
        </p>

        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          {t.title}<span className="text-cyan-400">.</span>
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-gray-400">
          {t.intro}
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="text-2xl font-bold">{t.journey}</h2>
            <div className="mt-6 h-1 w-16 rounded-full bg-cyan-400" />
          </div>

          <div className="relative border-l border-cyan-400/30 pl-8">
            <div className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-cyan-400" />
            <p className="mb-3 text-sm font-semibold text-cyan-400">
              {language === "FR" ? "FORMATION" : "EDUCATION"}
            </p>
            <h3 className="mb-4 text-2xl font-bold">{t.stage}</h3>
            <p className="leading-8 text-gray-400">{t.education}</p>
            <p className="mt-5 text-xs text-gray-500">{t.note}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0c1423]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="mb-4 text-sm font-semibold tracking-widest text-cyan-400">
            {t.current}
          </p>
          <h2 className="mb-6 max-w-2xl text-3xl font-bold md:text-4xl">
            {language === "FR"
              ? "Prêt à évoluer dans une équipe de développement."
              : "Ready to grow within a development team."}
          </h2>
          <p className="max-w-3xl leading-8 text-gray-400">
            {t.currentText}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">{t.values}</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            [t.value1, t.value1Text],
            [t.value2, t.value2Text],
            [t.value3, t.value3Text],
          ].map(([title, description]) => (
            <article
              key={title}
              className="rounded-2xl border border-white/10 bg-[#101827] p-7"
            >
              <div className="mb-5 h-1 w-12 rounded-full bg-cyan-400" />
              <h3 className="mb-3 text-xl font-semibold">{title}</h3>
              <p className="leading-7 text-gray-400">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-20 text-center">
        <h2 className="mb-4 text-3xl font-bold">{t.opportunity}</h2>
        <p className="mb-8 text-gray-400">{t.opportunityText}</p>
        <Link
          href="/contact"
          className="inline-block rounded-lg bg-cyan-400 px-8 py-4 font-semibold text-[#080d19] hover:bg-cyan-300"
        >
          {t.button}
        </Link>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Tayyib BASBUNAR. All rights reserved.
      </footer>
    </main>
  );
}
