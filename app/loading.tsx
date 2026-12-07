
export default function Loading() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-black px-6 text-white">
      <div className="text-center">
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-500/40 bg-blue-500/10 text-2xl font-black text-blue-400 shadow-[0_0_35px_rgba(23,107,255,0.2)]">
          CB
        </div>

        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-blue-500" />

        <h1 className="mt-7 text-xl font-bold">
          Chargement en cours...
        </h1>

        <p className="mt-3 text-sm text-white/55">
          Préparation de votre expérience.
        </p>
      </div>
    </main>
  );
}
