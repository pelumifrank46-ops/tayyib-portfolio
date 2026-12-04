
"use client";

import Link from "next/link";
import { useLanguage } from "../components/useLanguage";

export default function ContactPage() {
  const { language } = useLanguage();

  const content = {
    FR: {
      label: "CONTACT",
      title: "Construisons quelque chose ensemble.",
      intro:
        "Vous avez un projet, une opportunité ou souhaitez simplement échanger ? Je serais ravi de discuter avec vous.",
      email: "Adresse e-mail",
      phone: "Téléphone",
      location: "Localisation",
      formTitle: "Envoyez-moi un message",
      name: "Votre nom",
      namePlaceholder: "Entrez votre nom",
      emailPlaceholder: "Entrez votre adresse e-mail",
      subject: "Sujet",
      subjectPlaceholder: "Objet de votre message",
      message: "Votre message",
      messagePlaceholder: "Parlez-moi de votre projet...",
      send: "Envoyer par e-mail",
      back: "Retour à l'accueil",
      availability: "Ouvert aux opportunités professionnelles",
    },
    EN: {
      label: "CONTACT",
      title: "Let's build something together.",
      intro:
        "Have a project, an opportunity or simply want to connect? I would be happy to hear from you.",
      email: "Email address",
      phone: "Phone",
      location: "Location",
      formTitle: "Send me a message",
      name: "Your name",
      namePlaceholder: "Enter your name",
      emailPlaceholder: "Enter your email address",
      subject: "Subject",
      subjectPlaceholder: "Subject of your message",
      message: "Your message",
      messagePlaceholder: "Tell me about your project...",
      send: "Send by email",
      back: "Back to home",
      availability: "Open to professional opportunities",
    },
  };

  const t = content[language];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "");
    const message = String(formData.get("message") || "");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    const mailto = `mailto:basbunartayyib@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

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

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-bold">{t.availability}</h2>

            <div className="mt-10 space-y-9">
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-400">
                  {t.email}
                </p>
                <a
                  href="mailto:basbunartayyib@gmail.com"
                  className="mt-3 block break-all text-lg text-gray-300 hover:text-cyan-400"
                >
                  basbunartayyib@gmail.com
                </a>
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-400">
                  {t.phone}
                </p>
                <a
                  href="tel:+33783072540"
                  className="mt-3 block text-lg text-gray-300 hover:text-cyan-400"
                >
                  +33 7 83 07 25 40
                </a>
              </div>

              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-400">
                  {t.location}
                </p>
                <p className="mt-3 text-lg text-gray-300">
                  Paris, France
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111a27] p-8 md:p-10">
            <h2 className="text-2xl font-bold">{t.formTitle}</h2>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">
              <div>
                <label className="mb-3 block text-sm text-gray-300">
                  {t.name}
                </label>
                <input
                  required
                  name="name"
                  type="text"
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#090d14] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-gray-300">
                  {t.email}
                </label>
                <input
                  required
                  name="email"
                  type="email"
                  placeholder={t.emailPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#090d14] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-gray-300">
                  {t.subject}
                </label>
                <input
                  required
                  name="subject"
                  type="text"
                  placeholder={t.subjectPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-[#090d14] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-3 block text-sm text-gray-300">
                  {t.message}
                </label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder={t.messagePlaceholder}
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#090d14] px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-cyan-400 px-7 py-4 font-bold text-[#090d14] transition hover:bg-cyan-300"
              >
                {t.send} ↗
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16">
          <Link href="/" className="text-sm text-gray-400 hover:text-cyan-400">
            ← {t.back}
          </Link>
        </div>
      </section>
    </main>
  );
}
