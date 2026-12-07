
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-black px-6 py-24 text-center text-white">
      <div className="max-w-xl">
        <p className="text-8xl font-black tracking-tight text-blue-500 sm:text-9xl">
          404
        </p>

        <h1 className="mt-7 text-3xl font-bold sm:text-4xl">
          Cette page est introuvable.
        </h1>

        <p className="mt-5 leading-7 text-white/60">
          La page que vous recherchez n'existe pas ou a été déplacée.
          Vous pouvez revenir à l'accueil pour continuer votre visite.
        </p>

        <Link
          href="/"
          className="mt-9 inline-flex rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
        >
          Retour à l'accueil →
        </Link>
      </div>
    </main>
  );
}