
"use client";

import Link from "next/link";
import { useLanguage } from "./components/useLanguage";

export default function NotFound() {
  const { language } = useLanguage();

  const content = {
    FR: {
      label: "ERREUR 404",
      title: "Page introuvable",
      description:
        "Désolé, la page que vous recherchez n'existe pas ou a été déplacée.",
      button: "Retour à l'accueil",
      secondary: "Découvrir mes projets",
    },
    EN: {
      label: "ERROR 404",
      title: "Page not found",
      description:
        "Sorry, the page you are looking for does not exist or may have been moved.",
      button: "Back to homepage",
      secondary: "Explore my projects",
    },
  };

  const t = content[language];

  return (
    <main className="flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#090d14] px-6 py-20 text-center text-white">
      <div className="relative mx-auto max-w-2xl">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="relative">
          <p className="text-sm font-bold tracking-[0.4em] text-cyan-400">
            {t.label}
          </p>

          <h1 className="mt-6 text-8xl font-black tracking-tight text-white sm:text-9xl">
            404<span className="text-cyan-400">.</span>
          </h1>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            {t.title}
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-gray-400">
            {t.description}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="rounded-full bg-cyan-400 px-7 py-4 text-sm font-bold text-[#090d14] transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              {t.button}
            </Link>

            <Link
              href="/projects"
              className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              {t.secondary}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
