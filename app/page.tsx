import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-slate-950 px-6 py-16 text-slate-100">
      <section className="flex max-w-2xl flex-col items-center gap-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Përshëndetje 👋
        </h1>
        <p className="text-lg text-slate-300 sm:text-xl">
          Mirë se erdhët në një përvojë të thjeshtë dhe të ngrohtë. Ky aplikacion demonstron një ndërfaqe minimale të
          ndërtuar me Next.js, gati për t&apos;u vendosur në Vercel.
        </p>
      </section>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="https://nextjs.org"
          className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium transition hover:border-slate-500 hover:text-white"
        >
          Mëso më shumë për Next.js
        </Link>
        <Link
          href="https://vercel.com"
          className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium transition hover:border-slate-500 hover:text-white"
        >
          Zbulo Vercel
        </Link>
      </div>
    </main>
  );
}
