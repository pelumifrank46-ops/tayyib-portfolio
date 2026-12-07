
"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactPage() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      website: String(formData.get("website") || ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Une erreur est survenue. Veuillez réessayer."
        );
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Impossible d'envoyer votre message pour le moment."
      );
    }
  }

  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-28 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <section className="mb-16 max-w-3xl">
          <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            <span className="h-px w-9 bg-blue-500" />
            Restons en contact
          </p>

          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Construisons quelque chose
            <span className="block text-blue-400">ensemble.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
            Vous avez un projet, une opportunité ou simplement envie
            d'échanger autour du développement web ? Je serai ravi de
            découvrir votre idée et d'en discuter avec vous.
          </p>
        </section>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <aside className="space-y-8">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-white/50">
                Coordonnées
              </p>
              <h2 className="text-2xl font-semibold">
                Parlons de votre projet.
              </h2>
            </div>

            <a
              href="mailto:basbunartayyib@gmail.com"
              className="group block border-b border-white/15 pb-6 transition hover:border-blue-500"
            >
              <span className="mb-2 block text-sm text-white/50">E-mail</span>
              <span className="break-all text-lg font-medium text-white transition group-hover:text-blue-400 sm:text-xl">
                basbunartayyib@gmail.com
              </span>
            </a>

            <a
              href="tel:+33783072540"
              className="group block border-b border-white/15 pb-6 transition hover:border-blue-500"
            >
              <span className="mb-2 block text-sm text-white/50">Téléphone</span>
              <span className="text-lg font-medium text-white transition group-hover:text-blue-400 sm:text-xl">
                +33 7 83 07 25 40
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/tayyib-basbunar/"
              target="_blank"
              rel="noreferrer"
              className="group block border-b border-white/15 pb-6 transition hover:border-blue-500"
            >
              <span className="mb-2 block text-sm text-white/50">LinkedIn</span>
              <span className="text-lg font-medium text-white transition group-hover:text-blue-400 sm:text-xl">
                Retrouvons-nous sur LinkedIn ↗
              </span>
            </a>

            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/[0.07] p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-500/10 text-xl font-bold text-blue-400">
                CB
              </div>
              <p className="text-lg font-semibold">Tayyib BASBUNAR</p>
              <p className="mt-1 text-sm text-white/60">
                Développeur Front-End Junior
              </p>
              <p className="mt-4 text-sm text-white/70">Paris, France</p>
            </div>
          </aside>

          <section className="rounded-3xl border border-white/10 bg-[#080808] p-6 shadow-[0_0_70px_rgba(23,107,255,0.08)] sm:p-9">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400">
                Formulaire de contact
              </p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                Envoyez-moi un message
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/60">
                Décrivez brièvement votre demande. Je vous répondrai dès que
                possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white/80">
                    Votre nom
                  </span>
                  <input
                    required
                    minLength={2}
                    maxLength={80}
                    name="name"
                    autoComplete="name"
                    placeholder="Votre nom"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-white/80">
                    Votre adresse e-mail
                  </span>
                  <input
                    required
                    type="email"
                    maxLength={254}
                    name="email"
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/80">
                  Sujet
                </span>
                <input
                  required
                  minLength={3}
                  maxLength={120}
                  name="subject"
                  placeholder="Objet de votre message"
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-white/80">
                  Votre message
                </span>
                <textarea
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={6}
                  name="message"
                  placeholder="Parlez-moi de votre projet ou de votre demande..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-black px-4 py-4 text-white outline-none transition placeholder:text-white/30 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </label>

              <div
                className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label>
                  Ne remplissez pas ce champ
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </div>

              {status === "success" && (
                <p
                  role="status"
                  className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300"
                >
                  Votre message a bien été envoyé. Merci pour votre
                  prise de contact !
                </p>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-[0_0_30px_rgba(23,107,255,0.25)] transition hover:bg-blue-500 hover:shadow-[0_0_40px_rgba(23,107,255,0.4)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "loading" ? "Envoi en cours..." : "Envoyer le message"}
                {status !== "loading" && <span aria-hidden="true">↗</span>}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}