
import Link from "next/link";

const areas = [
  {
    number: "01",
    title: "Présentation des produits",
    description:
      "Une organisation visuelle conçue pour rendre les produits faciles à parcourir.",
  },
  {
    number: "02",
    title: "Navigation",
    description:
      "Une structure de navigation pensée pour accompagner l'utilisateur dans son parcours.",
  },
  {
    number: "03",
    title: "Expérience d'achat",
    description:
      "Une attention portée à la lisibilité des informations et à la cohérence de l'interface.",
  },
];

export default function EcommerceProjectPage() {
  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-32 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/projects"
          className="text-sm text-blue-400 transition hover:text-white"
        >
          ← Retour aux projets
        </Link>

        <section className="grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
              Projet 02 · Commerce en ligne
            </p>

            <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              Expérience
              <span className="block text-blue-400">E-commerce</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-white/70">
              Une expérience de boutique en ligne qui met l'accent sur
              la présentation des produits, la navigation et la cohérence
              visuelle.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Boutique en ligne", "Catalogue", "Interface web"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-blue-500/30 bg-[#080808] p-5 shadow-[0_0_70px_rgba(23,107,255,0.12)] sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/45">
                  Aperçu du projet
                </p>
                <h2 className="mt-2 text-xl font-bold">Boutique en ligne</h2>
              </div>
              <span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-300">
                Catalogue
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="flex aspect-square items-center justify-center rounded-xl bg-gradient-to-br from-blue-950 via-[#101827] to-black">
                    <span className="text-4xl font-light text-blue-300/80">
                      {String(item).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-4 h-2 w-3/4 rounded bg-white/20" />
                  <div className="mt-2 h-2 w-1/2 rounded bg-white/10" />
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-xs text-white/35">
              Illustration de présentation — pas une capture réelle du projet
            </p>
          </div>
        </section>

        <section className="border-t border-white/10 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
            Axes de conception
          </p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Construire un parcours cohérent.
          </h2>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {areas.map((area) => (
              <article
                key={area.number}
                className="rounded-2xl border border-white/10 bg-[#080808] p-7 transition hover:border-blue-500/50"
              >
                <span className="text-sm font-bold text-blue-400">
                  {area.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold">{area.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/60">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-blue-500/25 bg-blue-500/[0.06] p-8 sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Explorer les produits
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-white/65">
            Consultez la page de présentation des produits associée à ce projet.
          </p>
          <Link
            href="/projects/ecommerce/products/1"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
          >
            Voir la page produit →
          </Link>
        </section>
      </div>
    </main>
  );
}