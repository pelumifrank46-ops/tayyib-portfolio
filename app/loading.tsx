
"use client";

import { useLanguage } from "./components/useLanguage";

export default function Loading() {
  const { language } = useLanguage();

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#090d14] px-6 text-white">
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10">
          <span className="text-2xl font-black text-cyan-400">
            T<span className="text-white">.</span>B
          </span>
        </div>

        <div className="mx-auto mt-8 h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-cyan-400" />
        </div>

        <h2 className="mt-6 text-lg font-semibold">
          {language === "FR" ? "Chargement..." : "Loading..."}
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          {language === "FR"
            ? "Préparation de votre expérience."
            : "Preparing your experience."}
        </p>
      </div>
    </main>
  );
}
