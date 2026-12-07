
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigation = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Compétences", href: "/skills" },
  { label: "Projets", href: "/projects" },
  { label: "Applications", href: "/applications" },
  { label: "Parcours", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("tayyib-theme");
    const isLight = savedTheme === "light";

    setLightMode(isLight);
    document.documentElement.classList.toggle("light-mode", isLight);
  }, []);

  function toggleTheme() {
    const nextMode = !lightMode;

    setLightMode(nextMode);
    document.documentElement.classList.toggle("light-mode", nextMode);
    localStorage.setItem("tayyib-theme", nextMode ? "light" : "dark");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-white/10 bg-black/95 text-white shadow-[0_5px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
          aria-label="Accueil — Tayyib BASBUNAR"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/50 bg-blue-500/10 text-lg font-black text-white shadow-[0_0_25px_rgba(23,107,255,0.2)]">
            CB
          </span>

          <span className="text-sm font-extrabold tracking-wide sm:text-base">
            Tayyib <span className="text-blue-400">BASBUNAR</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-5 xl:flex">
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-[13px] font-semibold transition-colors ${
                  active
                    ? "text-blue-400"
                    : "text-white hover:text-blue-400"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              lightMode
                ? "Activer le thème sombre"
                : "Activer le thème clair"
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-lg text-white transition hover:border-blue-500 hover:text-blue-400"
          >
            {lightMode ? "☾" : "☀"}
          </button>

          <Link
            href="/contact"
            className="hidden rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-500 lg:inline-flex"
          >
            Me contacter
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-2xl font-bold text-white transition hover:border-blue-500 hover:text-blue-400 xl:hidden"
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="absolute inset-x-0 top-full z-[110] border-b border-blue-500/40 bg-[#050505] px-6 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.8)] xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navigation.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  className={`rounded-xl px-5 py-4 text-base font-bold transition ${
                    active
                      ? "border border-blue-500/40 bg-blue-500/15 text-blue-300"
                      : "border border-transparent text-white hover:border-blue-500/30 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="mt-3 rounded-xl bg-blue-600 px-5 py-4 text-center font-bold text-white transition hover:bg-blue-500"
            >
              Me contacter →
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}