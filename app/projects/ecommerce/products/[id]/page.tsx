
import Link from "next/link";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  return (
    <main className="min-h-screen bg-black px-5 pb-24 pt-32 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/projects/ecommerce"
          className="text-sm text-blue-400 transition hover:text-white"
        >
          ← Retour au projet e-commerce
        </Link>

        <section className="grid gap-12 py-16 md:grid-cols-2 md:items-center">
          <div className="flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950 via-[#0a0e17] to-black shadow-[0_0_65px_rgba(23,107,255,0.12)]">
            <div className="text-center">
              <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-3xl border border-blue-400/40 bg-blue-500/10 text-5xl font-bold text-blue-300">
                {id}
              </div>
              <p className="mt-6 text-xs uppercase tracking-[0.25em] text-white/40">
                Aperçu de la page produit
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
              Projet e-commerce
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl">
              Présentation
              <span className="block text-blue-400">du produit</span>
            </h1>

            <p className="mt-7 leading-8 text-white/70">
              Cette page illustre la structure d'une fiche produit dans
              le cadre du projet e-commerce. Elle constitue un espace
              de présentation des informations liées à un produit.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-[#080808] p-6">
              <p className="text-sm text-white/45">Référence de la page</p>
              <p className="mt-2 text-xl font-semibold text-white">
                Produit {id}
              </p>
            </div>

            <Link
              href="/projects/ecommerce"
              className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              Retour à la boutique
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}